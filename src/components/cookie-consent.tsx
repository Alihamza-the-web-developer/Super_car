import { useState, useEffect } from 'react';

export default function CookieConsent() {
  const [showConsent, setShowConsent] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if user has already given consent
    const hasConsent = localStorage.getItem('cookie-consent');
    if (!hasConsent) {
      // Show popup after a small delay for better UX
      setTimeout(() => {
        setShowConsent(true);
        setTimeout(() => setIsVisible(true), 100);
      }, 1500);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookie-consent', 'accepted');
    localStorage.setItem('cookie-consent-date', new Date().toISOString());
    setIsVisible(false);
    setTimeout(() => setShowConsent(false), 300);
  };

  const handleDecline = () => {
    localStorage.setItem('cookie-consent', 'declined');
    localStorage.setItem('cookie-consent-date', new Date().toISOString());
    setIsVisible(false);
    setTimeout(() => setShowConsent(false), 300);
  };

  const handleCustomize = () => {
    // For now, just accept - you can expand this later
    handleAccept();
  };

  if (!showConsent) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 bg-black/20 backdrop-blur-sm z-50 transition-opacity duration-300 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
      />
      
      {/* Cookie Consent Popup */}
      <div className="fixed inset-0 z-50 flex items-end justify-center p-4 pointer-events-none">
        <div 
          className={`bg-white rounded-2xl shadow-2xl max-w-lg w-full pointer-events-auto transform transition-all duration-300 ${
            isVisible ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-8 opacity-0 scale-95'
          }`}
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-slate-800 to-slate-900 rounded-t-2xl p-6 text-white">
            <div className="flex items-center mb-3">
              <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center mr-4">
                <i className="fas fa-cookie-bite text-black text-xl"></i>
              </div>
              <div>
                <h3 className="font-serif text-xl font-bold">Cookie Preferences</h3>
                <p className="text-gray-300 text-sm">Black Car Service</p>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-6">
            <p className="text-gray-700 text-sm leading-relaxed mb-6">
              We use cookies to enhance your browsing experience, provide personalized content, and analyze our traffic. 
              Cookies help us understand how you interact with our luxury car services and improve our website performance.
            </p>

            {/* Cookie Types */}
            <div className="space-y-3 mb-6">
              <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <i className="fas fa-shield-alt text-green-600 mr-2"></i>
                    <span className="font-semibold text-green-800 text-sm">Essential Cookies</span>
                  </div>
                  <span className="text-xs text-green-600 bg-green-100 px-2 py-1 rounded">Required</span>
                </div>
                <p className="text-green-700 text-xs mt-1">
                  Necessary for website functionality and security
                </p>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <i className="fas fa-chart-bar text-blue-600 mr-2"></i>
                    <span className="font-semibold text-blue-800 text-sm">Analytics Cookies</span>
                  </div>
                  <span className="text-xs text-blue-600 bg-blue-100 px-2 py-1 rounded">Optional</span>
                </div>
                <p className="text-blue-700 text-xs mt-1">
                  Help us understand how visitors use our website
                </p>
              </div>

              <div className="bg-purple-50 border border-purple-200 rounded-lg p-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <i className="fas fa-user-cog text-purple-600 mr-2"></i>
                    <span className="font-semibold text-purple-800 text-sm">Preference Cookies</span>
                  </div>
                  <span className="text-xs text-purple-600 bg-purple-100 px-2 py-1 rounded">Optional</span>
                </div>
                <p className="text-purple-700 text-xs mt-1">
                  Remember your settings and preferences
                </p>
              </div>
            </div>

            {/* Privacy Policy Link */}
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 mb-6">
              <p className="text-xs text-gray-600">
                <i className="fas fa-info-circle mr-1"></i>
                Learn more about how we use cookies in our{' '}
                <a href="/privacy-policy" className="text-yellow-600 hover:text-yellow-700 font-medium underline">
                  Privacy Policy
                </a>
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleAccept}
                className="flex-1 bg-yellow-400 hover:bg-yellow-500 text-black font-medium py-3 px-4 rounded-lg transition-colors flex items-center justify-center"
              >
                <i className="fas fa-check mr-2"></i>
                Accept All Cookies
              </button>
              
              <button
                onClick={handleDecline}
                className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium py-3 px-4 rounded-lg transition-colors flex items-center justify-center"
              >
                <i className="fas fa-times mr-2"></i>
                Decline Optional
              </button>
            </div>

            <button
              onClick={handleCustomize}
              className="w-full mt-3 text-gray-600 hover:text-gray-800 text-sm underline transition-colors"
            >
              Customize Preferences
            </button>
          </div>

          {/* Footer */}
          <div className="bg-gray-50 rounded-b-2xl px-6 py-3">
            <div className="flex items-center justify-between text-xs text-gray-500">
              <span>
                <i className="fas fa-lock mr-1"></i>
                Your privacy is protected
              </span>
              <span>Black Car Service</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
