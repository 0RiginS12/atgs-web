import {
  Camera,
  GraduationCap,
  CalendarDays,
  Image,
} from "lucide-react";
export default function ATGSWebsite() {
  return (
    <div className="min-h-screen bg-[#020617] text-white font-sans overflow-x-hidden">
      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-black/20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <img src="/logo/LogoATGSWhite.png" alt="ATGS Logo" className="h-12 w-auto brightness-110" />

          <div className="hidden md:flex items-center gap-8 text-sm text-white/80">
            <a href="#home" className="hover:text-blue-400 transition">Home</a>
            <a href="#services" className="hover:text-blue-400 transition">Services</a>
            <a href="#portfolio" className="hover:text-blue-400 transition">Portfolio</a>
            <a href="#pricing" className="hover:text-blue-400 transition">Pricelist</a>
            <a href="#invoice" className="hover:text-blue-400 transition">Invoice</a>
            <a href="#contact" className="hover:text-blue-400 transition">Contact</a>
          </div>

          <button className="bg-blue-600 hover:bg-blue-500 transition px-5 py-2 rounded-xl text-sm shadow-lg shadow-blue-500/30">
            Book Project
          </button>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center px-6"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(37,99,235,0.35),transparent_40%)]"></div>

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center relative z-10">
          <div>
            <p className="uppercase tracking-[0.3em] text-blue-400 text-sm mb-5">
              Creative Production
            </p>

            <h1 className="text-5xl lg:text-7xl font-bold leading-tight mb-6">
              Bringing Stories
              <span className="block text-blue-400">Into Visual Reality</span>
            </h1>

            <p className="text-white/70 text-lg leading-relaxed max-w-xl mb-10">
              ATGS adalah creative production house yang bergerak di bidang
              dokumentasi wedding, prewedding, graduation, outing, event, dan photoshoot.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="bg-blue-600 hover:bg-blue-500 transition px-7 py-4 rounded-2xl font-medium shadow-xl shadow-blue-500/30">
                Our Services
              </button>

              <button className="border border-white/20 bg-white/5 hover:bg-white/10 transition px-7 py-4 rounded-2xl backdrop-blur-md">
                View Portfolio
              </button>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-blue-500 blur-[120px] opacity-30"></div>

            <div className="relative bg-white/5 border border-white/10 backdrop-blur-xl rounded-[32px] overflow-hidden shadow-2xl shadow-blue-900/30">
              <img
                src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=1400&auto=format&fit=crop"
                alt="Camera"
                className="w-full h-[500px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-28 px-6 bg-white text-black">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <p className="text-blue-600 uppercase tracking-[0.2em] text-sm mb-4">
              What We Do
            </p>

            <h2 className="text-5xl font-bold">Layanan Kami</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
  {
    title: "Wedding & Prewedding",
    icon: <Camera className="text-blue-600 w-7 h-7" />,
  },
  {
    title: "Graduation",
    icon: <GraduationCap className="text-blue-600 w-7 h-7" />,
  },
  {
    title: "Outing & Event",
    icon: <CalendarDays className="text-blue-600 w-7 h-7" />,
  },
  {
    title: "Photoshoot",
    icon: <Image className="text-blue-600 w-7 h-7" />,
  },
].map((service, index) => (
  <div
    key={index}
    className="bg-[#F8FAFC] border border-gray-200 rounded-3xl p-8 hover:-translate-y-2 transition duration-300 shadow-sm hover:shadow-xl"
  >
    <div className="w-14 h-14 rounded-2xl bg-blue-600/10 flex items-center justify-center mb-6">
      {service.icon}
    </div>

    <h3 className="text-2xl font-semibold mb-4">
      {service.title}
    </h3>

    <p className="text-gray-600 leading-relaxed mb-6">
      Solusi kreatif profesional untuk kebutuhan produksi visual dan dokumentasi modern.
    </p>

    <a
  href="#portfolio"
  className="text-blue-600 font-medium hover:underline"
>
  Learn More →
</a>
  </div>
))}
          </div>
        </div>
      </section>

      {/* PORTFOLIO */}
      <section id="portfolio" className="py-28 px-6 bg-[#020617]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-16">
            <div>
              <p className="uppercase tracking-[0.2em] text-blue-400 text-sm mb-4">
                Portfolio
              </p>

              <h2 className="text-5xl font-bold">Karya Terbaru</h2>
            </div>

            <button className="hidden md:block border border-white/20 px-6 py-3 rounded-2xl hover:bg-white/10 transition">
              View All
            </button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=1200&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=1200&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1516280440614-37939bbacd81?q=80&w=1200&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop",
            ].map((img, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-[28px]"
              >
                <img
                  src={img}
                  alt="Portfolio"
                  className="w-full h-[350px] object-cover group-hover:scale-110 transition duration-700"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent"></div>

                <div className="absolute bottom-6 left-6">
                  <p className="text-sm text-blue-300 mb-2">ATGS Project</p>
                  <h3 className="text-2xl font-semibold">Creative Visual</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICELIST */}
      <section id="pricing" className="py-28 px-6 bg-white text-black">
        <div className="max-w-7xl mx-auto text-center">
          <p className="uppercase tracking-[0.2em] text-blue-600 text-sm mb-4">
            Pricelist
          </p>

          <h2 className="text-5xl font-bold mb-16">Production Packages</h2>

          <div className="grid lg:grid-cols-3 gap-8">
            {[
              {
                title: "Basic",
                price: "2.500.000",
              },
              {
                title: "Standard",
                price: "4.500.000",
              },
              {
                title: "Premium",
                price: "7.500.000",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="rounded-[32px] border border-gray-200 p-10 bg-[#F8FAFC] hover:shadow-2xl transition"
              >
                <h3 className="text-3xl font-bold mb-4">{item.title}</h3>

                <p className="text-5xl font-bold text-blue-600 mb-8">
                  Rp {item.price}
                </p>

                <ul className="space-y-4 text-gray-600 mb-10 text-left">
                  <li>• 1-2 Camera</li>
                  <li>• Full HD Video</li>
                  <li>• Cinematic Editing</li>
                  <li>• Color Grading</li>
                </ul>

                <button className="w-full bg-blue-600 hover:bg-blue-500 text-white py-4 rounded-2xl transition">
                  Choose Package
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INVOICE CTA */}
      <section id="invoice" className="py-28 px-6 bg-[#020617] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.3),transparent_50%)]"></div>

        <div className="max-w-5xl mx-auto relative z-10 text-center">
          <p className="uppercase tracking-[0.2em] text-blue-400 text-sm mb-4">
            Invoice Generator
          </p>

          <h2 className="text-5xl font-bold mb-6">
            Buat Invoice Profesional
            <span className="block text-blue-400">Dalam Hitungan Detik</span>
          </h2>

          <p className="text-white/70 text-lg max-w-2xl mx-auto mb-10">
            Generate invoice otomatis untuk client dengan tampilan clean,
            professional, dan siap export PDF.
          </p>

          <button className="bg-blue-600 hover:bg-blue-500 transition px-8 py-4 rounded-2xl text-lg shadow-2xl shadow-blue-500/30">
            Open Invoice Generator
          </button>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-28 px-6 bg-white text-black">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="uppercase tracking-[0.2em] text-blue-600 text-sm mb-4">
              Contact
            </p>

            <h2 className="text-5xl font-bold mb-8">
              Let’s Build Your Next Story
            </h2>

            <p className="text-gray-600 text-lg leading-relaxed mb-10">
              Punya project event, short movie, livestream, atau dokumentasi?
              Yuk diskusi dan wujudkan visual terbaik bersama ATGS.
            </p>

            <div className="space-y-5 text-lg">
              <p>📍 Denpasar, Bali</p>
              <p>📞 +62 812 3456 7890</p>
              <p>📸 @atgsproduction</p>
            </div>
          </div>

          <div className="bg-[#F8FAFC] border border-gray-200 rounded-[32px] p-10 shadow-xl">
            <div className="space-y-6">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full p-4 rounded-2xl border border-gray-200 outline-none focus:border-blue-500"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="w-full p-4 rounded-2xl border border-gray-200 outline-none focus:border-blue-500"
              />

              <textarea
                rows={5}
                placeholder="Tell us about your project"
                className="w-full p-4 rounded-2xl border border-gray-200 outline-none focus:border-blue-500"
              ></textarea>

              <button className="w-full bg-blue-600 hover:bg-blue-500 text-white py-4 rounded-2xl transition text-lg">
                Send Message
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#020617] border-t border-white/10 py-10 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <img src="/logo/LogoATGSWhite.png" alt="ATGS Logo" className="h-12 w-auto brightness-110" />
            <p className="text-white/50">
              Bringing Stories Into Visual Reality.
            </p>
          </div>

          <div className="flex gap-6 text-white/60">
            <a href="#">Instagram</a>
            <a href="#">TikTok</a>
            <a href="#">YouTube</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
