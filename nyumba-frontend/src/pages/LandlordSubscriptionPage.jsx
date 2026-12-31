import React, { useState } from 'react';
import { FaCheck, FaCrown, FaShieldAlt, FaChartLine, FaUsers } from 'react-icons/fa';
import { toast } from 'react-toastify';
import PaymentModal from '../components/PaymentModal';
import PaymentConfirmation from '../components/PaymentConfirmation';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { PAYMENTS_ENABLED, PAYMENTS_DISABLED_MESSAGE } from '../config/payments';

const LandlordSubscriptionPage = () => {
    const [selectedPlan, setSelectedPlan] = useState('monthly');
    const [showPaymentModal, setShowPaymentModal] = useState(false);
    const [paymentData, setPaymentData] = useState(null);
    const [showConfirmation, setShowConfirmation] = useState(false);
    const { authUser } = useAuth();
    const navigate = useNavigate();

    // Landlord plans
    const subscriptionPlans = {
        monthly: {
            id: 'landlord_monthly',
            name: 'Monthly Pro',
            price: 1.99,
            originalPrice: 1.99,
            period: 'month',
            discount: 0,
            popular: false,
            description: 'Perfect for getting started',
            features: [
                'Verified Landlord Badge',
                'Landlord Analytics Dashboard',
                'Priority Customer Support',
                'Appear in verified searches'
            ],
            type: 'landlord_pro' // This is the important part
        },
        yearly: {
            id: 'landlord_yearly',
            name: 'Yearly Pro',
            price: 19.99,
            originalPrice: 23.88,
            period: 'year',
            discount: 17,
            popular: true,
            description: 'Best value - Save $4 per year!',
            features: [
                'Everything in Monthly Pro',
                'Featured Listing Placements',
                'Advanced Analytics & Insights',
                '24/7 Phone Support'
            ],
            type: 'landlord_pro' // This is the important part
        }
    };

    const handleSubscribe = (plan) => {
        if (!authUser) {
            toast.info("Please log in to subscribe.");
            navigate('/login', { state: { redirectTo: '/subscription/landlord' } });
            return;
        }

        const subscriptionData = {
            planId: plan.id,
            planName: plan.name,
            amount: plan.price.toString(),
            period: plan.period,
            discount: plan.discount,
            subscriptionType: plan.type, // Passes 'landlord_pro'
            userId: authUser._id // Pass user ID
        };
        setPaymentData(subscriptionData);
        setShowPaymentModal(true);
    };

    // --- ALL THESE HANDLERS WERE MISSING ---
    const handlePaymentSuccess = (payment) => {
        setShowPaymentModal(false);
        setShowConfirmation(true);
        setPaymentData(prevData => ({
            ...prevData,
            ...payment,
            transactionId: payment.transactionId,
            payerInfo: payment.payerInfo
        }));
        toast.success('Subscription activated successfully!');
        // We can also update the authUser context here if needed
    };

    const handlePaymentError = (error) => {
        toast.error(error.message || "An error occurred during payment.");
    };

    const handlePaymentClose = () => {
        setShowPaymentModal(false);
        setPaymentData(null);
    };

    const handleConfirmationClose = () => {
        setShowConfirmation(false);
        setPaymentData(null);
        // Navigate to dashboard or profile after confirmation
        navigate('/profile'); 
    };
    // --- END OF MISSING HANDLERS ---


    // --- Pricing Card Sub-Component (now themed) ---
    const PricingCard = ({ plan, isSelected, onSelect }) => (
        <div className={`relative bg-card-color rounded-2xl border-2 transition-all duration-300 hover:scale-105 ${
            isSelected ? 'border-accent-color shadow-2xl dark:shadow-blue-500/20' : 'border-border-color hover:border-border-color'
        } ${plan.popular ? 'ring-2 ring-yellow-400' : ''}`}>
            
            {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-6 py-2 rounded-full text-sm font-bold flex items-center gap-2">
                        <FaCrown className="w-4 h-4" /> Most Popular
                    </div>
                </div>
            )}

            <div className="p-8">
                <div className="text-center mb-8">
                    <h3 className="text-2xl font-bold text-text-color mb-2">{plan.name}</h3>
                    <p className="text-subtle-text-color mb-4">{plan.description}</p>
                    
                    <div className="mb-6">
                        <div className="flex items-center justify-center gap-2 mb-2">
                            <span className="text-4xl font-bold text-text-color">${plan.price}</span>
                            <span className="text-subtle-text-color">/{plan.period}</span>
                        </div>
                        {plan.discount > 0 && (
                             <div className="flex items-center justify-center gap-2">
                                <span className="text-subtle-text-color line-through text-lg">${plan.originalPrice}</span>
                                <span className="bg-green-500 text-white px-2 py-1 rounded-full text-sm font-semibold">
                                    Save {plan.discount}%
                                </span>
                            </div>
                        )}
                    </div>

                    <button
                        onClick={() => onSelect(plan)}
                        className={`w-full py-4 px-6 rounded-xl font-semibold text-lg transition-all duration-300 ${
                            isSelected
                                ? 'bg-accent-color hover:bg-accent-hover-color text-white'
                                : 'bg-bg-color border border-border-color hover:bg-border-color text-text-color'
                        }`}
                    >
                        {isSelected ? 'Selected Plan' : 'Choose Plan'}
                    </button>
                </div>

                <div className="space-y-4">
                    <h4 className="text-lg font-semibold text-text-color mb-4">What's included:</h4>
                    {plan.features.map((feature, index) => (
                        <div key={index} className="flex items-start gap-3">
                            <FaCheck className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                            <span className="text-subtle-text-color">{feature}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
    // --- End of Pricing Card ---

    return (
        <div className="pt-24 min-h-screen">
            <div className="relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-accent-color/10 to-purple-600/10"></div>
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                    <div className="text-center">
                        <h1 className="text-5xl font-bold text-text-color mb-6">
                            Landlord <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Pro</span>
                        </h1>
                        <p className="text-xl text-subtle-text-color mb-8 max-w-3xl mx-auto">
                            Unlock powerful features to grow your rental business. Get more visibility, better tools, and premium support.
                        </p>
                        
                        <div className="inline-flex bg-bg-color border border-border-color rounded-xl p-2 mb-12">
                            <button
                                onClick={() => setSelectedPlan('monthly')}
                                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                                    selectedPlan === 'monthly'
                                    ? 'bg-accent-color text-white shadow-lg'
                                    : 'text-subtle-text-color hover:text-text-color'
                                }`}
                            >
                                Monthly
                            </button>
                            <button
                                onClick={() => setSelectedPlan('yearly')}
                                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 relative ${
                                    selectedPlan === 'yearly'
                                    ? 'bg-accent-color text-white shadow-lg'
                                    : 'text-subtle-text-color hover:text-text-color'
                                }`}
                            >
                                Yearly
                                <span className="absolute -top-2 -right-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                                    Save 17%
                                </span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
                <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    <PricingCard
                        plan={subscriptionPlans.monthly}
                        isSelected={selectedPlan === 'monthly'}
                        onSelect={() => setSelectedPlan('monthly')}
                    />
                    <PricingCard
                        plan={subscriptionPlans.yearly}
                        isSelected={selectedPlan === 'yearly'}
                        onSelect={() => setSelectedPlan('yearly')}
                    />
                </div>

                <div className="text-center mt-12">
                    <button
                        onClick={() => handleSubscribe(subscriptionPlans[selectedPlan])}
                        disabled={!PAYMENTS_ENABLED}
                        className="disabled:opacity-50 disabled:cursor-not-allowed bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-4 px-12 rounded-xl text-xl transition-all duration-300 transform hover:scale-105 shadow-2xl"
                    >
                        Subscribe to {subscriptionPlans[selectedPlan].name}
                    </button>
                    <p className="text-subtle-text-color mt-4">
                        {PAYMENTS_ENABLED ? 'Secure payment powered by Base Pay • Cancel anytime' : PAYMENTS_DISABLED_MESSAGE}
                    </p>
                </div>
            </div>

            {/* --- THESE MODALS WERE MISSING --- */}
            {showPaymentModal && paymentData && (
                <PaymentModal
                    isOpen={showPaymentModal}
                    onClose={handlePaymentClose}
                    onPaymentSuccess={handlePaymentSuccess}
                    onPaymentError={handlePaymentError}
                    // Pass ONLY subscription data
                    subscriptionData={paymentData}
                    customAmount={paymentData.amount}
                />
            )}

            {showConfirmation && paymentData && (
                <PaymentConfirmation
                    paymentData={paymentData}
                    // Pass a dummy listing object for the confirmation's display
                    listing={{
                        title: paymentData.planName,
                        location: 'Nyumba Premium Subscription'
                    }}
                    onClose={handleConfirmationClose}
                    showStatusTracker={true}
                />
            )}
            {/* --- END OF MISSING MODALS --- */}
        </div>
    );
};

export default LandlordSubscriptionPage;