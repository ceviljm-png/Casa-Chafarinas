import { useMemo, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Star,
  Wifi,
  Droplets,
  Sun,
  Car,
  UtensilsCrossed,
  Waves,
  Trees,
  CalendarDays,
  X
} from "lucide-react";

const SMOOBU_CALENDAR_HTML = `
<div id="smoobuApartment1467304es" class="calendarWidget">
  <div
    class="calendarContent"
    data-load-calendar-url="https://login.smoobu.com/es/cockpit/widget/single-calendar/1467304"
    data-verification="678d8f87e4b48a7ec889bea6b3c041fcbc32459960d11b6747f6060ec4c3ae87"
    data-baseUrl="https://login.smoobu.com"
    data-disable-css="false"
  ></div>
  <script type="text/javascript" src="https://login.smoobu.com/js/Apartment/CalendarWidget.js"></script>
</div>
`;

const SMOOBU_BOOKING_HTML = `
<div id="apartmentIframeAll">
  <script type="text/javascript" src="https://login.smoobu.com/js/Settings/BookingToolIframe.js"></script>
  <script>
    BookingToolIframe.initialize({
      "url": "https://login.smoobu.com/es/booking-tool/iframe/502540",
      "baseUrl": "https://login.smoobu.com",
      "target": "#apartmentIframeAll"
    })
  </script>
</div>
`;

