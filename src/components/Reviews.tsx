import { Star, Quote, ExternalLink } from 'lucide-react';

const reviews = [
  {
    name: "Karolina Zelewska",
    badge: "Lokalny przewodnik · 36 opinii",
    time: "5 miesięcy temu",
    text: "Wspaniałe miejsce! Korzystam z usług Pani Hani od ponad roku i z każdej wizyty jestem bardzo zadowolona. Zauważyłam ogromną poprawę skóry po wodorowym oczyszczaniu i zastosowaniu usłyszanych wskazówek :)",
    rating: 5,
    initials: "KZ",
    color: "from-pink-400 to-rose-500",
  },
  {
    name: "Ewa Lechicka",
    badge: "4 opinie · 1 zdjęcie",
    time: "2 lata temu",
    text: "Korzystałam z usług salonu zarówno w zakresie makijażu permanentnego brwi jak i masażu twarzy kobido. Polecam każdemu i jedno i drugie. Kobido - cudowne doświadczenie i uczucie :)",
    rating: 5,
    initials: "EL",
    color: "from-violet-400 to-purple-500",
  },
  {
    name: "Patrycja Blaszke",
    badge: "Lokalny przewodnik · 17 opinii",
    time: "4 lata temu",
    text: "Super. Polecam! Jestem bardzo zadowolona. Pani Hania cudowna kobieta - doradzi, wytłumaczy, poświęci odpowiednią ilość czasu. Bardzo pozytywnie 😊",
    rating: 5,
    initials: "PB",
    color: "from-amber-400 to-orange-500",
  },
  {
    name: "Karolina Hewelt",
    badge: "5 opinii",
    time: "6 lat temu",
    text: "Usługi na najwyższym poziomie. Jestem klientką od 20 lat i nie wyobrażam sobie żeby studia nie było. Fryzjerstwo, paznokcie, kosmetyczka — pełen pakiet usług.",
    rating: 5,
    initials: "KH",
    color: "from-teal-400 to-emerald-500",
  },
  {
    name: "Marta Nowosielska",
    badge: "6 opinii · 4 zdjęcia",
    time: "2 lata temu",
    text: "Pani Julia wie co robi. Dziękuję za ładny kolor i cięcie. Henna brwi też wygląda ładnie. Polecam gorąco i do zobaczenia.",
    rating: 5,
    initials: "MN",
    color: "from-rose-400 to-pink-500",
  },
  {
    name: "Magdalena Pikulicka",
    badge: "Lokalny przewodnik · 11 opinii",
    time: "5 lat temu",
    text: "Doskonała atmosfera i profesjonalna obsługa. Każdej kobiecie, która chce poczuć się piękniejsza polecam oddać się w ręce Hani.",
    rating: 5,
    initials: "MP",
    color: "from-indigo-400 to-blue-500",
  },
  {
    name: "Paweł Podbiał",
    badge: "9 opinii · 2 zdjęcia",
    time: "9 miesięcy temu",
    text: "Bardzo dobra obsługa z rzetelnym podejściem do klienta.",
    rating: 5,
    initials: "PP",
    color: "from-cyan-400 to-teal-500",
  },
  {
    name: "Marta Zarska",
    badge: "Lokalny przewodnik · 12 opinii",
    time: "2 lata temu",
    text: "Korzystam z usług Pani Ludmiły — manicure i pedicure. Serdecznie polecam!",
    rating: 5,
    initials: "MZ",
    color: "from-fuchsia-400 to-purple-500",
  },
  {
    name: "Beata",
    badge: "Lokalny przewodnik · 18 opinii",
    time: "4 lata temu",
    text: "Paznokcie zrobione super! Pani Ludmiła 👍 pozytywna osoba, bardzo zadowolona 😜👍",
    rating: 5,
    initials: "B",
    color: "from-lime-400 to-green-500",
  },
  {
    name: "Alicja Alicja",
    badge: "Lokalny przewodnik · 108 opinii",
    time: "2 lata temu",
    text: "Profesjonalne podejście do klienta oraz wykonanie usługi. Polecam ;)",
    rating: 5,
    initials: "AA",
    color: "from-sky-400 to-blue-500",
  },
];

export default function Reviews() {
  return (
    <section id="opinie" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-warm-50 text-warm-500 rounded-full text-sm font-medium mb-6">
            ⭐ Opinie naszych klientów
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Co mówią o nas <span className="text-gradient">klienci</span>
          </h2>
          <p className="text-lg text-gray-500 leading-relaxed">
            Ocena 5.0 na Google Maps — dziękujemy za zaufanie!
          </p>

          {/* Rating Summary */}
          <div className="mt-8 inline-flex items-center gap-6 bg-gradient-to-r from-warm-50 to-amber-50 px-8 py-4 rounded-2xl border border-warm-100">
            <div className="text-center">
              <div className="text-4xl font-bold text-gray-900">5.0</div>
              <div className="flex items-center gap-0.5 mt-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-warm-400 fill-warm-400" />
                ))}
              </div>
            </div>
            <div className="h-12 w-px bg-warm-200" />
            <div className="text-left">
              <div className="text-2xl font-bold text-gray-900">35</div>
              <div className="text-sm text-gray-500">opinii Google</div>
            </div>
            <div className="h-12 w-px bg-warm-200" />
            <div className="text-left">
              <div className="text-2xl font-bold text-gray-900">298</div>
              <div className="text-sm text-gray-500">opinii Booksy</div>
            </div>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.slice(0, 6).map((review, index) => (
            <div
              key={index}
              className="review-card bg-white rounded-2xl p-6 border border-gray-100 shadow-sm relative"
            >
              {/* Quote icon */}
              <Quote className="absolute top-4 right-4 w-8 h-8 text-primary-100" />

              {/* Stars */}
              <div className="flex items-center gap-0.5 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-warm-400 fill-warm-400" />
                ))}
              </div>

              {/* Text */}
              <p className="text-gray-600 text-sm leading-relaxed mb-6 relative z-10">
                "{review.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${review.color} flex items-center justify-center text-white font-bold text-sm`}>
                  {review.initials}
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-800">{review.name}</p>
                  <p className="text-xs text-gray-400">{review.time}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* More Reviews */}
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {reviews.slice(6).map((review, index) => (
            <div
              key={index}
              className="review-card bg-gray-50 rounded-xl p-4 border border-gray-100"
            >
              <div className="flex items-center gap-0.5 mb-2">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 text-warm-400 fill-warm-400" />
                ))}
              </div>
              <p className="text-gray-600 text-xs leading-relaxed mb-3">
                "{review.text}"
              </p>
              <div className="flex items-center gap-2">
                <div className={`w-7 h-7 rounded-full bg-gradient-to-br ${review.color} flex items-center justify-center text-white font-bold text-[10px]`}>
                  {review.initials}
                </div>
                <p className="text-xs font-medium text-gray-700">{review.name}</p>
              </div>
            </div>
          ))}
        </div>

        {/* View all CTA */}
        <div className="mt-12 text-center">
          <a
            href="https://www.google.com/maps/place/Strefa+Relaksu+-+Hanna+Bemke/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 font-semibold text-sm transition-colors"
          >
            Zobacz wszystkie opinie na Google
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
