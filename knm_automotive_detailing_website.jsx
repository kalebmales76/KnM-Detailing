export default function KnMAutomotiveDetailing() {
  const services = [
    {
      title: 'Basic Interior Detail',
      description: 'Vacuuming, wipe down, window cleaning, and interior refresh.',
      price: 'Starting at $80',
    },
    {
      title: 'Deep Interior Detail',
      description: 'Deep cleaning for carpets, seats, cup holders, vents, and hard-to-reach areas.',
      price: 'Starting at $150',
    },
    {
      title: 'Stain & Odor Removal',
      description: 'Targeted stain treatment and odor elimination for a cleaner interior.',
      price: 'Call for Quote',
    },
    {
      title: 'Full Interior Restoration',
      description: 'Complete interior transformation package with shampooing and protection.',
      price: 'Starting at $220',
    },
  ];

  const reviews = [
    {
      name: 'Michael R.',
      text: 'My car looked brand new after the detail. Highly recommend KnM Automotive Detailing!',
    },
    {
      name: 'Sarah T.',
      text: 'Professional service and amazing attention to detail.',
    },
    {
      name: 'David L.',
      text: 'Best detailing experience I’ve had in Jackson.',
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-5 border-b border-zinc-800 sticky top-0 bg-black/90 backdrop-blur z-50">
        <h1 className="text-2xl font-bold tracking-wide">KnM Automotive Detailing</h1>
        <div className="hidden md:flex gap-6 text-sm uppercase tracking-wider">
          <a href="#services" className="hover:text-gray-300">Services</a>
          <a href="#gallery" className="hover:text-gray-300">Gallery</a>
          <a href="#reviews" className="hover:text-gray-300">Reviews</a>
          <a href="#contact" className="hover:text-gray-300">Contact</a>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative flex flex-col items-center justify-center text-center px-6 py-28 bg-gradient-to-b from-zinc-900 to-black overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1600&auto=format&fit=crop')] bg-cover bg-center"></div>

        <div className="relative z-10 max-w-3xl">
          <h2 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
            Professional Interior Car Detailing in Jackson, Michigan
          </h2>

          <p className="text-lg md:text-xl text-gray-300 mb-8">
            Professional interior detailing services that leave your vehicle looking and feeling brand new.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#contact"
              className="bg-white text-black px-8 py-4 rounded-2xl font-semibold hover:scale-105 transition"
            >
              Book Appointment
            </a>

            <a
              href="#services"
              className="border border-white px-8 py-4 rounded-2xl font-semibold hover:bg-white hover:text-black transition"
            >
              View Services
            </a>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="px-6 py-20 max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <h3 className="text-4xl font-bold mb-4">Our Services</h3>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Premium interior detailing packages tailored to your vehicle.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 hover:border-white transition"
            >
              <h4 className="text-2xl font-bold mb-3">{service.title}</h4>
              <p className="text-gray-400 mb-6">{service.description}</p>
              <p className="text-xl font-semibold">{service.price}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="px-6 py-20 bg-zinc-950">
        <div className="text-center mb-14">
          <h3 className="text-4xl font-bold mb-4">Before & After</h3>
          <p className="text-gray-400">Show off your interior detailing transformations here.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div
              key={item}
              className="aspect-video rounded-3xl overflow-hidden border border-zinc-800 bg-zinc-900"
            >
              <img
                src={`https://picsum.photos/800/500?random=${item}`}
                alt="Vehicle Detail"
                className="w-full h-full object-cover hover:scale-105 transition duration-300"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="px-6 py-20 max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <h3 className="text-4xl font-bold mb-4">Customer Reviews</h3>
          <p className="text-gray-400">What customers are saying about KnM Automotive Detailing.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6"
            >
              <p className="text-gray-300 mb-6">“{review.text}”</p>
              <h4 className="font-bold text-lg">- {review.name}</h4>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="px-6 py-20 bg-zinc-950">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-4xl font-bold mb-4">Book Your Detail Today</h3>
          <p className="text-gray-400 mb-10">
            Contact KnM Automotive Detailing for appointments, pricing, and custom quotes.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-10">
            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
              <h4 className="text-xl font-bold mb-2">Phone</h4>
              <p className="text-gray-300">(517) 555-1234</p>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
              <h4 className="text-xl font-bold mb-2">Instagram</h4>
              <p className="text-gray-300">@knmdetailing</p>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
              <h4 className="text-xl font-bold mb-2">Service Area</h4>
              <p className="text-gray-300">Jackson, Michigan</p>
            </div>
          </div>

          <form className="grid gap-4 text-left bg-black border border-zinc-800 p-8 rounded-3xl">
            <input
              type="text"
              placeholder="Your Name"
              className="bg-zinc-900 border border-zinc-700 rounded-2xl px-4 py-3 outline-none"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="bg-zinc-900 border border-zinc-700 rounded-2xl px-4 py-3 outline-none"
            />

            <textarea
              rows="5"
              placeholder="Tell us about your vehicle and interior detailing needs"
              className="bg-zinc-900 border border-zinc-700 rounded-2xl px-4 py-3 outline-none"
            ></textarea>

            <button
              type="submit"
              className="bg-white text-black py-4 rounded-2xl font-bold hover:scale-[1.02] transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 py-8 text-center text-gray-500 text-sm">
        © 2026 KnM Automotive Detailing. All rights reserved.
      </footer>
    </div>
  );
}
