import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

export default function PrivacyPolicy() {
  const sections = [
    {
      id: "info-collect",
      title: "Information We Collect",
      icon: "fas fa-database"
    },
    {
      id: "how-we-use",
      title: "How We Use Your Information",
      icon: "fas fa-cogs"
    },
    {
      id: "info-sharing",
      title: "Information Sharing",
      icon: "fas fa-share-alt"
    },
    {
      id: "data-security",
      title: "Data Security",
      icon: "fas fa-shield-alt"
    },
    {
      id: "cookies",
      title: "Cookies and Tracking",
      icon: "fas fa-cookie-bite"
    },
    {
      id: "your-rights",
      title: "Your Rights",
      icon: "fas fa-user-shield"
    },
    {
      id: "data-retention",
      title: "Data Retention",
      icon: "fas fa-clock"
    },
    {
      id: "contact",
      title: "Contact Information",
      icon: "fas fa-envelope"
    },
    {
      id: "updates",
      title: "Policy Updates",
      icon: "fas fa-sync-alt"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 pt-24 pb-16">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 text-center">
          <div className="mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-yellow-400 rounded-full mb-6">
              <i className="fas fa-shield-alt text-black text-3xl"></i>
            </div>
            <h1 className="font-serif text-4xl md:text-6xl font-bold text-white mb-4">
              Privacy Policy
            </h1>
            <div className="w-24 h-1 bg-yellow-400 mx-auto mb-6"></div>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-8">
              Your privacy is important to us. Learn how we collect, use, and protect your personal information.
            </p>
            <div className="flex items-center justify-center space-x-4 text-sm text-gray-400">
              <div className="flex items-center">
                <i className="fas fa-calendar-alt mr-2"></i>
                <span>Last updated: {new Date().toLocaleDateString()}</span>
              </div>
              <div className="flex items-center">
                <i className="fas fa-clock mr-2"></i>
                <span>5 min read</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="-mt-8 relative z-10">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar Navigation */}
            <div className="lg:w-1/4">
              <div className="bg-white rounded-xl shadow-lg p-6 sticky top-8">
                <h3 className="font-semibold text-gray-800 mb-4 flex items-center">
                  <i className="fas fa-list mr-2 text-yellow-500"></i>
                  Quick Navigation
                </h3>
                <nav className="space-y-2">
                  {sections.map((section) => (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      className="flex items-center text-sm text-gray-600 hover:text-yellow-600 hover:bg-yellow-50 px-3 py-2 rounded-lg transition-colors"
                    >
                      <i className={`${section.icon} mr-3 w-4 text-gray-400`}></i>
                      {section.title}
                    </a>
                  ))}
                </nav>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:w-3/4">
              <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                <div className="p-8 space-y-12">

                  {/* Section 1: Information We Collect */}
                  <section id="info-collect" className="scroll-mt-8">
                    <div className="flex items-start mb-6">
                      <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mr-4">
                        <i className="fas fa-database text-blue-600 text-xl"></i>
                      </div>
                      <div>
                        <h2 className="font-serif text-2xl font-bold text-gray-800 mb-2">1. Information We Collect</h2>
                        <p className="text-gray-600 leading-relaxed mb-6">
                          At Black Car Service, we collect information to provide you with the best luxury transportation experience. This includes:
                        </p>
                      </div>
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-4 mb-6">
                      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-4 rounded-lg border border-blue-100">
                        <h4 className="font-semibold text-blue-900 mb-2 flex items-center">
                          <i className="fas fa-user mr-2"></i>
                          Personal Information
                        </h4>
                        <p className="text-blue-800 text-sm">Name, email address, phone number when you book our services</p>
                      </div>
                      <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-4 rounded-lg border border-green-100">
                        <h4 className="font-semibold text-green-900 mb-2 flex items-center">
                          <i className="fas fa-calendar mr-2"></i>
                          Booking Information
                        </h4>
                        <p className="text-green-800 text-sm">Pickup/drop-off locations, travel dates and times, special requests</p>
                      </div>
                      <div className="bg-gradient-to-br from-purple-50 to-violet-50 p-4 rounded-lg border border-purple-100">
                        <h4 className="font-semibold text-purple-900 mb-2 flex items-center">
                          <i className="fas fa-globe mr-2"></i>
                          Website Usage
                        </h4>
                        <p className="text-purple-800 text-sm">IP address, browser type, device information, pages visited</p>
                      </div>
                      <div className="bg-gradient-to-br from-red-50 to-pink-50 p-4 rounded-lg border border-red-100">
                        <h4 className="font-semibold text-red-900 mb-2 flex items-center">
                          <i className="fas fa-credit-card mr-2"></i>
                          Payment Information
                        </h4>
                        <p className="text-red-800 text-sm">Credit card details (securely processed by our payment processors)</p>
                      </div>
                    </div>
                  </section>

                  {/* Section 2: How We Use Your Information */}
                  <section id="how-we-use" className="scroll-mt-8">
                    <div className="flex items-start mb-6">
                      <div className="flex-shrink-0 w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mr-4">
                        <i className="fas fa-cogs text-green-600 text-xl"></i>
                      </div>
                      <div>
                        <h2 className="font-serif text-2xl font-bold text-gray-800 mb-2">2. How We Use Your Information</h2>
                        <p className="text-gray-600 leading-relaxed mb-6">We use your information to:</p>
                      </div>
                    </div>
                    
                    <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-xl border border-green-200 mb-6">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-green-200 rounded-full flex items-center justify-center">
                            <i className="fas fa-check text-green-700 text-sm"></i>
                          </div>
                          <span className="text-green-800">Process and manage your bookings</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-green-200 rounded-full flex items-center justify-center">
                            <i className="fas fa-check text-green-700 text-sm"></i>
                          </div>
                          <span className="text-green-800">Communicate about reservations</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-green-200 rounded-full flex items-center justify-center">
                            <i className="fas fa-check text-green-700 text-sm"></i>
                          </div>
                          <span className="text-green-800">Provide customer support</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-green-200 rounded-full flex items-center justify-center">
                            <i className="fas fa-check text-green-700 text-sm"></i>
                          </div>
                          <span className="text-green-800">Send booking confirmations</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-green-200 rounded-full flex items-center justify-center">
                            <i className="fas fa-check text-green-700 text-sm"></i>
                          </div>
                          <span className="text-green-800">Improve our services</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-green-200 rounded-full flex items-center justify-center">
                            <i className="fas fa-check text-green-700 text-sm"></i>
                          </div>
                          <span className="text-green-800">Comply with legal requirements</span>
                        </div>
                      </div>
                    </div>
                  </section>

                  {/* Remaining sections with simplified, modern styling */}
                  <section id="info-sharing" className="scroll-mt-8 bg-orange-50 p-6 rounded-xl border border-orange-200">
                    <h2 className="font-serif text-xl font-bold text-gray-800 mb-4 flex items-center">
                      <i className="fas fa-share-alt text-orange-600 mr-3"></i>
                      Information Sharing
                    </h2>
                    <p className="text-gray-700 mb-4">
                      We do not sell, trade, or share your personal information with third parties except when necessary for service delivery or legal compliance.
                    </p>
                  </section>

                  <section id="data-security" className="scroll-mt-8 bg-blue-50 p-6 rounded-xl border border-blue-200">
                    <h2 className="font-serif text-xl font-bold text-gray-800 mb-4 flex items-center">
                      <i className="fas fa-shield-alt text-blue-600 mr-3"></i>
                      Data Security
                    </h2>
                    <p className="text-gray-700 mb-4">
                      We implement industry-standard security measures including SSL encryption, secure servers, and regular security audits to protect your information.
                    </p>
                  </section>

                  <section id="cookies" className="scroll-mt-8 bg-purple-50 p-6 rounded-xl border border-purple-200">
                    <h2 className="font-serif text-xl font-bold text-gray-800 mb-4 flex items-center">
                      <i className="fas fa-cookie-bite text-purple-600 mr-3"></i>
                      Cookies and Tracking
                    </h2>
                    <p className="text-gray-700 mb-4">
                      Our website uses cookies to remember preferences, analyze traffic, and improve functionality. You can disable cookies in your browser settings.
                    </p>
                  </section>

                  <section id="your-rights" className="scroll-mt-8 bg-green-50 p-6 rounded-xl border border-green-200">
                    <h2 className="font-serif text-xl font-bold text-gray-800 mb-4 flex items-center">
                      <i className="fas fa-user-shield text-green-600 mr-3"></i>
                      Your Rights
                    </h2>
                    <p className="text-gray-700 mb-4">
                      You have the right to access, correct, delete your personal information, and opt-out of marketing communications.
                    </p>
                  </section>

                  <section id="contact" className="scroll-mt-8">
                    <div className="bg-gradient-to-r from-slate-800 to-slate-900 p-8 rounded-xl text-white text-center">
                      <i className="fas fa-envelope text-yellow-400 text-3xl mb-4 block"></i>
                      <h2 className="font-serif text-2xl font-bold mb-4">Questions About Privacy?</h2>
                      <p className="text-gray-300 mb-6">Contact us anytime for privacy-related questions or concerns.</p>
                      <div className="bg-white/10 p-6 rounded-lg backdrop-blur-sm">
                        <p className="mb-2"><strong>Email:</strong> info@eliteluxuryrentals.com</p>
                        <p className="mb-2"><strong>Phone:</strong> +92 (300) 123-4567</p>
                        <p><strong>Response Time:</strong> Within 24 hours</p>
                      </div>
                    </div>
                  </section>

                  {/* Legal Notice */}
                  <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-lg">
                    <div className="flex items-start">
                      <i className="fas fa-exclamation-triangle text-yellow-600 mt-1 mr-3"></i>
                      <div>
                        <h4 className="font-semibold text-yellow-800 mb-2">Legal Notice</h4>
                        <p className="text-yellow-700 text-sm">
                          This privacy policy is designed to comply with general privacy laws. 
                          Please consult with a legal professional to ensure it meets all requirements for your specific jurisdiction and business needs.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
