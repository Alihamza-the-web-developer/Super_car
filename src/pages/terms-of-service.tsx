import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

export default function TermsOfService() {
  const sections = [
    { id: "acceptance", title: "Acceptance of Terms", icon: "fas fa-handshake" },
    { id: "services", title: "Service Description", icon: "fas fa-car" },
    { id: "booking", title: "Booking & Reservations", icon: "fas fa-calendar-check" },
    { id: "payment", title: "Payment Terms", icon: "fas fa-credit-card" },
    { id: "cancellation", title: "Cancellation Policy", icon: "fas fa-times-circle" },
    { id: "responsibilities", title: "Customer Responsibilities", icon: "fas fa-user-check" },
    { id: "liability", title: "Liability & Insurance", icon: "fas fa-shield" },
    { id: "standards", title: "Service Standards", icon: "fas fa-star" }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 pt-24 pb-16">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 text-center">
          <div className="mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-yellow-400 rounded-full mb-6">
              <i className="fas fa-file-contract text-black text-3xl"></i>
            </div>
            <h1 className="font-serif text-4xl md:text-6xl font-bold text-white mb-4">
              Terms of Service
            </h1>
            <div className="w-24 h-1 bg-yellow-400 mx-auto mb-6"></div>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-8">
              Clear terms and conditions for using Black Car Service. Please read these carefully before booking.
            </p>
            <div className="flex items-center justify-center space-x-4 text-sm text-gray-400">
              <div className="flex items-center">
                <i className="fas fa-calendar-alt mr-2"></i>
                <span>Last updated: {new Date().toLocaleDateString()}</span>
              </div>
              <div className="flex items-center">
                <i className="fas fa-clock mr-2"></i>
                <span>7 min read</span>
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

                  {/* Section 1: Acceptance of Terms */}
                  <section id="acceptance" className="scroll-mt-8">
                    <div className="flex items-start mb-6">
                      <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mr-4">
                        <i className="fas fa-handshake text-blue-600 text-xl"></i>
                      </div>
                      <div>
                        <h2 className="font-serif text-2xl font-bold text-gray-800 mb-2">1. Acceptance of Terms</h2>
                        <p className="text-gray-600 leading-relaxed">
                          By accessing and using Black Car Service's website and services, you accept and agree to be bound by these terms. 
                          If you do not agree, please do not use this service.
                        </p>
                      </div>
                    </div>
                  </section>

                  {/* Section 2: Service Description */}
                  <section id="services" className="scroll-mt-8">
                    <div className="flex items-start mb-6">
                      <div className="flex-shrink-0 w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mr-4">
                        <i className="fas fa-car text-green-600 text-xl"></i>
                      </div>
                      <div className="flex-1">
                        <h2 className="font-serif text-2xl font-bold text-gray-800 mb-4">2. Service Description</h2>
                        <p className="text-gray-600 leading-relaxed mb-6">
                          Black Car Service provides luxury transportation services including:
                        </p>
                        
                        <div className="grid md:grid-cols-2 gap-4">
                          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-4 rounded-lg border border-blue-100">
                            <h4 className="font-semibold text-blue-900 mb-2 flex items-center">
                              <i className="fas fa-plane mr-2"></i>
                              Airport Transfers
                            </h4>
                            <p className="text-blue-800 text-sm">Professional airport pickups and drop-offs</p>
                          </div>
                          <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-4 rounded-lg border border-green-100">
                            <h4 className="font-semibold text-green-900 mb-2 flex items-center">
                              <i className="fas fa-map-marked-alt mr-2"></i>
                              City Tours
                            </h4>
                            <p className="text-green-800 text-sm">Guided sightseeing and city exploration</p>
                          </div>
                          <div className="bg-gradient-to-br from-purple-50 to-violet-50 p-4 rounded-lg border border-purple-100">
                            <h4 className="font-semibold text-purple-900 mb-2 flex items-center">
                              <i className="fas fa-calendar-star mr-2"></i>
                              Event Transportation
                            </h4>
                            <p className="text-purple-800 text-sm">Special occasions and corporate events</p>
                          </div>
                          <div className="bg-gradient-to-br from-red-50 to-pink-50 p-4 rounded-lg border border-red-100">
                            <h4 className="font-semibold text-red-900 mb-2 flex items-center">
                              <i className="fas fa-briefcase mr-2"></i>
                              Corporate Services
                            </h4>
                            <p className="text-red-800 text-sm">Business transportation solutions</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </section>

                  {/* Section 3: Booking and Reservations */}
                  <section id="booking" className="scroll-mt-8">
                    <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-6 rounded-xl border border-orange-200">
                      <h2 className="font-serif text-xl font-bold text-gray-800 mb-4 flex items-center">
                        <i className="fas fa-calendar-check text-orange-600 mr-3"></i>
                        Booking & Reservations
                      </h2>
                      <div className="space-y-4 text-gray-700">
                        <div>
                          <h4 className="font-semibold text-orange-900 mb-2">Booking Process</h4>
                          <p className="text-sm">All bookings must be made through our website. Reservations are confirmed upon payment and written confirmation.</p>
                        </div>
                        <div>
                          <h4 className="font-semibold text-orange-900 mb-2">Advance Notice</h4>
                          <p className="text-sm">We recommend booking at least 24 hours in advance. Last-minute requests are subject to availability.</p>
                        </div>
                      </div>
                    </div>
                  </section>

                  {/* Section 4: Payment Terms */}
                  <section id="payment" className="scroll-mt-8 bg-blue-50 p-6 rounded-xl border border-blue-200">
                    <h2 className="font-serif text-xl font-bold text-gray-800 mb-4 flex items-center">
                      <i className="fas fa-credit-card text-blue-600 mr-3"></i>
                      Payment Terms
                    </h2>
                    <p className="text-gray-700 mb-4">
                      We accept major credit cards and secure payment methods. Payment is required at booking time, with additional charges for extras like waiting time or cleaning fees.
                    </p>
                  </section>

                  {/* Section 5: Cancellation Policy */}
                  <section id="cancellation" className="scroll-mt-8 bg-red-50 p-6 rounded-xl border border-red-200">
                    <h2 className="font-serif text-xl font-bold text-gray-800 mb-4 flex items-center">
                      <i className="fas fa-times-circle text-red-600 mr-3"></i>
                      Cancellation Policy
                    </h2>
                    <ul className="list-disc pl-6 text-gray-700 space-y-1">
                      <li><strong>More than 24 hours:</strong> Full refund</li>
                      <li><strong>12-24 hours:</strong> 50% refund</li>
                      <li><strong>Less than 12 hours:</strong> No refund</li>
                      <li><strong>No-show:</strong> Full charge applies</li>
                    </ul>
                  </section>

                  {/* Section 6: Customer Responsibilities */}
                  <section id="responsibilities" className="scroll-mt-8 bg-green-50 p-6 rounded-xl border border-green-200">
                    <h2 className="font-serif text-xl font-bold text-gray-800 mb-4 flex items-center">
                      <i className="fas fa-user-check text-green-600 mr-3"></i>
                      Customer Responsibilities
                    </h2>
                    <ul className="list-disc pl-6 text-gray-700 space-y-1">
                      <li>Provide accurate pickup and destination information</li>
                      <li>Be ready at the specified pickup time</li>
                      <li>Treat our vehicles and drivers with respect</li>
                      <li>Comply with all applicable laws and regulations</li>
                      <li>No smoking or illegal substances in vehicles</li>
                      <li>Use appropriate child seats for children</li>
                      <li>Report any issues immediately</li>
                    </ul>
                  </section>

                  {/* Section 7: Liability & Insurance */}
                  <section id="liability" className="scroll-mt-8 bg-indigo-50 p-6 rounded-xl border border-indigo-200">
                    <h2 className="font-serif text-xl font-bold text-gray-800 mb-4 flex items-center">
                      <i className="fas fa-shield text-indigo-600 mr-3"></i>
                      Liability & Insurance
                    </h2>
                    <p className="text-gray-700 mb-2">We maintain comprehensive commercial insurance. Our liability is limited to the maximum extent permitted by law.</p>
                    <p className="text-gray-700">Customers are responsible for personal belongings. We assist with lost items but cannot guarantee recovery.</p>
                  </section>

                  {/* Section 8: Service Standards */}
                  <section id="standards" className="scroll-mt-8 bg-yellow-50 p-6 rounded-xl border border-yellow-200">
                    <h2 className="font-serif text-xl font-bold text-gray-800 mb-4 flex items-center">
                      <i className="fas fa-star text-yellow-600 mr-3"></i>
                      Service Standards
                    </h2>
                    <ul className="list-disc pl-6 text-gray-700 space-y-1">
                      <li>Clean, well-maintained luxury vehicles</li>
                      <li>Professional, licensed, background-checked drivers</li>
                      <li>Punctual and reliable service</li>
                      <li>24/7 customer support</li>
                      <li>Continuous improvement based on feedback</li>
                    </ul>
                  </section>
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
