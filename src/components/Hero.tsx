import { MapPin, Star, Clock, ArrowDown } from 'lucide-react';
import heroData from '../../content/hero.json';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroData.image}
          alt="Salon piękności"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-900/90 via-primary-800/80 to-accent-500/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20" />
      </div>

      {/* Decorative elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-primary-400/20 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-accent-400/15 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="animate-fade-in-up inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 text-warm-400 fill-warm-400" />
                ))}
              </div>
              <span className="text-white/90 text-sm font-medium">{heroData.badge}</span>
            </div>

            {/* Heading */}
            <div className="space-y-4 animate-fade-in-up animation-delay-200">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight">
                {heroData.heading.split(' ').length > 1 ? (
                  <>
                    {heroData.heading.split(' ')[0]}
                    <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary-200 via-primary-300 to-accent-300">
                      {heroData.heading.split(' ').slice(1).join(' ')}
                    </span>
                  </>
                ) : (
                  heroData.heading
                )}
              </h1>
              <p className="text-lg sm:text-xl text-white/80 max-w-lg leading-relaxed">
                {heroData.subheading}
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 animate-fade-in-up animation-delay-400">
              <a
                href={heroData.cta_primary_link}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 bg-white text-primary-700 font-bold rounded-full hover:bg-primary-50 transition-all duration-300 shadow-2xl shadow-black/20 hover:shadow-black/30 text-sm sm:text-base"
              >
                {heroData.cta_primary_text}
              </a>
              <a
                href={heroData.cta_secondary_link}
                className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-full border border-white/25 hover:bg-white/20 transition-all duration-300 text-sm sm:text-base"
              >
                {heroData.cta_secondary_text}
              </a>
            </div>

            {/* Info Bar */}
            <div className="flex flex-wrap items-center gap-6 text-white/70 text-sm animate-fade-in-up animation-delay-600">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>Wejherowo</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>Pon-Pt: 9:00-20:00</span>
              </div>
            </div>
          </div>

          {/* Right - Stats Cards */}
          <div className="hidden lg:flex flex-col items-end gap-6">
            <div className="animate-fade-in-up animation-delay-400 bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 max-w-xs">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center">
                  <Star className="w-5 h-5 text-white fill-white" />
                </div>
                <div>
                  <p className="text-white font-bold text-lg">5.0 / 5.0</p>
                  <p className="text-white/60 text-xs">Ocena Google</p>
                </div>
              </div>
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-warm-400 fill-warm-400" />
                ))}
              </div>
            </div>

            <div className="animate-fade-in-up animation-delay-600 bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 max-w-xs mr-12">
              <p className="text-white/90 text-sm italic leading-relaxed">
                "Wspaniałe miejsce! Ogromna poprawa skóry po zabiegach."
              </p>
              <p className="text-white/50 text-xs mt-2">- Karolina Z.</p>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ArrowDown className="w-5 h-5 text-white/50" />
        </div>
      </div>
    </section>
  );
}
