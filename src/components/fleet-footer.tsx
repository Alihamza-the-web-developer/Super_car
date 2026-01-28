export default function FleetFooter() {
  const footerSections = [
    {
      title: "Black Car Service",
      content: "Experience unparalleled luxury with our premium fleet of exotic vehicles. Your journey, elevated.",
      type: "brand"
    },
    {
      title: "Contact Info",
      contacts: [
        { icon: "fas fa-map-marker-alt", text: "Okara, Punjab, Pakistan" },
        { icon: "fas fa-phone", text: "+92 (300) 123-4567" },
        { icon: "fas fa-envelope", text: "info@eliteluxuryrentals.com" },
        { icon: "fas fa-clock", text: "24/7 Service Available" }
      ],
      type: "contact"
    },
    {
      title: "Our Guarantee",
      type: "satisfaction"
    }
  ];
// the out fleet-mcp cookei9 foot toaster 
  const socialLinks = [
    { icon: "fab fa-facebook-f", href: "#", label: "Facebook", color: "hover:bg-blue-600" },
    { icon: "fab fa-instagram", href: "#", label: "Instagram", color: "hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500" },
    { icon: "fab fa-twitter", href: "#", label: "Twitter", color: "hover:bg-blue-400" },
    { icon: "fab fa-linkedin-in", href: "#", label: "LinkedIn", color: "hover:bg-blue-700" }
  ];

  return (
    <footer id="contact" className="bg-primary-black text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {footerSections.map((section, index) => (
            <div key={index} className="space-y-4">
              <h3 className="text-xl font-serif font-semibold luxury-gold">
                {section.title}
              </h3>
              
              {section.type === "brand" && (
                <>
                  {/* Logo */}
                  <div className="flex items-center space-x-3 mb-4">
                    <img 
                      src="/icons/ChatGPT Image Sep 16, 2025, 07_51_19 AM.png" 
                      alt="Black Car Luxury Service Logo" 
                      className="h-14 w-auto transition-transform duration-300 hover:scale-105"
                    />
                    <div className="flex flex-col">
                      <span className="text-white font-serif text-lg font-bold tracking-tight leading-none">
                        Black Car
                      </span>
                      <span className="text-yellow-400 font-sans text-xs tracking-wider uppercase font-medium">
                        Service
                      </span>
                    </div>
                  </div>
                  
                  <p className="text-gray-300 leading-relaxed">
                    {section.content}
                  </p>
                  <div className="flex space-x-3 pt-2">
                    {socialLinks.map((social, idx) => (
                      <a
                        key={idx}
                        href={social.href}
                        className={`w-10 h-10 bg-gray-800 ${social.color} text-white rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg`}
                        aria-label={social.label}
                        data-testid={`social-${social.label.toLowerCase()}`}
                      >
                        <i className={social.icon}></i>
                      </a>
                    ))}
                  </div>
                </>
              )}

              {section.type === "contact" && section.contacts && (
                <div className="space-y-3">
                  {section.contacts.map((contact, idx) => (
                    <div key={idx} className="flex items-start space-x-3">
                      <i className={`${contact.icon} luxury-gold text-sm mt-1 flex-shrink-0`}></i>
                      <span className="text-gray-300 text-sm leading-relaxed">
                        {contact.text}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {section.type === "satisfaction" && (
                <div className="flex flex-col items-center space-y-4">
                  <img 
                    src="/icons/100satisfaction.png" 
                    alt="100% Satisfaction Guarantee" 
                    className="h-24 w-auto transition-transform duration-300 hover:scale-105"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                  <p className="text-gray-300 text-sm text-center leading-relaxed">
                    We guarantee 100% satisfaction with our premium fleet and professional service.
                  </p>
                  <div className="bg-gradient-to-r from-luxury-gold/20 to-yellow-400/20 p-3 rounded-lg border border-luxury-gold/30">
                    <p className="text-luxury-gold text-xs font-semibold text-center">
                      ⭐ 4.9/5 Customer Rating
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            &copy; 2025 Black Car Service. All rights reserved. | 
            <a href="/privacy-policy" className="hover:text-luxury-gold transition-luxury mx-2" data-testid="privacy-policy">
              Privacy Policy
            </a> | 
            <a href="/terms-of-service" className="hover:text-luxury-gold transition-luxury mx-2" data-testid="terms-of-service">
              Terms of Service
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
