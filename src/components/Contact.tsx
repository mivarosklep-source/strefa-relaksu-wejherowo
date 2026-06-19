import { MapPin, Phone, Mail, Clock, ExternalLink, Navigation } from 'lucide-react';
import contactData from '../../content/contact.json';

function isOpenNow(): { isOpen: boolean; currentDay: number } {
  const now = new Date();
  const day = now.getDay();
  const hour = now.getHours();
  const minute = now.getMinutes();
  const currentMinutes = hour * 60 + minute;
  const openMinutes = 9 * 60;
  const closeMinutes = 20 * 60;
  const isOpen = day >= 1 && day <= 5 && currentMinutes >= openMinutes && currentMinutes < closeMinutes;
  return { isOpen, currentDay: day === 0 ? 6 : day - 1 };
}

export default function Contact() {
  const { isOpen, currentDay } = isOpenNow();

  return (
    <section id="kontakt" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary-50 text-primary-700 rounded-full text-sm font-medium mb-6">
            <MapPin className="w-4 h-4" />
            Kontakt i lokalizacja
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Odwiedź nas w <span className="text-gradient">Wejherowie</span>
          </h2>
          <p className="text-lg text-gray-500 leading-relaxed">
            Znajdziesz nas przy {contactData.address_street}. Zapraszamy!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          <div className="space-y-6">
            {/* Address Card */}
            <div className="bg-gradient-to-br from-primary-50 to-accent-50 rounded-2xl p-6 border border-primary-100">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-primary-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Adres</h3>
                  <p className="text-gray-600">{contactData.address_street}</p>
                  <p className="text-gray-600">{contactData.address_city}</p>
                  <a
                    href={contactData.google_maps_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 mt-2 text-sm font-medium text-primary-600 hover:text-primary-700 transition-colors"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    Wyznacz trasę
                  </a>
                </div>
              </div>
            </div>

            {/* Phone & Email */}
            <div className="grid sm:grid-cols-2 gap-4">
              <a
                href={`tel:${contactData.phone}`}
                className="bg-white rounded-2xl p-5 border border-gray-100 hover:border-primary-200 hover:shadow-md transition-all duration-300 group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center group-hover:bg-green-100 transition-colors">
                    <Phone className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 font-medium">Telefon</p>
                    <p className="font-semibold text-gray-900">{contactData.phone_display}</p>
                  </div>
                </div>
              </a>
              <a
                href="mailto:strefarelaksupoczta@gmail.com"
                className="bg-white rounded-2xl p-5 border border-gray-100 hover:border-primary-200 hover:shadow-md transition-all duration-300 group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center group-hover:bg-blue-100 transition-colors">
                    <Mail className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 font-medium">E-mail</p>
                    <p className="font-semibold text-gray-900 text-sm">strefarelaksupoczta@gmail.com</p>
                  </div>
                </div>
              </a>
            </div>

            {/* Hours */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-warm-50 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-warm-500" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Godziny otwarcia</h3>
                  <div className={`flex items-center gap-1.5 text-sm ${isOpen ? 'text-green-600' : 'text-red-500'}`}>
                    <span className={`w-2 h-2 rounded-full ${isOpen ? 'bg-green-500' : 'bg-red-400'}`} />
                    {isOpen ? 'Teraz otwarte' : 'Teraz zamknięte'}
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                {contactData.hours.map((item, index) => (
                  <div
                    key={index}
                    className={`flex items-center justify-between py-2 px-3 rounded-lg text-sm ${
                      index === currentDay ? 'bg-primary-50 font-medium' : ''
                    }`}
                  >
                    <span className={index === currentDay ? 'text-primary-700' : 'text-gray-600'}>
                      {item.day}
                    </span>
                    <span className={`${item.open ? (index === currentDay ? 'text-primary-700' : 'text-gray-800') : 'text-gray-400'}`}>
                      {item.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap gap-3">
              <a
                href={contactData.facebook_link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-3 bg-blue-50 text-blue-700 rounded-xl hover:bg-blue-100 transition-colors text-sm font-medium"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
                Facebook
              </a>
              <a
                href={contactData.booksy_link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-3 bg-primary-50 text-primary-700 rounded-xl hover:bg-primary-100 transition-colors text-sm font-medium"
              >
                <ExternalLink className="w-4 h-4" />
                Booksy
              </a>
            </div>
          </div>

          {/* Map */}
          <div className="space-y-4">
            <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-100 h-[400px] lg:h-full min-h-[400px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2318.891!2d18.26638!3d54.6045900078271!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x46fd0b83f48b89f1%3A0x0!2sFranciszka+Stefczyka+5a%2C+84-200+Wejherowo!5e0!3m2!1spl!2spl!4v1700000000000!5m2!1spl!2spl"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '400px' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Lokalizacja Strefa Relaksu"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
