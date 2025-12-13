import React from 'react';
import { FaApple, FaAndroid, FaDownload, FaStar, FaCheck } from 'react-icons/fa';

const MobileAppPage = () => {
  const downloadLinks = {
    android: 'https://github.com/Maliseni1/nyumba-app/releases/download/v1.0.0/nyumba-v1.0.0-android.apk',
    ios: 'https://github.com/Maliseni1/nyumba-app/releases',
  };

  const testimonials = [
    {
      name: 'Alex Mwangi',
      role: 'Tenant',
      text: 'Found my dream apartment in just 3 days using the Nyumba app. The location-based search is incredibly accurate and easy to use!',
      rating: 5,
    },
    {
      name: 'Sarah Kipchoge',
      role: 'Landlord',
      text: 'Managing my properties has never been easier. I get instant notifications for every inquiry and can message tenants directly through the app.',
      rating: 5,
    },
    {
      name: 'James Kariuki',
      role: 'Tenant',
      text: 'The real-time messaging with landlords makes the entire rental process smooth and transparent. Highly recommended!',
      rating: 5,
    },
  ];

  return (
    <div className="pt-8 pb-12">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-accent-color/20 to-accent-color/5 rounded-lg border border-border-color p-12 mb-12">
        <div className="max-w-3xl">
          <h1 className="text-5xl font-bold text-text-color mb-4">
            Nyumba Mobile App
          </h1>
          <p className="text-xl text-subtle-text-color mb-8">
            Download our mobile application and find your perfect home anywhere, anytime. Search properties near you, save favorites, and chat instantly with landlords and tenants.
          </p>

          {/* Download Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href={downloadLinks.android}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-8 rounded-lg transition-colors duration-300"
            >
              <FaAndroid className="text-2xl" />
              Download APK (Android)
            </a>
            <a
              href={downloadLinks.ios}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-gray-800 hover:bg-gray-900 text-white font-bold py-4 px-8 rounded-lg transition-colors duration-300"
            >
              <FaApple className="text-2xl" />
              iOS Coming Soon
            </a>
          </div>
        </div>
      </div>

      {/* Key Features */}
      <div className="mb-12">
        <h2 className="text-3xl font-bold text-text-color mb-8">
          Powerful Features
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              icon: '📍',
              title: 'GPS Property Discovery',
              desc: 'Find properties near you with advanced location-based search',
            },
            {
              icon: '🔔',
              title: 'Real-time Notifications',
              desc: 'Get instant alerts for messages, new listings, and updates',
            },
            {
              icon: '📷',
              title: 'Camera Integration',
              desc: 'Take and upload photos directly from your mobile device',
            },
            {
              icon: '❤️',
              title: 'Save Favorites',
              desc: 'Bookmark your favorite listings for quick access later',
            },
            {
              icon: '💬',
              title: 'Instant Messaging',
              desc: 'Chat directly with landlords and tenants in real-time',
            },
            {
              icon: '🗺️',
              title: 'Interactive Maps',
              desc: 'View property locations on interactive maps with details',
            },
          ].map((feature, index) => (
            <div
              key={index}
              className="bg-card-color border border-border-color rounded-lg p-6 hover:shadow-lg transition-shadow"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-lg font-bold text-text-color mb-2">
                {feature.title}
              </h3>
              <p className="text-subtle-text-color text-sm">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Testimonials */}
      <div className="mb-12">
        <h2 className="text-3xl font-bold text-text-color mb-8">
          What Users Love
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-card-color border border-border-color rounded-lg p-6"
            >
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <FaStar key={i} className="text-yellow-400" />
                ))}
              </div>
              <p className="text-subtle-text-color mb-4 italic">
                "{testimonial.text}"
              </p>
              <div className="border-t border-border-color pt-4">
                <p className="font-bold text-text-color">
                  {testimonial.name}
                </p>
                <p className="text-sm text-subtle-text-color">
                  {testimonial.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Version Info */}
      <div className="bg-card-color border border-border-color rounded-lg p-8">
        <h3 className="text-2xl font-bold text-text-color mb-6">
          App Details
        </h3>
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h4 className="font-bold text-text-color mb-4 flex items-center gap-2">
              <FaAndroid className="text-green-500" />
              Android App
            </h4>
            <ul className="space-y-2 text-subtle-text-color text-sm">
              <li className="flex items-center gap-2">
                <FaCheck className="text-accent-color" />
                Minimum Android 8.0
              </li>
              <li className="flex items-center gap-2">
                <FaCheck className="text-accent-color" />
                Size: ~9.9 MB (APK)
              </li>
              <li className="flex items-center gap-2">
                <FaCheck className="text-accent-color" />
                Version: 1.0.0
              </li>
              <li className="flex items-center gap-2">
                <FaCheck className="text-accent-color" />
                Download: GitHub Releases
              </li>
              <li className="flex items-center gap-2">
                <FaCheck className="text-accent-color" />
                Updated: December 13, 2025
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-text-color mb-4 flex items-center gap-2">
              <FaApple className="text-gray-700" />
              iOS App
            </h4>
            <ul className="space-y-2 text-subtle-text-color text-sm">
              <li className="flex items-center gap-2">
                <FaCheck className="text-accent-color" />
                Minimum iOS 14.0
              </li>
              <li className="flex items-center gap-2">
                <FaCheck className="text-accent-color" />
                Size: Coming Soon
              </li>
              <li className="flex items-center gap-2">
                <FaCheck className="text-accent-color" />
                Version: 1.1.0 (Coming)
              </li>
              <li className="flex items-center gap-2">
                <FaCheck className="text-accent-color" />
                Status: TestFlight Beta
              </li>
              <li className="flex items-center gap-2">
                <FaCheck className="text-accent-color" />
                Expected: Q1 2026
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MobileAppPage;
