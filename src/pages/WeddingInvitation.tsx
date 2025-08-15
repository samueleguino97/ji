import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  MapPin,
  Clock,
  Heart,
  ChevronDown,
  Mail,
  Phone,
  Gift,
  Users,
  Church,
  Sparkles,
  Music,
  Utensils,
  PartyPopper,
} from "lucide-react";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import SimpleRSVP from "../components/SimpleRSVP";
import CarouselGallery from "../components/CarouselGallery";
import LoadingSpinner from "../components/LoadingSpinner";
import CountdownTimer from "../components/CountdownTimer";
import MinimalTheme from "../components/themes/MinimalTheme";
import RusticTheme from "../components/themes/RusticTheme";
import LuxeTheme from "../components/themes/LuxeTheme";
import SageModernTheme from "../components/themes/SageModernTheme";

interface WeddingInvitationProps {
  onNavigateToGifts?: () => void;
}

const WeddingInvitation: React.FC<WeddingInvitationProps> = ({ onNavigateToGifts }) => {
  const [showDetails, setShowDetails] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrollY, setScrollY] = useState(0);
  const [inviteeId, setInviteeId] = useState<string | null>(null);
  const [weddingConfig, setWeddingConfig] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState<
    "classic" | "minimal" | "rustic" | "luxe" | "sage"
  >("classic");

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    // Fetch wedding configuration from backend
    fetch("/api/wedding-config")
      .then((res) => res.json())
      .then((data) => {
        setWeddingConfig(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching wedding config:", error);
        setLoading(false);
      });

    // Check for invitee and theme parameters in URL
    const urlParams = new URLSearchParams(window.location.search);
    const inviteeParam = urlParams.get("invitee");
    const themeParam = urlParams.get("theme");
    if (inviteeParam) {
      setInviteeId(inviteeParam);
    }
    if (
      themeParam &&
      ["classic", "minimal", "rustic", "luxe", "sage"].includes(themeParam)
    ) {
      setTheme(
        themeParam as "classic" | "minimal" | "rustic" | "luxe" | "sage",
      );
    }
  }, []);

  const navItems = [
    { id: "home", label: "Inicio" },
    { id: "quote", label: "Celebración" },
    { id: "event", label: "Evento" },
    { id: "gallery", label: "Galería" },
    { id: "rsvp", label: "Confirmar" },
  ];

  if (loading || !weddingConfig) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-rose-50 to-white">
        <LoadingSpinner size="large" text="Cargando invitación..." />
      </div>
    );
  }

  return (
    <SageModernTheme
      weddingConfig={weddingConfig}
      inviteeId={inviteeId || undefined}
      onRSVP={() => {
        const element = document.getElementById("rsvp");
        if (element) element.scrollIntoView({ behavior: "smooth" });
      }}
      onNavigateToGifts={onNavigateToGifts}
    />
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-rose-50 to-white">
      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 w-full bg-white/90 backdrop-blur-md z-50 shadow-sm"
      >
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-2xl font-serif text-gold-600"
              style={{ fontFamily: weddingConfig.theme.fontPrimary }}
            >
              S & M
            </motion.div>
            <div className="hidden md:flex space-x-8">
              {navItems.map((item) => (
                <motion.a
                  key={item.id}
                  href={`#${item.id}`}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="text-gray-700 hover:text-gold-600 capitalize transition-colors"
                  style={{ fontFamily: weddingConfig.theme.fontSecondary }}
                  onClick={() => setActiveSection(item.id)}
                >
                  {item.label}
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section
        id="home"
        className="relative h-screen flex items-center justify-center overflow-hidden"
      >
        <motion.div
          initial={{ scale: 1.2, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.4 }}
          transition={{ duration: 2 }}
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${weddingConfig.couple.couplePhoto})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "brightness(0.7)",
          }}
        />

        <div className="relative z-10 text-center text-white px-4">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <h1
              className="text-6xl md:text-8xl font-serif mb-4"
              style={{ fontFamily: weddingConfig.theme.fontPrimary }}
            >
              {weddingConfig.couple.bride.name.split(" ")[0]}
            </h1>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 1, type: "spring" }}
              className="text-4xl md:text-6xl my-6"
            >
              <Heart className="inline-block w-12 h-12 text-rose-300 animate-pulse" />
            </motion.div>
            <h1
              className="text-6xl md:text-8xl font-serif mb-8"
              style={{ fontFamily: weddingConfig.theme.fontPrimary }}
            >
              {weddingConfig.couple.groom.name.split(" ")[0]}
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="mt-8"
          >
            <p
              className="text-2xl md:text-3xl mb-4"
              style={{ fontFamily: weddingConfig.theme.fontSecondary }}
            >
              Se Casan
            </p>
            <p className="text-xl md:text-2xl">
              {format(
                new Date(weddingConfig.event.date),
                "d 'de' MMMM 'de' yyyy",
                { locale: es },
              )}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
            className="mt-12"
          >
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowDetails(true)}
              className="bg-white/20 backdrop-blur-md text-white px-8 py-3 rounded-full border-2 border-white hover:bg-white hover:text-gray-800 transition-all"
            >
              Ver Invitación
            </motion.button>
          </motion.div>
        </div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <ChevronDown className="w-8 h-8 text-white/80" />
        </motion.div>
      </section>

      {/* Wedding Quote Section */}
      <section
        id="quote"
        className="py-20 px-4 bg-gradient-to-b from-white to-rose-50"
      >
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            {/* Beautiful Wedding Quote */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="mb-12"
            >
              <div className="relative">
                <Heart className="w-12 h-12 text-rose-300 mx-auto mb-6 animate-pulse" />
                <blockquote
                  className="text-2xl md:text-3xl font-serif text-gray-700 italic mb-4"
                  style={{ fontFamily: weddingConfig.theme.fontPrimary }}
                >
                  "
                  {weddingConfig.weddingQuote?.text ||
                    "El amor no consiste en mirarse el uno al otro, sino en mirar juntos en la misma dirección"}
                  "
                </blockquote>
                <p className="text-lg text-gray-600">
                  -{" "}
                  {weddingConfig.weddingQuote?.author ||
                    "Antoine de Saint-Exupéry"}
                </p>
              </div>
            </motion.div>

            <div className="w-24 h-1 bg-gold-500 mx-auto my-12"></div>

            {/* Full Names and Parents */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="space-y-12"
            >
              {/* Bride */}
              <div className="text-center">
                <h3
                  className="text-4xl font-serif text-gray-800 mb-3"
                  style={{ fontFamily: weddingConfig.theme.fontPrimary }}
                >
                  {weddingConfig.couple.bride.name}
                </h3>
                <p className="text-lg text-gray-600">
                  Hija de {weddingConfig.couple.bride.parents}
                </p>
              </div>

              <div className="flex items-center justify-center space-x-4">
                <div className="h-px w-20 bg-gold-300"></div>
                <Heart className="w-8 h-8 text-gold-500" />
                <div className="h-px w-20 bg-gold-300"></div>
              </div>

              {/* Groom */}
              <div className="text-center">
                <h3
                  className="text-4xl font-serif text-gray-800 mb-3"
                  style={{ fontFamily: weddingConfig.theme.fontPrimary }}
                >
                  {weddingConfig.couple.groom.name}
                </h3>
                <p className="text-lg text-gray-600">
                  Hijo de {weddingConfig.couple.groom.parents}
                </p>
              </div>
            </motion.div>

            {/* Countdown Timer */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="mt-16 p-8 bg-white/50 backdrop-blur-sm rounded-2xl shadow-xl"
            >
              <h3
                className="text-2xl font-serif text-gray-800 mb-6"
                style={{ fontFamily: weddingConfig.theme.fontPrimary }}
              >
                Faltan
              </h3>
              <CountdownTimer targetDate={weddingConfig.event.date} />
              <p className="text-lg text-gray-600 mt-6">para el gran día</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Event Details Section */}
      <section id="event" className="py-20 bg-gray-50 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2
              className="text-5xl font-serif mb-4"
              style={{ fontFamily: weddingConfig.theme.fontPrimary }}
            >
              Detalles de la Boda
            </h2>
            <div className="w-24 h-1 bg-gold-500 mx-auto"></div>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Ceremony Card */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="bg-white p-8 rounded-lg shadow-xl"
            >
              <div className="text-center mb-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gold-100 rounded-full mb-4">
                  <Heart className="w-8 h-8 text-gold-600" />
                </div>
                <h3 className="text-3xl font-serif text-gray-800">Ceremonia</h3>
              </div>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Clock className="w-5 h-5 text-gold-600 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-800">Hora</p>
                    <p className="text-gray-600">
                      {weddingConfig.event.ceremony.time}
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-gold-600 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-800">Lugar</p>
                    <p className="text-gray-600">
                      {weddingConfig.event.ceremony.venue}
                    </p>
                    <p className="text-sm text-gray-500">
                      {weddingConfig.event.ceremony.address}
                    </p>
                    <motion.a
                      whileHover={{ scale: 1.05 }}
                      href={weddingConfig.event.ceremony.mapLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block mt-2 text-gold-600 hover:text-gold-700 text-sm font-semibold"
                    >
                      Ver Direcciones →
                    </motion.a>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Reception Card */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              transition={{ delay: 0.2 }}
              className="bg-white p-8 rounded-lg shadow-xl"
            >
              <div className="text-center mb-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gold-100 rounded-full mb-4">
                  <Users className="w-8 h-8 text-gold-600" />
                </div>
                <h3 className="text-3xl font-serif text-gray-800">Recepción</h3>
              </div>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Clock className="w-5 h-5 text-gold-600 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-800">Hora</p>
                    <p className="text-gray-600">
                      {weddingConfig.event.reception.time}
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-gold-600 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-800">Lugar</p>
                    <p className="text-gray-600">
                      {weddingConfig.event.reception.venue}
                    </p>
                    <p className="text-sm text-gray-500">
                      {weddingConfig.event.reception.address}
                    </p>
                    <motion.a
                      whileHover={{ scale: 1.05 }}
                      href={weddingConfig.event.reception.mapLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block mt-2 text-gold-600 hover:text-gold-700 text-sm font-semibold"
                    >
                      Ver Direcciones →
                    </motion.a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Schedule Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 bg-white rounded-lg shadow-xl p-8"
          >
            <h3 className="text-3xl font-serif text-center text-gray-800 mb-8">
              Programa del Evento
            </h3>
            <div className="space-y-4">
              {weddingConfig.details.schedule.map((item, index) => {
                // Determine icon based on event
                const getIcon = () => {
                  const eventLower = item.event.toLowerCase();
                  if (
                    eventLower.includes("llegada") ||
                    eventLower.includes("invitados")
                  ) {
                    return <Users className="w-6 h-6 text-gold-600" />;
                  } else if (eventLower.includes("ceremonia")) {
                    return <Church className="w-6 h-6 text-gold-600" />;
                  } else if (
                    eventLower.includes("cóctel") ||
                    eventLower.includes("cocktail")
                  ) {
                    return <Sparkles className="w-6 h-6 text-gold-600" />;
                  } else if (
                    eventLower.includes("recepción") ||
                    eventLower.includes("cena")
                  ) {
                    return <Utensils className="w-6 h-6 text-gold-600" />;
                  } else if (
                    eventLower.includes("baile") ||
                    eventLower.includes("música")
                  ) {
                    return <Music className="w-6 h-6 text-gold-600" />;
                  } else if (
                    eventLower.includes("despedida") ||
                    eventLower.includes("final")
                  ) {
                    return <PartyPopper className="w-6 h-6 text-gold-600" />;
                  }
                  return <Heart className="w-6 h-6 text-gold-600" />;
                };

                return (
                  <motion.div
                    key={index}
                    initial={{ x: -50, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center space-x-4 p-4 hover:bg-gray-50 rounded-lg transition-colors"
                  >
                    <div className="w-24 text-right font-semibold text-gold-600">
                      {item.time}
                    </div>
                    <div className="w-px h-12 bg-gold-300"></div>
                    <div className="flex items-center justify-center w-12 h-12 bg-gold-50 rounded-full">
                      {getIcon()}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-800">
                        {item.event}
                      </p>
                      <p className="text-sm text-gray-600">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Gallery Section */}
      <section
        id="gallery"
        className="py-20 bg-gradient-to-b from-white to-rose-50"
      >
        <div className="max-w-7xl mx-auto px-4">
          <CarouselGallery
            photos={weddingConfig.gallery.map((src, index) => ({
              src,
              alt: `Momento especial ${index + 1}`,
              caption:
                index === 0
                  ? "Nuestra primera cita - Donde todo comenzó"
                  : index === 1
                    ? "El día de la propuesta - El sí más importante"
                    : index === 2
                      ? "Celebrando con amigos y familia"
                      : index === 3
                        ? "Preparativos y emoción"
                        : index === 4
                          ? "Nuestro lugar favorito"
                          : index === 5
                            ? "Risas y alegría compartida"
                            : index === 6
                              ? "Momentos úntimos"
                              : index === 7
                                ? "Aventuras juntos"
                                : index === 8
                                  ? "Sueños compartidos"
                                  : index === 9
                                    ? "Amor verdadero"
                                    : index === 10
                                      ? "Camino al altar"
                                      : index === 11
                                        ? "Por siempre juntos"
                                        : undefined,
            }))}
            title="Nuestra Historia de Amor"
            subtitle="Un viaje de momentos inolvidables que nos trajeron hasta aquí"
            autoPlay={true}
            autoPlayInterval={4000}
          />
        </div>
      </section>

      {/* RSVP Section */}
      <section
        id="rsvp"
        className="py-20 bg-gradient-to-b from-rose-50 to-white px-4"
      >
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2
              className="text-5xl font-serif mb-4"
              style={{ fontFamily: weddingConfig.theme.fontPrimary }}
            >
              Confirmación de Asistencia
            </h2>
            <div className="w-24 h-1 bg-gold-500 mx-auto mb-6"></div>
            <p className="text-gray-600">
              Por favor confirma antes del{" "}
              {format(
                new Date(weddingConfig.rsvp.deadline),
                "d 'de' MMMM 'de' yyyy",
                { locale: es },
              )}
            </p>
          </motion.div>

          {/* Simplified RSVP Form */}
          <SimpleRSVP inviteeId={inviteeId || undefined} />

          {/* Additional Details */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-12 grid md:grid-cols-2 gap-8"
          >
            {/* Dress Code */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-serif text-gray-800 mb-3">
                Código de Vestimenta
              </h3>
              <p className="text-gray-600">{weddingConfig.details.dressCode}</p>
            </div>

            {/* Registry */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-serif text-gray-800 mb-3">
                Mesa de Regalos
              </h3>
              <div className="space-y-2">
                {weddingConfig.details.registry.map((registry, index) => (
                  <motion.a
                    key={index}
                    whileHover={{ scale: 1.05 }}
                    href={registry.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 text-gold-600 hover:text-gold-700"
                  >
                    <Gift className="w-4 h-4" />
                    <span>{registry.name}</span>
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <p
            className="text-2xl font-serif mb-2"
            style={{ fontFamily: weddingConfig.theme.fontPrimary }}
          >
            {weddingConfig.couple.bride.name.split(" ")[0]} &{" "}
            {weddingConfig.couple.groom.name.split(" ")[0]}
          </p>
          <p className="text-gray-400">
            {format(
              new Date(weddingConfig.event.date),
              "d 'de' MMMM 'de' yyyy",
              { locale: es },
            )}
          </p>
        </div>
      </footer>
    </div>
  );
};

export default WeddingInvitation;

