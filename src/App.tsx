import { Phone, MessageCircle, Truck, Package, Home, Building2, Shield, Clock, CheckCircle, Star, MapPin } from 'lucide-react';

function App() {
  const phoneNumber = "03117091760";
  const whatsappNumber = "923117091760";

  const handleCall = () => {
    window.location.href = `tel:${phoneNumber}`;
  };

  const handleWhatsApp = () => {
    window.open(`https://wa.me/${whatsappNumber}?text=Hello, I need help with moving services`, '_blank');
  };

  const services = [
    {
      icon: Home,
      title: "Home Shifting",
      description: "Complete home relocation with careful packing and safe transport of all your belongings.",
      image: "https://images.pexels.com/photos/7464230/pexels-photo-7464230.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
      icon: Building2,
      title: "Office Relocation",
      description: "Professional office moving services with minimal downtime for your business.",
      image: "https://images.pexels.com/photos/7464005/pexels-photo-7464005.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
      icon: Package,
      title: "Furniture Packing",
      description: "Expert furniture dismantling, packing, and reassembly at your new location.",
      image: "https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
      icon: Truck,
      title: "Loading & Unloading",
      description: "Trained staff to handle all heavy lifting with specialized equipment.",
      image: "https://images.pexels.com/photos/4246120/pexels-photo-4246120.jpeg?auto=compress&cs=tinysrgb&w=800"
    }
  ];

  const features = [
    { icon: Shield, text: "Safe & Secure Handling" },
    { icon: Clock, text: "On-Time Delivery" },
    { icon: Star, text: "Decades of Experience" },
    { icon: CheckCircle, text: "100% Satisfaction" }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Sticky Header with CTA */}
      <header className="sticky top-0 bg-white shadow-md z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <Truck className="w-8 h-8 text-orange-600" />
              <span className="text-xl font-bold text-gray-900">Packers & Movers PK</span>
            </div>
            <div className="flex gap-3">
              <button
                onClick={handleCall}
                className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-lg font-semibold flex items-center gap-2 transition-all transform hover:scale-105 shadow-lg"
              >
                <Phone className="w-5 h-5" />
                <span className="hidden sm:inline">Call Now</span>
              </button>
              <button
                onClick={handleWhatsApp}
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold flex items-center gap-2 transition-all transform hover:scale-105 shadow-lg"
              >
                <MessageCircle className="w-5 h-5" />
                <span className="hidden sm:inline">WhatsApp</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section with Truck Background */}
      <section
        className="relative pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-32 bg-cover bg-center bg-no-repeat overflow-hidden min-h-screen flex items-center"
        style={{
          backgroundImage: "url('/gemini-2.5-flash-image-preview (nano-banana)_a_remove_the_text_from.png')",
          backgroundAttachment: "fixed"
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/60 to-black/50"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-orange-600/20 via-transparent to-black/40"></div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-2 sm:mb-3">
              <MapPin className="w-5 h-5 sm:w-6 sm:h-6 text-orange-400" />
              <span className="text-orange-300 font-semibold text-sm sm:text-base lg:text-lg">Serving Lahore & All Pakistan</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-6xl xl:text-7xl font-bold text-white mb-3 sm:mb-4 lg:mb-5 leading-tight drop-shadow-lg">
              Your Trusted Moving Partner<br />
              <span className="text-orange-400">For Decades</span>
            </h1>
            <p className="text-sm sm:text-base lg:text-lg text-gray-100 mb-5 sm:mb-6 lg:mb-8 max-w-3xl mx-auto leading-relaxed drop-shadow-md">
              We make home and office moving easy, safe, and stress-free. From packing to delivery,
              our experienced team handles everything so you can relax.
            </p>

            {/* Main CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-2.5 sm:gap-3 justify-center items-center mb-5 sm:mb-6">
              <button
                onClick={handleCall}
                className="bg-orange-600 hover:bg-orange-700 text-white px-7 sm:px-10 py-3 sm:py-4 rounded-xl font-bold text-sm sm:text-base flex items-center justify-center gap-2 sm:gap-3 transition-all transform hover:scale-105 shadow-2xl w-full sm:w-auto"
              >
                <Phone className="w-5 h-5" />
                Call {phoneNumber}
              </button>
              <button
                onClick={handleWhatsApp}
                className="bg-green-600 hover:bg-green-700 text-white px-7 sm:px-10 py-3 sm:py-4 rounded-xl font-bold text-sm sm:text-base flex items-center justify-center gap-2 sm:gap-3 transition-all transform hover:scale-105 shadow-2xl w-full sm:w-auto"
              >
                <MessageCircle className="w-5 h-5" />
                Chat on WhatsApp
              </button>
            </div>

            <p className="text-xs sm:text-sm lg:text-base text-gray-100 drop-shadow-md font-semibold">
              ⚡ Quick Response • 📞 Free Consultation • 💯 Transparent Pricing
            </p>
          </div>
        </div>
      </section>

      {/* Features Bar */}
      <section className="bg-gray-900 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="flex items-center justify-center gap-3 text-white">
                  <Icon className="w-6 h-6 text-orange-400" />
                  <span className="font-semibold">{feature.text}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Premium Services</h2>
            <p className="text-xl text-gray-600">Professional moving solutions tailored to your needs</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className="bg-white border-2 border-gray-200 rounded-xl overflow-hidden hover:border-orange-500 hover:shadow-xl transition-all transform hover:-translate-y-2"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 left-4 bg-white w-14 h-14 rounded-lg flex items-center justify-center shadow-lg">
                      <Icon className="w-7 h-7 text-orange-600" />
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{service.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Work in Action</h2>
            <p className="text-xl text-gray-600">See our professional moving and packing services in action</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="group relative overflow-hidden rounded-xl shadow-lg h-72 cursor-pointer">
              <img
                src="/1.webp"
                alt="Sofa Wrapping Protection"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/20 group-hover:from-black/80 group-hover:to-black/30 transition-all flex items-end p-6">
                <div>
                  <h3 className="text-white text-lg font-bold">Professional Sofa Wrapping</h3>
                  <p className="text-gray-200 text-sm mt-1">Safe & secure furniture protection</p>
                </div>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-xl shadow-lg h-72 cursor-pointer">
              <img
                src="/2.webp"
                alt="Multiple Furniture Moving"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/20 group-hover:from-black/80 group-hover:to-black/30 transition-all flex items-end p-6">
                <div>
                  <h3 className="text-white text-lg font-bold">Complete Furniture Sets</h3>
                  <p className="text-gray-200 text-sm mt-1">Professional handling of multiple items</p>
                </div>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-xl shadow-lg h-72 cursor-pointer">
              <img
                src="/3.webp"
                alt="Wrapped Furniture in Room"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/20 group-hover:from-black/80 group-hover:to-black/30 transition-all flex items-end p-6">
                <div>
                  <h3 className="text-white text-lg font-bold">Room-Ready Furniture</h3>
                  <p className="text-gray-200 text-sm mt-1">Perfectly wrapped and organized placement</p>
                </div>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-xl shadow-lg h-72 cursor-pointer">
              <img
                src="/4.webp"
                alt="Cabinet Moving Service"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/20 group-hover:from-black/80 group-hover:to-black/30 transition-all flex items-end p-6">
                <div>
                  <h3 className="text-white text-lg font-bold">Large Cabinet Transport</h3>
                  <p className="text-gray-200 text-sm mt-1">Expert handling of oversized pieces</p>
                </div>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-xl shadow-lg h-72 cursor-pointer">
              <img
                src="/5.webp"
                alt="Secured Furniture Stacking"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/20 group-hover:from-black/80 group-hover:to-black/30 transition-all flex items-end p-6">
                <div>
                  <h3 className="text-white text-lg font-bold">Secured Stacking</h3>
                  <p className="text-gray-200 text-sm mt-1">Tight binding and professional organization</p>
                </div>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-xl shadow-lg h-72 cursor-pointer">
              <img
                src="/WhatsApp Image 2025-10-19 at 1.17.46 PM (1).jpeg"
                alt="Living Room Furniture Wrapping"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/20 group-hover:from-black/80 group-hover:to-black/30 transition-all flex items-end p-6">
                <div>
                  <h3 className="text-white text-lg font-bold">Living Room Sets</h3>
                  <p className="text-gray-200 text-sm mt-1">Comprehensive furniture protection</p>
                </div>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-xl shadow-lg h-72 cursor-pointer">
              <img
                src="/WhatsApp Image 2025-10-19 at 1.17.46 PM.jpeg"
                alt="Bedroom Furniture Transport"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/20 group-hover:from-black/80 group-hover:to-black/30 transition-all flex items-end p-6">
                <div>
                  <h3 className="text-white text-lg font-bold">Bedroom Furniture</h3>
                  <p className="text-gray-200 text-sm mt-1">Delicate handling of bedroom items</p>
                </div>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-xl shadow-lg h-72 cursor-pointer">
              <img
                src="/WhatsApp Image 2025-10-19 at 1.17.38 PM (1).jpeg"
                alt="Dining Set Moving"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/20 group-hover:from-black/80 group-hover:to-black/30 transition-all flex items-end p-6">
                <div>
                  <h3 className="text-white text-lg font-bold">Dining Set Transport</h3>
                  <p className="text-gray-200 text-sm mt-1">Safe movement of dining furniture</p>
                </div>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-xl shadow-lg h-72 cursor-pointer">
              <img
                src="/WhatsApp Image 2025-10-19 at 1.17.38 PM.jpeg"
                alt="Wrapped Items High Rise"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/20 group-hover:from-black/80 group-hover:to-black/30 transition-all flex items-end p-6">
                <div>
                  <h3 className="text-white text-lg font-bold">High-Rise Relocation</h3>
                  <p className="text-gray-200 text-sm mt-1">Professional apartment moving</p>
                </div>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-xl shadow-lg h-72 cursor-pointer">
              <img
                src="/WhatsApp Image 2025-10-19 at 1.17.39 PM (1).jpeg"
                alt="Complete Home Packing"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/20 group-hover:from-black/80 group-hover:to-black/30 transition-all flex items-end p-6">
                <div>
                  <h3 className="text-white text-lg font-bold">Complete Home Shifting</h3>
                  <p className="text-gray-200 text-sm mt-1">End-to-end moving solution</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fleet & Moving Services Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="space-y-6">
                <div>
                  <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                    Professional Fleet for <span className="text-orange-600">Safe Transport</span>
                  </h2>
                  <p className="text-lg text-gray-700 leading-relaxed mb-6">
                    Our well-maintained fleet of modern trucks ensures your belongings are transported safely and securely. Each vehicle is equipped with professional loading equipment and safety features to protect your items during transit.
                  </p>
                </div>

                <div className="space-y-4">
                  {[
                    {
                      title: "Modern Fleet",
                      description: "Well-maintained trucks with advanced safety features for secure transportation of your belongings."
                    },
                    {
                      title: "Expert Loading",
                      description: "Professional loading techniques ensure optimal space utilization and maximum protection for all items."
                    },
                    {
                      title: "Safe Transit",
                      description: "Trained drivers and secure vehicles guarantee your belongings arrive safely at their destination."
                    },
                    {
                      title: "Long-Distance Ready",
                      description: "Our fleet is equipped for both local and national moves across all of Pakistan."
                    }
                  ].map((item, index) => (
                    <div key={index} className="flex gap-4 p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
                      <div className="flex-shrink-0">
                        <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-orange-600">
                          <CheckCircle className="h-6 w-6 text-white" />
                        </div>
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-gray-900 mb-1">{item.title}</h3>
                        <p className="text-gray-600">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  onClick={handleCall}
                  className="mt-8 bg-orange-600 hover:bg-orange-700 text-white px-10 py-4 rounded-xl font-bold text-lg flex items-center gap-3 transition-all transform hover:scale-105 shadow-lg w-full sm:w-auto"
                >
                  <Phone className="w-6 h-6" />
                  Get Your Free Consultation
                </button>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="/Generated Image November 02, 2025 - 4_28PM.png"
                  alt="Professional Moving Truck Fleet"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Why Choose Packers & Movers PK?</h2>
              <div className="space-y-6">
                {[
                  {
                    title: "Decades of Experience",
                    description: "Our seasoned team has successfully completed thousands of moves across Pakistan."
                  },
                  {
                    title: "Transparent Pricing",
                    description: "No hidden charges. Get a clear quote upfront with detailed breakdown of all costs."
                  },
                  {
                    title: "Premium Packing Materials",
                    description: "We use high-quality packing materials to ensure your belongings stay safe during transit."
                  },
                  {
                    title: "Skilled Professionals",
                    description: "Our trained staff handles your items with care, from fragile glassware to heavy furniture."
                  },
                  {
                    title: "Careful Item Handling",
                    description: "Every item is handled with extreme care using proper techniques and quality packing materials."
                  }
                ].map((item, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex-shrink-0">
                      <CheckCircle className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 mb-1">{item.title}</h3>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-orange-600 rounded-2xl p-10 text-white shadow-2xl">
              <h3 className="text-3xl font-bold mb-6">Ready to Move?</h3>
              <p className="text-lg mb-8 text-orange-50">
                Get a free consultation and quote today. Our team is standing by to make your move stress-free!
              </p>
              <div className="space-y-4">
                <button
                  onClick={handleCall}
                  className="w-full bg-white text-orange-600 px-8 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-3 hover:bg-orange-50 transition-all transform hover:scale-105"
                >
                  <Phone className="w-6 h-6" />
                  Call {phoneNumber}
                </button>
                <button
                  onClick={handleWhatsApp}
                  className="w-full bg-green-600 text-white px-8 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-3 hover:bg-green-700 transition-all transform hover:scale-105"
                >
                  <MessageCircle className="w-6 h-6" />
                  Message on WhatsApp
                </button>
              </div>
              <p className="text-center mt-6 text-orange-100 text-sm">
                Available 24/7 • Quick Response Guaranteed
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Get a Free Quote</h2>
            <p className="text-xl text-gray-600">Fill out the form below and we'll get back to you within 30 minutes</p>
          </div>

          <form className="bg-gray-50 rounded-2xl p-8 shadow-lg">
            <div className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-gray-900 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:ring focus:ring-orange-200 transition-colors"
                  placeholder="Enter your full name"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-semibold text-gray-900 mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  id="phone"
                  required
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:ring focus:ring-orange-200 transition-colors"
                  placeholder="03XX XXXXXXX"
                />
              </div>

              <div>
                <label htmlFor="service" className="block text-sm font-semibold text-gray-900 mb-2">
                  Service Needed *
                </label>
                <select
                  id="service"
                  required
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:ring focus:ring-orange-200 transition-colors"
                >
                  <option value="">Select a service</option>
                  <option value="home">Home Shifting</option>
                  <option value="office">Office Relocation</option>
                  <option value="furniture">Furniture Moving</option>
                  <option value="loading">Loading & Unloading</option>
                </select>
              </div>

              <div>
                <label htmlFor="from" className="block text-sm font-semibold text-gray-900 mb-2">
                  Moving From
                </label>
                <input
                  type="text"
                  id="from"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:ring focus:ring-orange-200 transition-colors"
                  placeholder="Current location"
                />
              </div>

              <div>
                <label htmlFor="to" className="block text-sm font-semibold text-gray-900 mb-2">
                  Moving To
                </label>
                <input
                  type="text"
                  id="to"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:ring focus:ring-orange-200 transition-colors"
                  placeholder="Destination location"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-gray-900 mb-2">
                  Additional Details
                </label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:ring focus:ring-orange-200 transition-colors"
                  placeholder="Tell us about your moving requirements..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all transform hover:scale-105 shadow-lg"
              >
                Submit Request
              </button>

              <div className="text-center pt-4 border-t-2 border-gray-200">
                <p className="text-gray-700 font-semibold mb-3">Prefer to talk directly?</p>
                <div className="flex gap-3 justify-center">
                  <button
                    type="button"
                    onClick={handleCall}
                    className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-lg font-semibold flex items-center gap-2 transition-all"
                  >
                    <Phone className="w-5 h-5" />
                    Call Now
                  </button>
                  <button
                    type="button"
                    onClick={handleWhatsApp}
                    className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold flex items-center gap-2 transition-all"
                  >
                    <MessageCircle className="w-5 h-5" />
                    WhatsApp
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Truck className="w-8 h-8 text-orange-500" />
                <span className="text-xl font-bold">Packers & Movers PK</span>
              </div>
              <p className="text-gray-400 leading-relaxed">
                Decades of experience in making your move easy, safe, and stress-free across Pakistan.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-4">Our Services</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Home Shifting</li>
                <li>Office Relocation</li>
                <li>Furniture Packing & Moving</li>
                <li>Loading & Unloading</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-4">Contact Us</h3>
              <div className="space-y-3">
                <button
                  onClick={handleCall}
                  className="flex items-center gap-2 text-gray-400 hover:text-orange-400 transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  {phoneNumber}
                </button>
                <div className="flex items-center gap-2 text-gray-400">
                  <MapPin className="w-5 h-5" />
                  Lahore, Pakistan
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center">
            <p className="text-gray-400">
              © 2024 Packers and Movers PK. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-40">
        <button
          onClick={handleCall}
          className="bg-orange-600 hover:bg-orange-700 text-white p-4 rounded-full shadow-2xl transition-all transform hover:scale-110 animate-pulse"
          title="Call us now"
        >
          <Phone className="w-6 h-6" />
        </button>
        <button
          onClick={handleWhatsApp}
          className="bg-green-600 hover:bg-green-700 text-white p-4 rounded-full shadow-2xl transition-all transform hover:scale-110"
          title="Message us on WhatsApp"
        >
          <MessageCircle className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
}

export default App;
