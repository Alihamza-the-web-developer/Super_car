import Navbar from "../components/navbar";
import Footer from "../components/footer";

export default function About() {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-luxury-gold via-yellow-400 to-luxury-gold text-black relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-20 left-10 w-32 h-32 border-2 border-black/20 rounded-full animate-pulse"></div>
          <div className="absolute top-40 right-20 w-24 h-24 border border-black/15 rounded-full animate-bounce"></div>
          <div className="absolute bottom-32 left-1/4 w-16 h-16 bg-black/10 rounded-full blur-sm"></div>
          <div className="absolute bottom-20 right-1/3 w-20 h-20 bg-black/5 rounded-full blur-lg"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center relative z-10">
          <div className="inline-block mb-6">
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-black to-transparent mx-auto mb-4"></div>
            <span className="text-black font-bold tracking-wider uppercase text-lg">Meet the Visionary</span>
          </div>
          <h1 className="font-serif text-5xl md:text-8xl font-bold mb-6 text-black leading-tight drop-shadow-lg">
            Ali Hamza
          </h1>
          <div className="space-y-6">
            <p className="text-2xl md:text-3xl text-black font-bold">
              Creator, CEO & Founder
            </p>
            <p className="text-xl md:text-2xl text-black font-semibold max-w-4xl mx-auto leading-relaxed drop-shadow-sm">
              Transforming digital experiences from Pakistan with innovation and excellence
            </p>
          </div>
          <div className="mt-8">
            <div className="w-32 h-2 bg-gradient-to-r from-transparent via-black to-transparent mx-auto"></div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-gradient-to-br from-white via-gray-50 to-white relative">
        {/* Decorative elements */}
        <div className="absolute top-10 left-10 w-20 h-20 bg-luxury-gold/5 rounded-full blur-lg"></div>
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-gradient-to-br from-luxury-gold/10 to-transparent rounded-full"></div>
        
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div>
                <div className="w-16 h-2 bg-gradient-to-r from-black to-charcoal mb-6"></div>
                <h2 className="font-serif text-4xl md:text-6xl font-bold text-black mb-4 drop-shadow-sm">
                  Young <span className="text-charcoal">Innovator</span>
                </h2>
                <p className="text-2xl text-black font-bold mb-6">
                  From Pakistan • 8th Grade Student • Tech Enthusiast
                </p>
              </div>
              
              <p className="text-xl text-black font-semibold leading-relaxed">
                Meet Ali Hamza, a remarkable young talent who combines academic excellence with extraordinary 
                technical skills. Despite being in 8th grade, Ali has mastered numerous programming languages 
                and technologies, showcasing exceptional dedication to web development and innovation.
              </p>
              
              <p className="text-xl text-black font-semibold leading-relaxed">
                Ali's passion for technology drives him to create stunning digital experiences, blending 
                creativity with cutting-edge development practices. His vision is to transform the digital 
                landscape through innovative solutions and user-centric design.
              </p>

              <div className="bg-white/90 p-8 rounded-xl border-l-8 border-r-8 border-luxury-gold border-t-2 border-b-2 border-t-gray-200 border-b-gray-200 shadow-xl">
                <p className="text-2xl text-black italic font-bold leading-relaxed">
                  "Innovation knows no age. With determination and passion, extraordinary things are possible."
                </p>
                <p className="text-xl text-black font-bold mt-4">— Ali Hamza</p>
              </div>
              
              <div className="pt-4">
                <button className="cta-button group" data-testid="button-learn-more">
                  <i className="fas fa-rocket mr-2 group-hover:animate-bounce"></i>
                  Explore My Work
                </button>
              </div>
            </div>

            <div className="text-center relative">
              {/* Profile Image with luxury styling */}
              <div className="relative inline-block">
                <div className="absolute -inset-4 bg-gradient-to-r from-luxury-gold via-yellow-400 to-luxury-gold rounded-full blur-lg opacity-40 animate-pulse"></div>
                <div className="relative">
                  <img
                    src="/icons/best.jpeg"
                    alt="Ali Hamza - Creator & Founder"
                    className="w-64 h-64 md:w-72 md:h-72 object-cover rounded-full shadow-luxury-heavy border-4 border-luxury-gold"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent rounded-full"></div>
                  {/* Floating badge */}
                  <div className="absolute -bottom-2 -right-2 bg-black px-4 py-2 rounded-full font-bold text-sm shadow-luxury-medium border-2 border-luxury-gold" style={{color: '#FFD700'}}>
                    <i className="fas fa-star mr-1" style={{color: '#FFD700'}}></i>
                    <span style={{color: '#FFD700'}}>Creator</span>
                  </div>
                </div>
              </div>
              
              <div className="mt-8 space-y-4">
                <h3 className="font-serif text-4xl md:text-5xl font-bold text-black drop-shadow-sm">
                  Ali Hamza
                </h3>
                <p className="text-black font-bold text-xl md:text-2xl">
                  Creator, CEO & Founder
                </p>
                <div className="flex items-center justify-center space-x-3 text-black font-semibold text-lg">
                  <div className="flex items-center space-x-2">
                    <i className="fas fa-map-marker-alt text-black text-lg"></i>
                    <span>Pakistan</span>
                  </div>
                  <span className="mx-2 text-2xl">•</span>
                  <div className="flex items-center space-x-2">
                    <i className="fas fa-graduation-cap text-black text-lg"></i>
                    <span>8th Grade</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Skills Section */}
      <section className="py-20 bg-gradient-to-br from-luxury-gold via-yellow-400 to-luxury-gold text-black relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-20 left-20 w-40 h-40 border border-black/20 rounded-full animate-spin-slow"></div>
          <div className="absolute bottom-32 right-16 w-24 h-24 bg-black/10 rounded-full blur-xl"></div>
          <div className="absolute top-1/2 left-1/4 w-6 h-6 bg-black rounded-full animate-ping"></div>
          <div className="absolute top-1/3 right-1/3 w-8 h-8 bg-black/50 rounded-full animate-bounce"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-block mb-6">
              <div className="w-24 h-2 bg-gradient-to-r from-transparent via-black to-transparent mx-auto mb-4"></div>
              <span className="text-black font-bold tracking-wider uppercase text-lg">Technical Expertise</span>
            </div>
            <h2 className="font-serif text-4xl md:text-6xl font-bold mb-6 drop-shadow-sm">
              Mastering <span className="text-charcoal">Technology</span>
            </h2>
            <p className="text-xl text-black font-semibold max-w-3xl mx-auto leading-relaxed">
              Ali Hamza's comprehensive skill set spans across multiple programming languages, 
              frameworks, and cutting-edge technologies
            </p>
          </div>

          {/* Skills Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-16">
            {[
              { name: "HTML", icon: "fab fa-html5", color: "text-orange-500" },
              { name: "CSS", icon: "fab fa-css3-alt", color: "text-blue-500" },
              { name: "JavaScript", icon: "fab fa-js-square", color: "text-yellow-600" },
              { name: "React", icon: "fab fa-react", color: "text-cyan-500" },
              { name: "Next.js", icon: "fas fa-bolt", color: "text-black" },
              { name: "Python", icon: "fab fa-python", color: "text-green-600" },
              { name: "MySQL", icon: "fas fa-database", color: "text-blue-600" },
              { name: "MongoDB", icon: "fas fa-leaf", color: "text-green-700" },
              { name: "Java", icon: "fab fa-java", color: "text-red-600" },
              { name: "C Language", icon: "fas fa-code", color: "text-gray-700" }
            ].map((skill, index) => (
              <div key={index} className="group">
                <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 text-center hover:bg-white/90 transition-all duration-300 hover:scale-105 border-2 border-black/10 hover:border-black/20 shadow-lg hover:shadow-xl">
                  <div className={`w-16 h-16 ${skill.color} flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <i className={`${skill.icon} text-4xl`}></i>
                  </div>
                  <h3 className="font-bold text-black text-lg">
                    {skill.name}
                  </h3>
                </div>
              </div>
            ))}
          </div>

          {/* Specializations */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 text-center border-2 border-black/20 hover:border-black/30 transition-all duration-300 shadow-lg hover:shadow-xl">
              <div className="w-16 h-16 bg-luxury-gold rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                <i className="fas fa-brain text-black text-3xl"></i>
              </div>
              <h3 className="font-serif text-2xl font-bold text-black mb-4">
                AI & ChatGPT
              </h3>
              <p className="text-black font-semibold leading-relaxed">
                Exploring artificial intelligence and leveraging ChatGPT for innovative solutions and automated workflows.
              </p>
            </div>

            <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 text-center border-2 border-black/20 hover:border-black/30 transition-all duration-300 shadow-lg hover:shadow-xl">
              <div className="w-16 h-16 bg-luxury-gold rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                <i className="fas fa-globe text-black text-3xl"></i>
              </div>
              <h3 className="font-serif text-2xl font-bold text-black mb-4">
                Web Development
              </h3>
              <p className="text-black font-semibold leading-relaxed">
                Full-stack development expertise with modern frameworks, creating responsive and user-friendly applications.
              </p>
            </div>

            <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 text-center border-2 border-black/20 hover:border-black/30 transition-all duration-300 shadow-lg hover:shadow-xl">
              <div className="w-16 h-16 bg-luxury-gold rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                <i className="fas fa-rocket text-black text-3xl"></i>
              </div>
              <h3 className="font-serif text-2xl font-bold text-black mb-4">
                Innovation
              </h3>
              <p className="text-black font-semibold leading-relaxed">
                Constantly learning and adapting to new technologies, pushing the boundaries of what's possible.
              </p>
            </div>
          </div>

          {/* Achievement Badge */}
          <div className="text-center mt-16">
            <div className="inline-flex items-center bg-luxury-gold text-black px-12 py-6 rounded-full font-bold text-xl shadow-luxury-heavy border-4 border-black hover:scale-105 transition-all duration-300">
              <i className="fas fa-trophy mr-4 text-2xl text-black"></i>
              <span className="text-black font-extrabold">8th Grade Tech Prodigy from Pakistan</span>
              <i className="fas fa-star ml-4 text-2xl text-black"></i>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
