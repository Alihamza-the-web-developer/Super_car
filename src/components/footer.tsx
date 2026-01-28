export default function Footer() {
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
        { icon: "fas fa-phone", text: "888 678-8535" },
        { icon: "fas fa-envelope", text: "info@blackcarluxury.com" },
        { icon: "fas fa-clock", text: "24/7 Service Available" }
      ],
      type: "contact"
    },
    {
      title: "Location Map",
      type: "map"
    }
  ];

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
            <div key={index} className={`space-y-4 ${section.type === 'brand' ? 'text-center' : ''}`}>
              <h3 className="text-xl font-serif font-semibold luxury-gold">
                {section.title}
              </h3>
              
              {section.type === "brand" && (
                <>
                  {/* Logo problems are done api endpoints reply watcher classname text mb-34
                   */}
                  <div className="flex items-center justify-center space-x-3 mb-4">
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
                  <div className="flex space-x-3 pt-2 justify-center">
                    {socialLinks.map((social, idx) => (
                      <a
                        key={idx}
                        href={social.href}
                        className={`inline-block w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white transform hover:scale-110 transition-all duration-300 ${social.color} border border-white/20 hover:border-white/40 backdrop-blur-sm hover:shadow-lg`}
                        aria-label={social.label}
                        data-testid={`social-${social.label.toLowerCase()}`}
                      >
                        <i className={`${social.icon} text-lg`}></i>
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

              {section.type === "map" && (
                <div className="w-full h-48 bg-gray-800 rounded-lg overflow-hidden">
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
