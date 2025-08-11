import React, {
  useState,
  useEffect,
  useRef,
  useMemo,
  useCallback,
} from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useInView,
} from "framer-motion";
import {
  MapPin,
  Clock,
  Calendar,
  Heart,
  ChevronDown,
  Gift,
  Camera,
  Music,
  Users,
  Sparkles,
  Star,
  ChevronLeft,
  ChevronRight,
  Church,
  Utensils,
  PartyPopper,
  Flower,
} from "lucide-react";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import SimpleRSVP from "../SimpleRSVP";

interface SageModernThemeProps {
  weddingConfig: any;
  inviteeId?: string;
  onRSVP?: () => void;
}

const SageModernTheme: React.FC<SageModernThemeProps> = React.memo(
  ({ weddingConfig, inviteeId }) => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [currentSlide2, setCurrentSlide2] = useState(0);
    const [touchStart, setTouchStart] = useState(0);
    const [touchEnd, setTouchEnd] = useState(0);
    const heroRef = useRef(null);
    const { scrollY } = useScroll();

    // Parallax transforms
    const heroY = useTransform(scrollY, [0, 500], [0, 150]);
    const heroOpacity = useTransform(scrollY, [0, 400], [1, 0.3]);
    const heroScale = useTransform(scrollY, [0, 500], [1, 1.1]);

    // Memoize date calculations
    const memoizedDates = useMemo(() => {
      const eventDate = new Date(weddingConfig.event.date);
      return {
        formattedDate: format(eventDate, "d 'de' MMMM 'de' yyyy", {
          locale: es,
        }),
        day: format(eventDate, "dd", { locale: es }),
        month: format(eventDate, "MMM", { locale: es }),
        year: format(eventDate, "yyyy", { locale: es }),
      };
    }, [weddingConfig.event.date]);

    // Memoize countdown calculation
    const countdown = useMemo(() => {
      const days = Math.floor(
        (new Date(weddingConfig.event.date).getTime() - new Date().getTime()) /
          (1000 * 60 * 60 * 24),
      );
      const weeks = Math.floor(days / 7);
      const remainingDays = days % 7;
      return { weeks, remainingDays };
    }, [weddingConfig.event.date]);

    // Memoize particles array
    const particles = useMemo(() => [...Array(8)], []); // Reduced from 15 to 8

    // Auto-rotate carousel - optimized with single useEffect
    useEffect(() => {
      const interval1 = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % weddingConfig.gallery.length);
      }, 5000);

      const interval2 = setInterval(() => {
        setCurrentSlide2((prev) => (prev + 1) % weddingConfig.gallery.length);
      }, 5500);

      return () => {
        clearInterval(interval1);
        clearInterval(interval2);
      };
    }, [weddingConfig.gallery.length]);

    // Touch handlers for mobile swipe
    const handleTouchStart = (e: React.TouchEvent) => {
      setTouchStart(e.targetTouches[0].clientX);
    };

    const handleTouchMove = (e: React.TouchEvent) => {
      setTouchEnd(e.targetTouches[0].clientX);
    };

    const handleTouchEnd = (
      setSlide: React.Dispatch<React.SetStateAction<number>>,
      totalSlides: number,
    ) => {
      if (!touchStart || !touchEnd) return;

      const distance = touchStart - touchEnd;
      const isLeftSwipe = distance > 50;
      const isRightSwipe = distance < -50;

      if (isLeftSwipe) {
        setSlide((prev) => (prev + 1) % totalSlides);
      }
      if (isRightSwipe) {
        setSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
      }
    };

    const fadeInUp = {
      initial: { opacity: 0, y: 60 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true },
      transition: { duration: 0.8 },
    };

    return (
      <div
        className="min-h-screen bg-white overflow-x-hidden"
        style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
      >
        {/* Animated Background Gradient */}
        <div className="fixed inset-0 opacity-30 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-sage-50 to-amber-50 animate-gradient-shift" />
        </div>

        {/* Floating Particles */}
        <div className="fixed inset-0 pointer-events-none">
          {particles.map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-sage-400 rounded-full opacity-40"
              animate={{
                y: [-20, -window.innerHeight - 20],
                x: [0, Math.sin(i) * 50],
                opacity: [0, 0.4, 0],
              }}
              transition={{
                duration: 20 + i * 3,
                repeat: Infinity,
                delay: i * 1,
                ease: "linear",
              }}
              style={{
                left: `${Math.random() * 100}%`,
                bottom: -20,
              }}
            />
          ))}
        </div>

        {/* Hero Section with Parallax */}
        <motion.section
          ref={heroRef}
          className="relative h-screen overflow-hidden"
          style={{ y: heroY }}
        >
          <motion.div
            className="absolute inset-0"
            style={{ scale: heroScale, opacity: heroOpacity }}
          >
            <img
              src={weddingConfig.couple.couplePhoto}
              alt="Couple"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/20 to-black/60" />
          </motion.div>

          {/* Animated Overlay Elements */}
          <div className="absolute inset-0 pointer-events-none">
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.1, 0.3, 0.1],
              }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute top-20 left-20 w-32 h-32 bg-white rounded-full blur-3xl"
            />
            <motion.div
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.1, 0.2, 0.1],
              }}
              transition={{ duration: 5, repeat: Infinity, delay: 1 }}
              className="absolute bottom-20 right-20 w-48 h-48 bg-sage-300 rounded-full blur-3xl"
            />
          </div>

          <div className="relative h-full flex flex-col justify-end p-6 md:p-8 pb-16 md:pb-20 text-white">
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="max-w-4xl mx-auto w-full text-center"
            >
              {/* Decorative Elements */}
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ duration: 1, delay: 0.5, type: "spring" }}
                className="flex justify-center mb-4 md:mb-6"
              >
                <Sparkles className="w-6 h-6 md:w-8 md:h-8 text-white/60" />
              </motion.div>

              {/* Names with Elegant Animation */}
              <div className="relative">
                <motion.h1
                  className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl xl:text-9xl mb-3 md:mb-4 relative"
                  style={{
                    fontFamily: "Snell Roundhand, cursive",
                    textShadow: "0 10px 30px rgba(0,0,0,0.3)",
                  }}
                >
                  <motion.span
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="inline-block"
                  >
                    {weddingConfig.couple.bride.name.split(" ")[0]}
                  </motion.span>
                  <motion.span
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    className="inline-block mx-2 md:mx-4 text-2xl md:text-4xl lg:text-5xl"
                  >
                    &
                  </motion.span>
                  <motion.span
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                    className="inline-block"
                  >
                    {weddingConfig.couple.groom.name.split(" ")[0]}
                  </motion.span>
                </motion.h1>

                {/* Animated Underline */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 1, delay: 1.2 }}
                  className="h-px w-24 md:w-32 lg:w-48 bg-gradient-to-r from-transparent via-white to-transparent mx-auto mb-4 md:mb-6"
                />
              </div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.4 }}
                className="text-lg md:text-xl lg:text-3xl font-light tracking-[0.2em] md:tracking-[0.3em] uppercase"
                style={{ textShadow: "0 5px 15px rgba(0,0,0,0.3)" }}
              >
                Nos Casamos
              </motion.p>

              {/* Date with Animation */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 1.6, type: "spring" }}
                className="mt-6 md:mt-8 inline-block"
              >
                <div className="bg-white/10 backdrop-blur-md rounded-full px-6 md:px-8 py-3 md:py-4 border border-white/20">
                  <p className="text-base md:text-lg lg:text-xl">
                    {memoizedDates.formattedDate}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Static Scroll Indicator */}
          <div className="absolute bottom-6 md:bottom-8 left-1/2 transform -translate-x-1/2">
            <div className="flex flex-col items-center">
              <span className="text-white/60 text-xs uppercase tracking-widest mb-2">
                Scroll
              </span>
              <ChevronDown className="w-5 h-5 md:w-6 md:h-6 text-white/80" />
            </div>
          </div>
        </motion.section>

        {/* Invitation Message with Beautiful Typography */}
        <section className="py-16 md:py-24 px-6 relative">
          <motion.div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%238B9B7E' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          />

          <div className="max-w-3xl mx-auto text-center relative">
            <motion.div {...fadeInUp}>
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, type: "spring" }}
                className="inline-block mb-6 md:mb-8"
              >
                <Heart className="w-10 h-10 md:w-12 md:h-12 text-sage-500" />
              </motion.div>

              <motion.h2
                className="text-4xl md:text-5xl lg:text-7xl mb-6 md:mb-8 bg-gradient-to-r from-sage-600 to-sage-400 bg-clip-text text-transparent"
                style={{ fontFamily: "Snell Roundhand, cursive" }}
              >
                ¡Estás invitado!
              </motion.h2>

              <motion.p
                className="text-gray-600 text-lg md:text-xl lg:text-2xl leading-relaxed font-light px-4"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.2 }}
              >
                Nos encantaría que seas parte de este momento tan especial para
                nosotros.
              </motion.p>

              <motion.p
                className="text-sage-600 text-base md:text-lg lg:text-xl mt-4 font-medium"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.4 }}
              >
                ¡Tu presencia es el mejor regalo!
              </motion.p>
            </motion.div>
          </div>
        </section>

        {/* Parents Section */}
        <section className="py-16 md:py-24 px-6 bg-gradient-to-b from-sage-50/30 to-white">
          <div className="max-w-4xl mx-auto">
            <motion.div {...fadeInUp}>
              <div className="text-center mb-12">
                <motion.h2
                  className="text-3xl md:text-4xl lg:text-5xl font-light uppercase tracking-[0.15em] md:tracking-[0.2em] text-gray-800 mb-4"
                  initial={{ letterSpacing: "0em", opacity: 0 }}
                  whileInView={{ letterSpacing: "0.2em", opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1 }}
                >
                  Con la bendición de nuestros padres
                </motion.h2>
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="h-px w-24 bg-sage-400 mx-auto"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-8 md:gap-12">
                {/* Bride's Parents */}
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="text-center"
                >
                  <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
                    <Heart className="w-8 h-8 text-rose-400 mx-auto mb-4" />
                    <h3 className="text-xl md:text-2xl font-light text-gray-800 mb-4">
                      Padres de la Novia
                    </h3>
                    <p className="text-lg md:text-xl text-gray-700 font-medium">
                      {weddingConfig.couple.bride.parents}
                    </p>
                  </div>
                </motion.div>

                {/* Groom's Parents */}
                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="text-center"
                >
                  <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
                    <Heart className="w-8 h-8 text-blue-400 mx-auto mb-4" />
                    <h3 className="text-xl md:text-2xl font-light text-gray-800 mb-4">
                      Padres del Novio
                    </h3>
                    <p className="text-lg md:text-xl text-gray-700 font-medium">
                      {weddingConfig.couple.groom.parents}
                    </p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Full Width Image Carousel 1 */}
        <section className="relative h-[400px] md:h-[600px] overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, x: 300 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -300 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0"
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={() =>
                handleTouchEnd(setCurrentSlide, weddingConfig.gallery.length)
              }
            >
              <img
                src={weddingConfig.gallery[currentSlide]}
                alt={`Moment ${currentSlide + 1}`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

              {/* Overlay Text */}
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12 text-white">
                <motion.h3
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-3xl md:text-5xl font-light mb-2"
                  style={{ fontFamily: "Snell Roundhand, cursive" }}
                >
                  Nuestra Historia
                </motion.h3>
                <p className="text-sm md:text-lg opacity-90">
                  {currentSlide + 1} / {weddingConfig.gallery.length}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows - Desktop Only */}
          <button
            onClick={() =>
              setCurrentSlide(
                (prev) =>
                  (prev - 1 + weddingConfig.gallery.length) %
                  weddingConfig.gallery.length,
              )
            }
            className="hidden md:block absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-all"
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>
          <button
            onClick={() =>
              setCurrentSlide(
                (prev) => (prev + 1) % weddingConfig.gallery.length,
              )
            }
            className="hidden md:block absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-all"
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </button>

          {/* Dots Indicator */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
            {weddingConfig.gallery.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`transition-all ${
                  index === currentSlide
                    ? "w-8 h-2 bg-white"
                    : "w-2 h-2 bg-white/50 hover:bg-white/70"
                } rounded-full`}
              />
            ))}
          </div>
        </section>

        {/* Stunning Date Section */}
        <section className="py-16 md:py-24 px-6 bg-gradient-to-b from-white to-sage-50/30 relative overflow-hidden">
          {/* Decorative Background Elements */}
          <div className="absolute inset-0 pointer-events-none">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
              className="absolute -top-20 -right-20 w-64 h-64 md:w-96 md:h-96 border border-sage-200/20 rounded-full"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              className="absolute -bottom-20 -left-20 w-56 h-56 md:w-80 md:h-80 border border-sage-200/20 rounded-full"
            />
          </div>

          <div className="max-w-5xl mx-auto relative">
            <motion.div {...fadeInUp} className="text-center">
              <motion.div
                whileHover={{ rotate: 180, scale: 1.1 }}
                transition={{ duration: 0.6 }}
                className="inline-block mb-6 md:mb-8"
              >
                <Calendar className="w-12 h-12 md:w-14 md:h-14 text-sage-500" />
              </motion.div>

              <div className="flex flex-col md:flex-row items-center justify-center md:space-x-4 lg:space-x-12">
                <motion.div
                  initial={{ opacity: 0, x: -100 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, type: "spring" }}
                  className="text-center mb-4 md:mb-0"
                >
                  <p className="text-5xl md:text-6xl lg:text-8xl font-light text-sage-600">
                    {memoizedDates.day}
                  </p>
                  <p className="text-xs md:text-sm uppercase tracking-widest text-sage-500 mt-2">
                    Día
                  </p>
                </motion.div>

                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="hidden md:flex flex-col items-center"
                >
                  <div className="h-20 w-px bg-gradient-to-b from-transparent via-sage-400 to-transparent"></div>
                  <Star className="w-6 h-6 text-sage-400 my-2" />
                  <div className="h-20 w-px bg-gradient-to-t from-transparent via-sage-400 to-transparent"></div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="text-center mb-4 md:mb-0"
                >
                  <p className="text-5xl md:text-6xl lg:text-8xl font-light uppercase text-sage-600">
                    {memoizedDates.month}
                  </p>
                  <p className="text-xs md:text-sm uppercase tracking-widest text-sage-500 mt-2">
                    Mes
                  </p>
                </motion.div>

                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="hidden md:flex flex-col items-center"
                >
                  <div className="h-20 w-px bg-gradient-to-b from-transparent via-sage-400 to-transparent"></div>
                  <Star className="w-6 h-6 text-sage-400 my-2" />
                  <div className="h-20 w-px bg-gradient-to-t from-transparent via-sage-400 to-transparent"></div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 100 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.4, type: "spring" }}
                  className="text-center"
                >
                  <p className="text-5xl md:text-6xl lg:text-8xl font-light text-sage-600">
                    {memoizedDates.year}
                  </p>
                  <p className="text-xs md:text-sm uppercase tracking-widest text-sage-500 mt-2">
                    Año
                  </p>
                </motion.div>
              </div>

              {/* Countdown Timer */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="mt-12 md:mt-16"
              >
                <div className="inline-block bg-gradient-to-r from-sage-100 to-emerald-50 rounded-2xl p-6 md:p-8 shadow-xl">
                  <p className="text-sage-700 text-xs md:text-sm uppercase tracking-widest mb-4">
                    Faltan
                  </p>
                  <div className="flex space-x-6 md:space-x-8">
                    <>
                      <div className="text-center">
                        <p className="text-2xl md:text-3xl font-bold text-sage-600">
                          {countdown.weeks}
                        </p>
                        <p className="text-xs uppercase text-sage-500">
                          Semanas
                        </p>
                      </div>
                      <div className="text-center">
                        <p className="text-2xl md:text-3xl font-bold text-sage-600">
                          {countdown.remainingDays}
                        </p>
                        <p className="text-xs uppercase text-sage-500">Días</p>
                      </div>
                    </>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Beautiful Ceremony Section */}
        <section className="py-16 md:py-24 px-6 relative">
          <div className="max-w-4xl mx-auto">
            <motion.div {...fadeInUp}>
              <div className="text-center mb-8 md:mb-12">
                <motion.h2
                  className="text-3xl md:text-4xl lg:text-5xl font-light uppercase tracking-[0.15em] md:tracking-[0.2em] text-gray-800 mb-4"
                  initial={{ letterSpacing: "0em", opacity: 0 }}
                  whileInView={{ letterSpacing: "0.2em", opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1 }}
                >
                  Ceremonia
                </motion.h2>
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="h-px w-24 bg-sage-400 mx-auto"
                />
              </div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-3xl shadow-2xl overflow-hidden"
              >
                {/* Image Header */}
                <div className="h-40 md:h-48 lg:h-64 relative overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800"
                    alt="Church"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute bottom-4 md:bottom-6 left-4 md:left-6">
                    <p className="text-white text-2xl md:text-3xl font-light">
                      {weddingConfig.event.ceremony.venue}
                    </p>
                  </div>
                </div>

                <div className="p-6 md:p-8 lg:p-12">
                  <div className="flex items-center justify-center space-x-6 md:space-x-8 mb-6 md:mb-8">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="text-center"
                    >
                      <div className="w-16 h-16 md:w-20 md:h-20 bg-sage-100 rounded-full flex items-center justify-center mb-3">
                        <Calendar className="w-6 h-6 md:w-8 md:h-8 text-sage-600" />
                      </div>
                      <p className="text-2xl md:text-3xl font-light text-gray-800">
                        {memoizedDates.day}
                      </p>
                      <p className="text-xs md:text-sm uppercase text-gray-500">
                        {memoizedDates.month}
                      </p>
                    </motion.div>

                    <div className="h-12 md:h-16 w-px bg-gray-200"></div>

                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="text-center"
                    >
                      <div className="w-16 h-16 md:w-20 md:h-20 bg-sage-100 rounded-full flex items-center justify-center mb-3">
                        <Clock className="w-6 h-6 md:w-8 md:h-8 text-sage-600" />
                      </div>
                      <p className="text-2xl md:text-3xl font-light text-gray-800">
                        {weddingConfig.event.ceremony.time.replace(/[AP]M/, "")}
                      </p>
                      <p className="text-xs md:text-sm uppercase text-gray-500">
                        {weddingConfig.event.ceremony.time.includes("PM")
                          ? "PM"
                          : "AM"}
                      </p>
                    </motion.div>
                  </div>

                  <div className="text-center mb-6 md:mb-8">
                    <p className="text-gray-600 mb-2 text-sm md:text-base">
                      {weddingConfig.event.ceremony.address}
                    </p>
                  </div>

                  <motion.a
                    href={weddingConfig.event.ceremony.mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="block w-full md:w-auto md:inline-block px-8 md:px-10 py-3 md:py-4 rounded-full text-white font-medium uppercase tracking-wider text-sm text-center shadow-lg"
                    style={{
                      background:
                        "linear-gradient(135deg, #8B9B7E 0%, #A4B396 100%)",
                    }}
                  >
                    <MapPin className="inline-block w-4 h-4 mr-2" />
                    Ver Ubicación
                  </motion.a>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Full Width Image Carousel 2 */}
        <section className="relative h-[400px] md:h-[600px] overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide2}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.6 }}
              className="absolute inset-0"
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={() =>
                handleTouchEnd(setCurrentSlide2, weddingConfig.gallery.length)
              }
            >
              <img
                src={weddingConfig.gallery[currentSlide2]}
                alt={`Moment ${currentSlide2 + 1}`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/50" />

              {/* Overlay Quote */}
              <div className="absolute inset-0 flex items-center justify-center p-6 md:p-12 text-white">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-center max-w-3xl"
                >
                  <p
                    className="text-2xl md:text-4xl font-light mb-4"
                    style={{ fontFamily: "Snell Roundhand, cursive" }}
                  >
                    "
                    {weddingConfig.weddingQuote?.text ||
                      "El amor verdadero nunca se desvanece"}
                    "
                  </p>
                  <p className="text-base md:text-lg opacity-80">
                    - {weddingConfig.weddingQuote?.author || "Anónimo"}
                  </p>
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Dots Indicator */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
            {weddingConfig.gallery.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide2(index)}
                className={`transition-all ${
                  index === currentSlide2
                    ? "w-8 h-2 bg-white"
                    : "w-2 h-2 bg-white/50 hover:bg-white/70"
                } rounded-full`}
              />
            ))}
          </div>
        </section>

        {/* Stunning Reception Section */}
        <section className="py-16 md:py-24 px-6 bg-gradient-to-b from-white to-sage-50/30">
          <div className="max-w-4xl mx-auto">
            <motion.div {...fadeInUp}>
              <div className="text-center mb-8 md:mb-12">
                <motion.h2
                  className="text-3xl md:text-4xl lg:text-5xl font-light uppercase tracking-[0.15em] md:tracking-[0.2em] text-gray-800 mb-4"
                  initial={{ letterSpacing: "0em", opacity: 0 }}
                  whileInView={{ letterSpacing: "0.2em", opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1 }}
                >
                  Celebración
                </motion.h2>
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="h-px w-24 bg-sage-400 mx-auto"
                />
              </div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-3xl shadow-2xl overflow-hidden"
              >
                {/* Image Header */}
                <div className="h-40 md:h-48 lg:h-64 relative overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800"
                    alt="Reception"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute bottom-4 md:bottom-6 left-4 md:left-6">
                    <p className="text-white text-2xl md:text-3xl font-light">
                      {weddingConfig.event.reception.venue}
                    </p>
                  </div>
                </div>

                <div className="p-6 md:p-8 lg:p-12">
                  <div className="flex items-center justify-center mb-6 md:mb-8">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="text-center"
                    >
                      <div className="w-16 h-16 md:w-20 md:h-20 bg-sage-100 rounded-full flex items-center justify-center mb-3">
                        <Music className="w-6 h-6 md:w-8 md:h-8 text-sage-600" />
                      </div>
                      <p className="text-2xl md:text-3xl font-light text-gray-800">
                        {weddingConfig.event.reception.time.replace(
                          /[AP]M/,
                          "",
                        )}
                      </p>
                      <p className="text-xs md:text-sm uppercase text-gray-500">
                        {weddingConfig.event.reception.time.includes("PM")
                          ? "PM"
                          : "AM"}
                      </p>
                    </motion.div>
                  </div>

                  <div className="text-center mb-6 md:mb-8">
                    <p className="text-gray-600 mb-2 text-sm md:text-base">
                      {weddingConfig.event.reception.address}
                    </p>
                  </div>

                  <motion.a
                    href={weddingConfig.event.reception.mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="block w-full md:w-auto md:inline-block px-8 md:px-10 py-3 md:py-4 rounded-full text-white font-medium uppercase tracking-wider text-sm text-center shadow-lg"
                    style={{
                      background:
                        "linear-gradient(135deg, #8B9B7E 0%, #A4B396 100%)",
                    }}
                  >
                    <MapPin className="inline-block w-4 h-4 mr-2" />
                    Ver Ubicación
                  </motion.a>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Event Itinerary Section */}
        <section className="py-16 md:py-24 px-6 bg-gradient-to-b from-sage-50/20 to-white">
          <div className="max-w-5xl mx-auto">
            <motion.div {...fadeInUp}>
              <div className="text-center mb-12">
                <motion.h2
                  className="text-3xl md:text-4xl lg:text-5xl font-light uppercase tracking-[0.15em] md:tracking-[0.2em] text-gray-800 mb-4"
                  initial={{ letterSpacing: "0em", opacity: 0 }}
                  whileInView={{ letterSpacing: "0.2em", opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1 }}
                >
                  Programa del Día
                </motion.h2>
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="h-px w-24 bg-sage-400 mx-auto"
                />
              </div>

              {/* Timeline with Icons */}
              <div className="relative">
                {/* Vertical Line for Desktop */}
                <div className="hidden md:block absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-sage-200"></div>

                {weddingConfig.details.schedule.map((item, index) => {
                  // Determine icon based on event
                  const getIcon = () => {
                    const eventLower = item.event.toLowerCase();
                    if (
                      eventLower.includes("llegada") ||
                      eventLower.includes("invitados")
                    ) {
                      return <Users className="w-6 h-6 text-white" />;
                    } else if (eventLower.includes("ceremonia")) {
                      return <Church className="w-6 h-6 text-white" />;
                    } else if (
                      eventLower.includes("cóctel") ||
                      eventLower.includes("cocktail")
                    ) {
                      return <Sparkles className="w-6 h-6 text-white" />;
                    } else if (
                      eventLower.includes("recepción") ||
                      eventLower.includes("cena")
                    ) {
                      return <Utensils className="w-6 h-6 text-white" />;
                    } else if (
                      eventLower.includes("baile") ||
                      eventLower.includes("música")
                    ) {
                      return <Music className="w-6 h-6 text-white" />;
                    } else if (
                      eventLower.includes("despedida") ||
                      eventLower.includes("final")
                    ) {
                      return <PartyPopper className="w-6 h-6 text-white" />;
                    }
                    return <Heart className="w-6 h-6 text-white" />;
                  };

                  const isEven = index % 2 === 0;

                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      className={`flex items-center mb-8 md:mb-12 ${isEven ? "md:flex-row" : "md:flex-row-reverse"}`}
                    >
                      {/* Content Card */}
                      <div
                        className={`w-full md:w-5/12 ${isEven ? "md:text-right md:pr-8" : "md:text-left md:pl-8"}`}
                      >
                        <motion.div
                          whileHover={{ scale: 1.02 }}
                          className="bg-white rounded-2xl shadow-lg p-6 md:p-8"
                        >
                          <div
                            className={`flex items-center ${isEven ? "md:flex-row-reverse" : ""} mb-4`}
                          >
                            <div className="bg-gradient-to-r from-sage-500 to-sage-600 rounded-full p-3 mr-4 md:mr-0">
                              {getIcon()}
                            </div>
                            <div
                              className={`flex-1 ${isEven ? "md:mr-4" : "md:ml-4"}`}
                            >
                              <p className="text-xl md:text-2xl font-medium text-sage-600 mb-1">
                                {item.time}
                              </p>
                              <h3 className="text-lg md:text-xl font-semibold text-gray-800">
                                {item.event}
                              </h3>
                            </div>
                          </div>
                          <p className="text-gray-600 text-sm md:text-base">
                            {item.description}
                          </p>
                        </motion.div>
                      </div>

                      {/* Center Dot for Desktop */}
                      <div className="hidden md:flex w-2/12 justify-center">
                        <motion.div
                          initial={{ scale: 0 }}
                          whileInView={{ scale: 1 }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 0.4,
                            delay: index * 0.1 + 0.2,
                          }}
                          className="w-4 h-4 bg-sage-500 rounded-full border-4 border-white shadow-lg z-10"
                        />
                      </div>

                      {/* Empty Space for Desktop */}
                      <div className="hidden md:block w-5/12"></div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Stunning Photo Gallery with Animation */}
        <section className="py-16 md:py-24 px-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-sage-50/50 to-emerald-50/50" />

          <div className="max-w-6xl mx-auto relative">
            <motion.div {...fadeInUp}>
              <div className="text-center mb-8 md:mb-12">
                <motion.h2
                  className="text-3xl md:text-4xl lg:text-5xl font-light uppercase tracking-[0.15em] md:tracking-[0.2em] text-gray-800 mb-4"
                  initial={{ letterSpacing: "0em", opacity: 0 }}
                  whileInView={{ letterSpacing: "0.2em", opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1 }}
                >
                  Momentos Especiales
                </motion.h2>
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="h-px w-24 bg-sage-400 mx-auto"
                />
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
                {weddingConfig.gallery.map((photo, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.05 }}
                    whileHover={{ scale: 1.05, zIndex: 10 }}
                    className={`aspect-square rounded-xl md:rounded-2xl overflow-hidden shadow-lg md:shadow-xl ${
                      index === 3 || index === 7 ? "col-span-2 row-span-2" : ""
                    }`}
                  >
                    <img
                      src={photo}
                      alt={`Moment ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Beautiful Dress Code Section */}
        <section className="py-16 md:py-24 px-6 bg-white">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div {...fadeInUp}>
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, type: "spring" }}
                className="inline-block mb-6 md:mb-8"
              >
                <div className="relative">
                  <svg
                    className="w-16 h-16 md:w-20 md:h-20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 100 100"
                  >
                    <path
                      d="M35 20 L35 50 L25 80 L45 80 L35 50"
                      className="text-sage-400"
                    />
                    <path
                      d="M65 20 L55 50 L50 80 L80 80 L75 50 L65 20"
                      className="text-sage-500"
                    />
                    <circle cx="35" cy="15" r="5" className="text-sage-400" />
                    <path d="M60 15 Q65 10 70 15" className="text-sage-500" />
                  </svg>
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute -inset-4 border-2 border-sage-200 rounded-full opacity-30"
                  />
                </div>
              </motion.div>

              <h2 className="text-3xl md:text-4xl lg:text-5xl font-light uppercase tracking-[0.15em] md:tracking-[0.2em] text-gray-800 mb-6">
                Dress Code
              </h2>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="inline-block bg-gradient-to-r from-sage-50 to-emerald-50 rounded-2xl p-6 md:p-8 shadow-lg"
              >
                <p className="text-xl md:text-2xl text-sage-700 mb-2 font-medium">
                  {weddingConfig.details.dressCode}
                </p>
                <p className="text-gray-600 italic">¡Luce tu mejor look!</p>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Elegant Gift Registry */}
        <section className="py-16 md:py-24 px-6 bg-gradient-to-b from-white to-sage-50/30">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div {...fadeInUp}>
              <motion.div
                animate={{
                  y: [0, -10, 0],
                  rotate: [0, 5, -5, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="inline-block mb-6 md:mb-8"
              >
                <Gift className="w-12 h-12 md:w-14 md:h-14 text-sage-500" />
              </motion.div>

              <h2 className="text-3xl md:text-4xl lg:text-5xl font-light uppercase tracking-[0.15em] md:tracking-[0.2em] text-gray-800 mb-6 md:mb-8">
                Mesa de Regalos
              </h2>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.2 }}
                className="bg-white rounded-3xl shadow-xl p-6 md:p-8 lg:p-12"
              >
                <p className="text-lg md:text-xl text-gray-700 mb-2">
                  Lo más importante es tu presencia
                </p>
                <p className="text-gray-600 mb-6 md:mb-8">
                  pero si deseas hacernos un regalo,
                  <br />
                  aquí tienes nuestras opciones
                </p>

                <div className="space-y-3 md:space-y-4">
                  {weddingConfig.details.registry.map((registry, index) => (
                    <motion.a
                      key={index}
                      href={registry.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="block px-6 md:px-8 py-3 md:py-4 rounded-full text-white font-medium uppercase tracking-wider text-sm shadow-lg"
                      style={{
                        background:
                          "linear-gradient(135deg, #8B9B7E 0%, #A4B396 100%)",
                      }}
                    >
                      <Gift className="inline-block w-4 h-4 mr-2" />
                      {registry.name}
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Inline RSVP Section */}
        <section className="py-16 md:py-24 px-6 bg-white relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <motion.div
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.05, 0.1, 0.05],
              }}
              transition={{ duration: 8, repeat: Infinity }}
              className="absolute top-0 right-0 w-64 h-64 md:w-96 md:h-96 bg-sage-300 rounded-full blur-3xl"
            />
            <motion.div
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.05, 0.1, 0.05],
              }}
              transition={{ duration: 10, repeat: Infinity, delay: 2 }}
              className="absolute bottom-0 left-0 w-64 h-64 md:w-96 md:h-96 bg-emerald-300 rounded-full blur-3xl"
            />
          </div>

          <div className="max-w-3xl mx-auto relative">
            <motion.div {...fadeInUp}>
              <div className="text-center mb-8 md:mb-12">
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, type: "spring" }}
                  className="inline-block mb-6"
                >
                  <div className="relative">
                    <Heart className="w-12 h-12 md:w-14 md:h-14 text-sage-500" />
                    <motion.div
                      animate={{ scale: [1, 1.3, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute -inset-2 border-2 border-sage-300 rounded-full opacity-30"
                    />
                  </div>
                </motion.div>

                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold uppercase tracking-wide text-gray-800 mb-4">
                  Confirmar Asistencia
                </h2>

                <p className="text-lg md:text-xl text-gray-600 mb-2">
                  Por favor, confirma tu asistencia antes del
                </p>
                <p className="text-xl md:text-2xl text-sage-600 font-medium">
                  {format(
                    new Date(weddingConfig.rsvp.deadline),
                    "d 'de' MMMM 'de' yyyy",
                    { locale: es },
                  )}
                </p>
              </div>

              {/* Inline RSVP Form */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <SimpleRSVP inviteeId={inviteeId} />
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Beautiful Footer */}
        <footer className="py-16 md:py-20 bg-gradient-to-b from-sage-50/30 to-white relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <motion.div
              animate={{ y: [0, -50, 0] }}
              transition={{ duration: 10, repeat: Infinity }}
              className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-transparent via-sage-200 to-transparent opacity-30"
            />
          </div>

          <div className="text-center relative px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <Sparkles className="w-8 h-8 md:w-10 md:h-10 text-sage-400 mx-auto mb-6" />

              <h3
                className="text-3xl md:text-4xl lg:text-5xl mb-4"
                style={{
                  fontFamily: "Snell Roundhand, cursive",
                  color: "#8B9B7E",
                }}
              >
                Te esperamos
              </h3>

              <p
                className="text-2xl md:text-3xl lg:text-4xl text-gray-700 mb-8"
                style={{ fontFamily: "Snell Roundhand, cursive" }}
              >
                {weddingConfig.couple.bride.name.split(" ")[0]} &{" "}
                {weddingConfig.couple.groom.name.split(" ")[0]}
              </p>

              <div className="flex items-center justify-center space-x-4">
                <div className="h-px w-20 md:w-24 bg-sage-300"></div>
                <Heart className="w-5 h-5 md:w-6 md:h-6 text-sage-400" />
                <div className="h-px w-20 md:w-24 bg-sage-300"></div>
              </div>
            </motion.div>
          </div>
        </footer>

        {/* Add custom styles */}
        <style jsx global>{`
          @import url("https://fonts.googleapis.com/css2?family=Italiana&display=swap");

          @keyframes gradient-shift {
            0%,
            100% {
              transform: rotate(0deg) scale(1);
            }
            50% {
              transform: rotate(180deg) scale(1.1);
            }
          }

          .animate-gradient-shift {
            animation: gradient-shift 20s ease-in-out infinite;
          }

          /* Custom sage colors */
          .text-sage-400 {
            color: #a4b396;
          }
          .text-sage-500 {
            color: #8b9b7e;
          }
          .text-sage-600 {
            color: #7a8a6e;
          }
          .text-sage-700 {
            color: #6a795f;
          }
          .bg-sage-50 {
            background-color: #f5f7f3;
          }
          .bg-sage-100 {
            background-color: #e8ece4;
          }
          .bg-sage-200 {
            background-color: #d1d9c9;
          }
          .bg-sage-300 {
            background-color: #bac5ad;
          }
          .bg-sage-400 {
            background-color: #a4b396;
          }
          .bg-sage-500 {
            background-color: #8b9b7e;
          }
          .border-sage-200 {
            border-color: #d1d9c9;
          }
          .border-sage-300 {
            border-color: #bac5ad;
          }
          .border-sage-400 {
            border-color: #a4b396;
          }
          .border-sage-500 {
            border-color: #8b9b7e;
          }
          .from-sage-50 {
            --tw-gradient-from: #f5f7f3;
          }
          .from-sage-100 {
            --tw-gradient-from: #e8ece4;
          }
          .from-sage-600 {
            --tw-gradient-from: #7a8a6e;
          }
          .to-sage-50 {
            --tw-gradient-to: #f5f7f3;
          }
          .to-sage-400 {
            --tw-gradient-to: #a4b396;
          }
          .via-sage-50 {
            --tw-gradient-stops:
              var(--tw-gradient-from), #f5f7f3, var(--tw-gradient-to);
          }
          .via-sage-400 {
            --tw-gradient-stops:
              var(--tw-gradient-from), #a4b396, var(--tw-gradient-to);
          }
        `}</style>
      </div>
    );
  },
);

export default SageModernTheme;
