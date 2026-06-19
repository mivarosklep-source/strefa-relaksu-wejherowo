import { Sparkles, Scissors, PaintBucket, Heart, Eye, Flower2 } from 'lucide-react';

const services = [
  {
    icon: <Sparkles className="w-6 h-6" />,
    emoji: "💆‍♀️",
    title: "Kosmetologia",
    description: "Zabiegi pielęgnacyjne, oczyszczanie wodorowe, kawitacja, infuzja tlenowa, mezoterapia mikroigłowa, masaż Kobido i wiele więcej.",
    image: "https://images.pexels.com/photos/3985325/pexels-photo-3985325.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600",
    features: ["Oczyszczanie wodorowe", "Masaż Kobido", "Mezoterapia", "Fale radiowe"],
    color: "from-pink-500 to-rose-500",
    bgColor: "bg-pink-50",
  },
  {
    icon: <Scissors className="w-6 h-6" />,
    emoji: "✂️",
    title: "Fryzjerstwo",
    description: "Strzyżenie damskie i męskie, koloryzacja, pasemka, Airtouch, czesanie okolicznościowe i zabiegi odbudowy włosów.",
    image: "https://images.pexels.com/photos/8834079/pexels-photo-8834079.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600",
    features: ["Strzyżenie", "Koloryzacja", "Pasemka", "Airtouch"],
    color: "from-violet-500 to-purple-500",
    bgColor: "bg-violet-50",
  },
  {
    icon: <PaintBucket className="w-6 h-6" />,
    emoji: "✨",
    title: "Makijaż permanentny",
    description: "Brwi metodą pudrową, ombre i insta brow. Kreska soft liner, eyeliner i kreska cieniowana. Profesjonalna pigmentacja.",
    image: "https://images.pexels.com/photos/8826403/pexels-photo-8826403.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600",
    features: ["Brwi pudrowe", "Ombre", "Kreska eyeliner", "Dopigmentowanie"],
    color: "from-amber-500 to-orange-500",
    bgColor: "bg-amber-50",
  },
  {
    icon: <Heart className="w-6 h-6" />,
    emoji: "💅",
    title: "Manicure i Pedicure",
    description: "Manicure hybrydowy i klasyczny, żel, przedłużanie paznokci, pedicure klasyczny i hybrydowy. Perfekcyjne wykończenie.",
    image: "https://images.pexels.com/photos/5484948/pexels-photo-5484948.png?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600",
    features: ["Hybrydowy", "Żel", "Przedłużanie", "Pedicure"],
    color: "from-rose-500 to-pink-500",
    bgColor: "bg-rose-50",
  },
  {
    icon: <Eye className="w-6 h-6" />,
    emoji: "👁️",
    title: "Stylizacja rzęs i brwi",
    description: "Przedłużanie rzęs 1:1, efekt 2-8D, Hollywood effect, lifting i laminacja. Henna pudrowa brwi z regulacją.",
    image: "https://images.pexels.com/photos/5128265/pexels-photo-5128265.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600",
    features: ["Rzęsy 1:1", "Hollywood effect", "Lifting", "Henna pudrowa"],
    color: "from-teal-500 to-emerald-500",
    bgColor: "bg-teal-50",
  },
  {
    icon: <Flower2 className="w-6 h-6" />,
    emoji: "🌸",
    title: "Makijaż i depilacja",
    description: "Makijaż okolicznościowy i ślubny. Depilacja woskiem — nogi, bikini, twarz. Profesjonalne wykończenie na każdą okazję.",
    image: "https://images.pexels.com/photos/12115040/pexels-photo-12115040.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600",
    features: ["Makijaż ślubny", "Okolicznościowy", "Depilacja woskiem", "Tatuaż"],
    color: "from-fuchsia-500 to-purple-500",
    bgColor: "bg-fuchsia-50",
  },
];

export default function Services() {
  return (
    <section id="uslugi" className="py-20 sm:py-28 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary-50 text-primary-700 rounded-full text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            Nasze usługi
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Pełen zakres usług{' '}
            <span className="text-gradient">dla Twojego piękna</span>
          </h2>
          <p className="text-lg text-gray-500 leading-relaxed">
            W Strefie Relaksu znajdziesz kompleksową ofertę — od kosmetologii, przez fryzjerstwo, 
            po makijaż permanentny. Wszystko w jednym miejscu.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 service-card border border-gray-100"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${service.color} opacity-30 group-hover:opacity-40 transition-opacity`} />
                <div className="absolute top-4 left-4">
                  <span className="text-3xl">{service.emoji}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-display text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">{service.description}</p>
                <div className="flex flex-wrap gap-2">
                  {service.features.map((feature, i) => (
                    <span
                      key={i}
                      className={`${service.bgColor} text-gray-700 text-xs font-medium px-3 py-1 rounded-full`}
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
