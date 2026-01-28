import { useState } from "react";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Contact form submitted:", formData);
    alert("Thank you for your message! We'll get back to you within 24 hours.");
    // Reset form
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: ""
    });
  };

  const contactInfo = [
    {
      icon: "fas fa-map-marker-alt",
      title: "Our Location",
      details: ["Okara, Punjab", "Pakistan"],
      color: "text-red-500"
    },
    {
      icon: "fas fa-phone",
      title: "Phone Number",
      details: ["+92 (300) 123-4567", "+92 (321) 987-6543"],
      color: "text-blue-500"
    },
    {
      icon: "fas fa-envelope",
      title: "Email Address",
      details: ["info@eliteluxuryrentals.com", "bookings@eliteluxuryrentals.com"],
      color: "text-green-500"
    },
    {
      icon: "fas fa-clock",
      title: "Business Hours",
      details: ["24/7 Service Available", "Mon-Sun: All Hours"],
      color: "text-purple-500"
    }
  ];

  const services = [
    "Airport Transfer",
    "City Tours", 
    "Event Hire",
    "Wedding Transportation",
    "Corporate Services",
    "General Inquiry"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-20 pb-12 bg-gradient-to-r from-slate-900 via-gray-900 to-black text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1516733725897-1aa73b87c8e8?ixlib=rb-4.0.3')] bg-cover bg-center opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-yellow-400 text-black text-sm font-medium mb-6">
              📞 Get In Touch With Us
            </div>
            <h1 className="font-serif text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-white to-yellow-200 bg-clip-text text-transparent">
              Contact Us
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Ready to experience luxury? Get in touch with our team for personalized service and premium transportation solutions.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        
        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {contactInfo.map((info, index) => (
            <Card key={index} className="text-center shadow-xl border-0 bg-white/90 backdrop-blur-sm hover:shadow-2xl transition-all duration-300">
              <CardContent className="p-8">
                <div className={`w-16 h-16 mx-auto mb-6 ${info.color} bg-gray-100 rounded-full flex items-center justify-center`}>
                  <i className={`${info.icon} text-2xl`}></i>
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-4">{info.title}</h3>
                <div className="space-y-2">
                  {info.details.map((detail, idx) => (
                    <p key={idx} className="text-gray-600">{detail}</p>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Contact Form */}
          <div>
            <Card className="shadow-2xl border-0 bg-white/90 backdrop-blur-sm">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-10 h-10 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-sm">✉️</span>
                  </div>
                  <h2 className="text-2xl font-bold text-slate-800">Send us a Message</h2>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Enter your full name"
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="your.email@example.com"
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+92 (300) 123-4567"
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Service Interested In
                      </label>
                      <select
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                      >
                        <option value="">Select a service</option>
                        {services.map((service, idx) => (
                          <option key={idx} value={service}>{service}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Tell us about your requirements, preferred dates, or any questions you have..."
                      rows={6}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:border-transparent resize-none"
                      required
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-black font-bold py-4 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    Send Message
                  </Button>
                </form>

                <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-xl">
                  <div className="flex items-start gap-3">
                    <span className="text-yellow-600 text-lg">💡</span>
                    <div>
                      <h3 className="text-yellow-800 font-semibold mb-1">Quick Response Guarantee</h3>
                      <p className="text-yellow-700 text-sm">
                        We respond to all inquiries within 2 hours during business hours. For urgent bookings, please call us directly.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Map & Additional Info */}
          <div className="space-y-8">
            
            {/* Map */}
            <Card className="shadow-2xl border-0 bg-white/90 backdrop-blur-sm">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-gradient-to-r from-red-500 to-pink-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-sm">📍</span>
                  </div>
                  <h2 className="text-2xl font-bold text-slate-800">Find Us</h2>
                </div>
                
                <div className="w-full h-64 bg-gray-800 rounded-lg overflow-hidden">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d55012.26820023459!2d73.40715632167968!3d30.808125900000005!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3922b4f0a5e80961%3A0x5a2b9b5f8a4a4a4a!2sOkara%2C%20Punjab%2C%20Pakistan!5e0!3m2!1sen!2sus!4v1694567890123!5m2!1sen!2sus"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen={true}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Elite Luxury Rentals Location - Okara, Pakistan"
                  ></iframe>
                </div>

                <div className="mt-6 text-center">
                  <Button
                    onClick={() => window.open('https://maps.google.com?q=Okara,Punjab,Pakistan', '_blank')}
                    variant="outline"
                    className="border-2 border-gray-300 text-gray-700 hover:bg-gray-50 px-6 py-2 rounded-xl transition-all duration-300"
                  >
                    Open in Google Maps
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Why Choose Us */}
            <Card className="shadow-2xl border-0 bg-gradient-to-br from-white to-yellow-50">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-sm">⭐</span>
                  </div>
                  <h2 className="text-2xl font-bold text-slate-800">Why Choose Us?</h2>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <span className="text-green-500 text-lg mt-1">✓</span>
                    <div>
                      <h3 className="font-semibold text-slate-800">24/7 Availability</h3>
                      <p className="text-gray-600 text-sm">Round-the-clock service for all your transportation needs</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <span className="text-green-500 text-lg mt-1">✓</span>
                    <div>
                      <h3 className="font-semibold text-slate-800">Professional Chauffeurs</h3>
                      <p className="text-gray-600 text-sm">Experienced, licensed, and courteous drivers</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <span className="text-green-500 text-lg mt-1">✓</span>
                    <div>
                      <h3 className="font-semibold text-slate-800">Premium Fleet</h3>
                      <p className="text-gray-600 text-sm">Luxury vehicles maintained to the highest standards</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <span className="text-green-500 text-lg mt-1">✓</span>
                    <div>
                      <h3 className="font-semibold text-slate-800">Competitive Pricing</h3>
                      <p className="text-gray-600 text-sm">Fair, transparent pricing with no hidden fees</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 p-4 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-lg text-center">
                  <h3 className="font-bold text-black mb-2">Ready to Book?</h3>
                  <p className="text-black/80 text-sm mb-4">Call us now for instant quotes and availability</p>
                  <Button
                    onClick={() => window.open('tel:+923001234567', '_self')}
                    className="bg-black hover:bg-gray-800 text-white font-bold px-6 py-2 rounded-lg transition-all duration-300"
                  >
                    📞 Call Now: +92 (300) 123-4567
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
