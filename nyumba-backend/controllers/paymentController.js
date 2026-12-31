const asyncHandler = require('express-async-handler');
const Payment = require('../models/paymentModel');
const { Listing } = require('../models/listingModel');

// @desc    Create a payment record
// @route   POST /api/payments
// @access  Private
const createPaymentRecord = asyncHandler(async (req, res) => {
    const {
        listingId,
        amount,
        paymentType,
        duration,
        startDate,
        endDate,
        transactionHash,
        // --- 1. NEW: Get metadata to identify subscription payments ---
        metadata 
    } = req.body;

    // --- 2. Handle Subscription Payments (which don't have a listingId) ---
    if (paymentType === 'subscription' && metadata?.userId) {
        const payment = await Payment.create({
            user: metadata.userId,
            listing: null, // No listing for subscriptions
            amount,
            paymentType,
            duration: metadata.duration || null,
            transactionHash,
            status: transactionHash ? 'pending' : 'initiated',
            metadata: {
                subscriptionType: metadata.subscriptionType // e.g., 'tenant_premium'
            }
        });
        return res.status(201).json(payment);
    }

    // --- (Existing logic for Rental Payments) ---
    if (!listingId || !amount || !paymentType) {
        res.status(400);
        throw new Error('Listing ID, amount, and payment type are required');
    }
    const listing = await Listing.findById(listingId);
    if (!listing) {
        res.status(404);
        throw new Error('Listing not found');
    }
    const payment = await Payment.create({
        user: req.user._id,
        listing: listingId,
        amount,
        paymentType,
        duration,
        startDate,
        endDate,
        transactionHash,
        status: transactionHash ? 'pending' : 'initiated'
    });
    const populatedPayment = await Payment.findById(payment._id)
        .populate('user', 'name email')
        .populate('listing', 'title location price');

    res.status(201).json(populatedPayment);
});

// @desc    Validate a payment transaction
// @route   POST /api/payments/validate
// @access  Private
// Disabled until transactions are really verified on-chain
const validatePayment = asyncHandler(async (req, res) => {
    res.status(503);
    throw new Error('Payment validation is temporarily unavailable.');
});

// @desc    Get payment status by transaction hash
// @route   GET /api/payments/status/:transactionHash
// @access  Private
const getPaymentStatus = asyncHandler(async (req, res) => {
    // ... (function is unchanged)
    const { transactionHash } = req.params;
    const payment = await Payment.findOne({ transactionHash })
        .populate('user', 'name email')
        .populate('listing', 'title location price owner');
    if (!payment) { /* ... */ }
    if (payment.user._id.toString() !== req.user._id.toString() && 
        payment.listing.owner.toString() !== req.user._id.toString()) {
        res.status(403);
        throw new Error('Not authorized to view this payment');
    }
    res.json({ /* ... */ });
});

// @desc    Update payment status
// @route   PUT /api/payments/:paymentId/status
// @access  Private
const updatePaymentStatus = asyncHandler(async (req, res) => {
    // ... (function is unchanged)
    const { paymentId } = req.params;
    const { status, transactionHash } = req.body;
    const payment = await Payment.findById(paymentId);
    if (!payment) { /* ... */ }
    if (payment.user.toString() !== req.user._id.toString()) { /* ... */ }
    if (status) { /* ... */ }
    if (transactionHash) { /* ... */ }
    await payment.save();
    res.json({ /* ... */ });
});

// @desc    Get user's payment history
// @route   GET /api/payments/history
// @access  Private
const getPaymentHistory = asyncHandler(async (req, res) => {
    // ... (function is unchanged)
    const { page = 1, limit = 10, status, paymentType } = req.query;
    const filter = { user: req.user._id };
    if (status) filter.status = status;
    if (paymentType) filter.paymentType = paymentType;
    const skip = (page - 1) * limit;
    const payments = await Payment.find(filter)
        .populate('listing', 'title location price images')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(parseInt(limit));
    const total = await Payment.countDocuments(filter);
    res.json({
        payments,
        pagination: { /* ... */ }
    });
});

// @desc    Handle Base Pay webhooks
// @route   POST /api/payments/webhook
// @access  Public
// Disabled until webhook signatures are verified
const handleWebhook = asyncHandler(async (req, res) => {
    res.status(503);
    throw new Error('Payment webhooks are temporarily unavailable.');
});

module.exports = {
    createPaymentRecord,
    validatePayment,
    getPaymentStatus,
    updatePaymentStatus,
    getPaymentHistory,
    handleWebhook
};