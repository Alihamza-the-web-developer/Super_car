export default function Hero() {
  const handleExploreFleet = () => {
    const fleetSection = document.getElementById('fleet');
    if (fleetSection) {
      fleetSection.scrollIntoView({ behavior: 'smooth' });
    }
  };
// separte . ui componenets documetn.getelemetby id fleet 
  return (
    <section className="h-screen hero-bg flex items-center justify-center text-white relative">
      <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center fadeInUp">
        <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold mb-6 tracking-tight leading-tight">
          <span className="luxury-gold">Luxury car <br /></span>Transportation
        </h1>
        <p className="text-lg md:text-xl lg:text-2xl mb-8 opacity-90 font-light tracking-wide max-w-3xl mx-auto leading-relaxed">
          Experience unparalleled luxury with our premium fleet of exotic vehicles. From Rolls-Royce to McLaren, every journey is extraordinary.
        </p>
        <button
          onClick={handleExploreFleet}
          className="cta-button"
          data-testid="button-explore-fleet"
        >
          <i className="fas fa-car"></i>
          Explore Fleet
        </button>
      </div>
    </section>
  );
}
