import React from 'react';
import { FaApple, FaAndroid, FaDownload, FaQrcode } from 'react-icons/fa';

const MobileAppDownload = () => {
  const downloadLinks = {
    android: 'https://github.com/Maliseni1/nyumba-app/releases/download/v1.0.0/nyumba-v1.0.0-android.apk',
    ios: 'https://github.com/Maliseni1/nyumba-app/releases',
  };

  return (
    <section className="py-16 bg-gradient-to-r from-accent-color/10 to-accent-color/5 rounded-lg border border-border-color">
      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-text-color mb-4">
            Download Nyumba Mobile App
          </h2>
          <p className="text-lg text-subtle-text-color">
            Take Nyumba with you wherever you go. Find your perfect home on the go with our native mobile application.
          </p>
        </div>

        {/* Download Buttons Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Android Download */}
          <a
            href={downloadLinks.android}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 p-8 bg-card-color border-2 border-border-color rounded-lg hover:border-accent-color hover:shadow-lg transition-all duration-300 cursor-pointer"
          >
            <div className="bg-green-500/10 p-4 rounded-lg group-hover:bg-green-500/20 transition-colors">
              <FaAndroid className="text-green-500 text-4xl" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-text-color mb-2">
                Android App
              </h3>
              <p className="text-subtle-text-color text-sm mb-3">
                Download APK from GitHub Releases
              </p>
              <div className="flex items-center gap-2 text-accent-color font-semibold">
                <FaDownload className="text-sm" />
                Download Now
              </div>
            </div>
            <div className="text-accent-color text-2xl group-hover:translate-x-1 transition-transform">
              →
            </div>
          </a>

          {/* iOS Download */}
          <a
            href={downloadLinks.ios}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 p-8 bg-card-color border-2 border-border-color rounded-lg hover:border-accent-color hover:shadow-lg transition-all duration-300 cursor-pointer"
          >
            <div className="bg-gray-700/10 p-4 rounded-lg group-hover:bg-gray-700/20 transition-colors">
              <FaApple className="text-gray-700 text-4xl" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-text-color mb-2">
                iOS App
              </h3>
              <p className="text-subtle-text-color text-sm mb-3">
                Coming Soon - TestFlight Beta Q1 2026
              </p>
              <div className="flex items-center gap-2 text-gray-400 font-semibold">
                <FaDownload className="text-sm" />
                Coming Soon
              </div>
            </div>
            <div className="text-gray-400 text-2xl group-hover:translate-x-1 transition-transform">
              →
            </div>
          </a>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6 mb-12 pt-8 border-t border-border-color">
          <div className="text-center">
            <div className="inline-block bg-accent-color/10 p-3 rounded-full mb-4">
              <FaAndroid className="text-accent-color text-2xl" />
            </div>
            <h4 className="font-semibold text-text-color mb-2">Smart Search</h4>
            <p className="text-sm text-subtle-text-color">
              GPS-powered property discovery to find homes near you instantly
            </p>
          </div>

          <div className="text-center">
            <div className="inline-block bg-accent-color/10 p-3 rounded-full mb-4">
              <FaDownload className="text-accent-color text-2xl" />
            </div>
            <h4 className="font-semibold text-text-color mb-2">Real-time Updates</h4>
            <p className="text-sm text-subtle-text-color">
              Get instant notifications for messages, new listings, and important updates
            </p>
          </div>

          <div className="text-center">
            <div className="inline-block bg-accent-color/10 p-3 rounded-full mb-4">
              <FaQrcode className="text-accent-color text-2xl" />
            </div>
            <h4 className="font-semibold text-text-color mb-2">Direct Messaging</h4>
            <p className="text-sm text-subtle-text-color">
              Chat instantly with landlords and tenants - no delays, pure clarity
            </p>
          </div>
        </div>

        {/* QR Code Section */}
        <div className="bg-card-color border border-border-color rounded-lg p-8 text-center">
          <h3 className="text-lg font-bold text-text-color mb-6">
            Scan QR Code to Download
          </h3>
          <div className="grid md:grid-cols-2 gap-8 items-center justify-center max-w-2xl mx-auto">
            {/* Android QR */}
            <div className="flex flex-col items-center">
              <div className="bg-white p-4 rounded-lg border-2 border-border-color mb-4">
                <div className="w-40 h-40 bg-gray-200 rounded flex items-center justify-center">
                  <span className="text-sm text-subtle-text-color">
                    Android QR Code
                  </span>
                </div>
              </div>
              <p className="text-sm text-subtle-text-color">
                Scan with your Android device
              </p>
            </div>

            {/* iOS QR */}
            <div className="flex flex-col items-center">
              <div className="bg-white p-4 rounded-lg border-2 border-border-color mb-4">
                <div className="w-40 h-40 bg-gray-200 rounded flex items-center justify-center">
                  <span className="text-sm text-subtle-text-color">
                    iOS QR Code
                  </span>
                </div>
              </div>
              <p className="text-sm text-subtle-text-color">
                Scan with your iOS device
              </p>
            </div>
          </div>
        </div>

        {/* App Features List */}
        <div className="mt-12 pt-8 border-t border-border-color">
          <h3 className="text-2xl font-bold text-text-color mb-6">
            Why Download Our App?
          </h3>
          <ul className="grid md:grid-cols-2 gap-4">
            {[
              'Browse hundreds of listings',
              'Real-time push notifications',
              'Camera integration for photos',
              'GPS-powered property discovery',
              'Save your favorite listings',
              'Instant messaging with users',
              'View properties on interactive maps',
              'View detailed listing information',
            ].map((feature, index) => (
              <li
                key={index}
                className="flex items-center gap-3 text-text-color"
              >
                <span className="flex-shrink-0 w-6 h-6 bg-accent-color/20 rounded-full flex items-center justify-center">
                  <span className="w-2 h-2 bg-accent-color rounded-full"></span>
                </span>
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default MobileAppDownload;