export default function App() {
  const [showAll, setShowAll] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [autoBubbleVisible, setAutoBubbleVisible] = useState(false);

  useEffect(() => {
    const timerShow = setTimeout(() => setAutoBubbleVisible(true), 3000);
    const timerHide = setTimeout(() => setAutoBubbleVisible(false), 9000);
    return () => {
      clearTimeout(timerShow);
      clearTimeout(timerHide);
    };
  }, []);

  const images = useMemo(
    () => [
      "compressed_CASA%20CHAFARINAS%200002.jpg",
      "compressed_CASA%20CHAFARINAS%200003.jpg",
      "compressed_CASA%20CHAFARINAS%200004.jpg",
      "compressed_CASA%20CHAFARINAS%200014.jpg",
      "compressed_CASA%20CHAFARINAS%200025.jpg",
      "compressed_CASA%20CHAFARINAS%200080.jpg",
      "compressed_CASA%20CHAFARINAS%200085.jpg",
      "compressed_CASA%20CHAFARINAS%200073.jpg",
      "compressed_CASA%20CHAFARINAS%200089.jpg",
      "compressed_CASA%20CHAFARINAS%200121.jpg",
      "compressed_CASA%20CHAFARINAS%200131.jpg",
      "compressed_CASA%20CHAFARINAS%200137.jpg",
    ],
    []
  );

  const amenities = [
    { icon: Wifi, label: "Wi‑Fi alta velocidad" },
    { icon: Sun, label: "Terraza y mucha luz" },
    { icon: Droplets, label: "Aire acondicionado" },
    { icon: Car, label: "Fácil aparcamiento" },
    { icon: UtensilsCrossed, label: "Cocina equipada" },
    { icon: Waves, label: "Cerca de la playa" },
    { icon: Trees, label: "Zona tranquila" },
    { icon: CalendarDays, label: "Self check‑in" },
  ];

  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <button
        onClick={() => setBookingOpen(true)}
        className="fixed bottom-5 right-5 z-50 bg-amber-500 text-white font-medium px-5 py-3 rounded-full shadow-lg hover:bg-amber-600 transition-all"
        aria-label="Reservar ahora"
      >
        Reservar ahora
      </button>

      <div className="md:hidden group fixed bottom-5 left-5 z-50">
        <a
          href="https://wa.me/34667575049?text=Hola%20Casa%20Chafarinas%2C%20me%20gustar%C3%ADa%20consultar%20disponibilidad%20para%20fechas%20entre%20____%20y%20____%20para%20____%20personas."
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-[#25D366] text-white font-medium px-4 py-3 rounded-full shadow-lg hover:bg-green-700 transition-all relative"
          aria-label="Chat por WhatsApp"
        >
          <svg width="22" height="22" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
            <path d="M19.11 17.37c-.27-.14-1.6-.79-1.85-.88-.25-.09-.43-.14-.61.14-.18.27-.7.88-.86 1.06-.16.18-.32.2-.59.07-.27-.14-1.14-.42-2.17-1.34-.8-.71-1.34-1.58-1.5-1.85-.16-.27-.02-.42.12-.56.12-.12.27-.32.41-.47.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.47-.07-.14-.61-1.47-.84-2.02-.22-.54-.45-.47-.61-.47-.16 0-.34-.02-.52-.02s-.47.07-.72.34c-.25.27-.95.93-.95 2.27s.98 2.63 1.12 2.81c.14.18 1.93 2.95 4.67 4.02.65.28 1.16.45 1.56.58.65.21 1.25.18 1.72.11.52-.08 1.6-.65 1.83-1.28.23-.63.23-1.17.16-1.28-.07-.11-.25-.18-.52-.32z" />
            <path d="M16 3C9.37 3 4 8.37 4 15c0 2.12.56 4.09 1.54 5.8L4 29l8.36-2.2C13.96 27.59 14.97 27.7 16 27.7 22.63 27.7 28 22.33 28 15.7S22.63 3 16 3zm0 22.4c-.9 0-1.78-.12-2.62-.36l-.19-.06-4.94 1.3 1.32-4.81-.06-.2C8.18 19.46 7.7 17.26 7.7 15.7 7.7 10.39 11.7 6.4 17 6.4S26.3 10.39 26.3 15.7 22 25.4 16 25.4z" />
          </svg>
        </a>
        <div>
          <span> </span>
        </div>
      </div>

      <header className="sticky top-0 z-40 backdrop-blur bg-white/80 border-b">
        <nav className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <a href="#home" className="font-semibold tracking-tight text-xl">Casa Chafarinas</a>
          <div className="hidden md:flex items-center gap-6 text-sm">
            <a href="#galeria" className="hover:opacity-70">Galería</a>
            <a href="#servicios" className="hover:opacity-70">Servicios</a>
            <a href="#reserva" className="hover:opacity-70">Reservas</a>
            <a href="#ubicacion" className="hover:opacity-70">Ubicación</a>
            <a href="#contacto" className="hover:opacity-70">Contacto</a>
          </div>
          <button onClick={() => setBookingOpen(true)} className="inline-flex items-center rounded-2xl px-4 py-2 bg-neutral-900 text-white hover:bg-neutral-800">
            Ver disponibilidad
          </button>
        </nav>
      </header>

      <section id="home" className="relative overflow-hidden">
        <div className="mx-auto max-w-6xl px-4 py-16 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-semibold leading-tight">
              Bienvenido a <span className="underline decoration-amber-400 decoration-4 underline-offset-4">Casa Chafarinas</span>
            </h1>
            <p className="mt-4 text-neutral-600 max-w-prose">
              Tu alojamiento vacacional ideal junto al mar. Disfruta de la tranquilidad, el confort y la cercanía de las playas de Almería.
            </p>
            <div className="mt-6 flex items-center gap-1 text-amber-500">
              {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={18} fill="#f59e0b" />)}
              <span className="ml-2 text-neutral-600">Huéspedes encantados ⭐⭐⭐⭐⭐</span>
            </div>
          </div>
          <div>
            <div className="grid grid-cols-3 gap-3">
              {images.slice(0, 6).map((src, i) => (
                <img key={i} src={src} alt={`foto-${i}`} className="h-28 md:h-36 w-full object-cover rounded-2xl shadow" />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="servicios" className="bg-neutral-50 border-y">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h2 className="text-2xl md:text-3xl font-semibold">Servicios destacados</h2>
          <div className="mt-6 grid sm:grid-cols-2 md:grid-cols-4 gap-5">
            {amenities.map((a, idx) => (
              <div key={idx} className="rounded-2xl border bg-white p-5 flex items-center gap-3">
                <a.icon />
                <span>{a.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="reserva" className="bg-neutral-50 border-y">
        <div className="mx-auto max-w-6xl px-4 py-14 space-y-10">
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold">Calendario de disponibilidad</h2>
            <p className="mt-2 text-neutral-600 max-w-prose">
              Consulta el calendario ocupacional y planifica tu estancia fácilmente.
            </p>
            <div className="mt-6 rounded-2xl border bg-white p-4">
              <div className="smoobu-widget-proxy" dangerouslySetInnerHTML={{ __html: SMOOBU_CALENDAR_HTML }} />
            </div>
          </div>

          <div>
            <h2 className="text-2xl md:text-3xl font-semibold">Reserva tu estancia</h2>
            <p className="mt-2 text-neutral-600 max-w-prose">
              Realiza tu reserva directamente desde nuestro motor oficial de Smoobu de forma segura y rápida.
            </p>
            <div className="mt-6 rounded-2xl border bg-white p-4">
              <div className="smoobu-booking-proxy" dangerouslySetInnerHTML={{ __html: SMOOBU_BOOKING_HTML }} />
            </div>
          </div>
        </div>
      </section>

      <section id="contacto" className="bg-neutral-900 text-white">
        <div className="mx-auto max-w-6xl px-4 py-14 grid md:grid-cols-2 gap-10">
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold">Contacto</h2>
            <p className="mt-2 text-neutral-300 max-w-prose">
              ¿Dudas, fechas especiales o estancias largas? Escríbenos y te responderemos pronto.
            </p>
            <div className="mt-6 space-y-2 text-neutral-200">
              <p className="flex items-center gap-2"><Phone size={18}/> +34 667 575 049</p>
              <p className="flex items-center gap-2"><Mail size={18}/> cevil.jm@gmail.com</p>
              <p className="flex items-center gap-2"><MapPin size={18}/> Costa de Almería</p>
            </div>
          </div>
        </div>
        <footer className="text-center text-xs text-neutral-400 pb-8">© {new Date().getFullYear()} Casa Chafarinas · Todos los derechos reservados</footer>
      </section>

      {bookingOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center">
          <div className="absolute inset-0 bg-black/50" onClick={() => setBookingOpen(false)} />
          <div className="relative bg-white w-[95vw] md:w-[880px] max-h-[90vh] rounded-2xl shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b">
              <h3 className="font-semibold">Reserva tu estancia – Casa Chafarinas</h3>
              <button onClick={() => setBookingOpen(false)} className="p-2 rounded-lg hover:bg-neutral-100">
                <X size={18} />
              </button>
            </div>
            <div className="p-0">
              <div className="smoobu-booking-proxy" dangerouslySetInnerHTML={{ __html: SMOOBU_BOOKING_HTML }} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
