import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Flower2, MapPin, Clock, Calendar, Sparkles } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

interface RusticThemeProps {
  weddingConfig: any;
  inviteeId?: string;
  onRSVP?: () => void;
}

const RusticTheme: React.FC<RusticThemeProps> = ({ weddingConfig, inviteeId, onRSVP }) => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-white to-green-50 text-amber-900" style={{ fontFamily: 'Quicksand, sans-serif' }}>
      {/* Botanical Pattern Background */}
      <div 
        className="fixed inset-0 opacity-20"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200' viewBox='0 0 200 200'%3E%3Cg fill='none' stroke='rgba(146,166,138,0.2)' stroke-width='1'%3E%3Cpath d='M50 30 C30 30, 20 50, 30 60 S50 70, 50 70 S70 60, 70 60 S70 30, 50 30 Z'/%3E%3Cpath d='M150 130 C130 130, 120 150, 130 160 S150 170, 150 170 S170 160, 170 160 S170 130, 150 130 Z'/%3E%3Cpath d='M100 80 L100 120 M80 100 L120 100'/%3E%3Ccircle cx='30' cy='30' r='3' fill='rgba(146,166,138,0.3)'/%3E%3Ccircle cx='170' cy='170' r='3' fill='rgba(146,166,138,0.3)'/%3E%3Ccircle cx='30' cy='170' r='3' fill='rgba(146,166,138,0.3)'/%3E%3Ccircle cx='170' cy='30' r='3' fill='rgba(146,166,138,0.3)'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: '200px 200px'
        }}
      />
      
      {/* Hero Section - Garden Frame */}
      <section className="relative min-h-screen flex items-center justify-center p-8 overflow-hidden">
        {/* Decorative Corner Vines */}
        <div className="absolute top-0 left-0 w-32 h-32 opacity-30">
          <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <g stroke="#7C6F64" strokeWidth="1" fill="none">
              <path d="M0,30 Q20,20 30,0" />
              <path d="M10,40 Q30,30 40,10" />
              <circle cx="15" cy="35" r="3" fill="#92A68A" />
              <circle cx="35" cy="15" r="3" fill="#92A68A" />
              <path d="M5,35 C5,35 10,30 15,35 C20,40 25,35 25,35" />
            </g>
          </svg>
        </div>
        <div className="absolute top-0 right-0 w-32 h-32 opacity-30 transform scale-x-[-1]">
          <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <g stroke="#7C6F64" strokeWidth="1" fill="none">
              <path d="M0,30 Q20,20 30,0" />
              <path d="M10,40 Q30,30 40,10" />
              <circle cx="15" cy="35" r="3" fill="#92A68A" />
              <circle cx="35" cy="15" r="3" fill="#92A68A" />
              <path d="M5,35 C5,35 10,30 15,35 C20,40 25,35 25,35" />
            </g>
          </svg>
        </div>
        <div className="absolute bottom-0 left-0 w-32 h-32 opacity-30 transform scale-y-[-1]">
          <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <g stroke="#7C6F64" strokeWidth="1" fill="none">
              <path d="M0,30 Q20,20 30,0" />
              <path d="M10,40 Q30,30 40,10" />
              <circle cx="15" cy="35" r="3" fill="#92A68A" />
              <circle cx="35" cy="15" r="3" fill="#92A68A" />
              <path d="M5,35 C5,35 10,30 15,35 C20,40 25,35 25,35" />
            </g>
          </svg>
        </div>
        <div className="absolute bottom-0 right-0 w-32 h-32 opacity-30 transform scale-[-1]">
          <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <g stroke="#7C6F64" strokeWidth="1" fill="none">
              <path d="M0,30 Q20,20 30,0" />
              <path d="M10,40 Q30,30 40,10" />
              <circle cx="15" cy="35" r="3" fill="#92A68A" />
              <circle cx="35" cy="15" r="3" fill="#92A68A" />
              <path d="M5,35 C5,35 10,30 15,35 C20,40 25,35 25,35" />
            </g>
          </svg>
        </div>
        
        {/* Main Content */}
        <div className="relative z-10 max-w-2xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            {/* Decorative Top Element */}
            <div className="flex items-center justify-center mb-8">
              <Flower2 className="w-8 h-8 text-green-600 mx-2" />
              <div className="h-px w-16 bg-amber-700/30"></div>
              <Heart className="w-8 h-8 text-rose-400 mx-2" />
              <div className="h-px w-16 bg-amber-700/30"></div>
              <Flower2 className="w-8 h-8 text-green-600 mx-2" />
            </div>
            
            {/* Names in Handwritten Style */}
            <h1 className="text-6xl md:text-8xl mb-4" style={{ fontFamily: 'Amatic SC, cursive' }}>
              {weddingConfig.couple.bride.name.split(' ')[0]}
            </h1>
            
            <p className="text-2xl md:text-3xl my-6" style={{ fontFamily: 'Dancing Script, cursive' }}>
              &
            </p>
            
            <h1 className="text-6xl md:text-8xl mb-8" style={{ fontFamily: 'Amatic SC, cursive' }}>
              {weddingConfig.couple.groom.name.split(' ')[0]}
            </h1>
            
            {/* Wedding Date */}
            <div className="border-2 border-dashed border-amber-700/30 rounded-lg p-6 bg-white/70 backdrop-blur-sm">
              <p className="text-xl mb-2" style={{ fontFamily: 'Dancing Script, cursive' }}>
                nos casamos
              </p>
              <p className="text-2xl font-bold text-amber-800">
                {format(new Date(weddingConfig.event.date), "d 'de' MMMM 'de' yyyy", { locale: es })}
              </p>
            </div>
            
            {/* Scroll Indicator */}
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="mt-12"
            >
              <Sparkles className="w-6 h-6 text-amber-600 mx-auto" />
            </motion.div>
          </motion.div>
        </div>
        
        {/* Background Image Overlay */}
        <div className="absolute inset-0 -z-10 opacity-10">
          <img
            src={weddingConfig.couple.couplePhoto}
            alt="Couple"
            className="w-full h-full object-cover"
            style={{ filter: 'sepia(0.5) contrast(0.8)' }}
          />
        </div>
      </section>
      
      {/* Story Section with Botanical Illustrations */}
      <section className="py-20 px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl mb-4" style={{ fontFamily: 'Amatic SC, cursive' }}>
              Nuestra Historia
            </h2>
            <div className="flex items-center justify-center">
              <div className="h-px w-24 bg-amber-700/30"></div>
              <Flower2 className="w-6 h-6 text-green-600 mx-4" />
              <div className="h-px w-24 bg-amber-700/30"></div>
            </div>
          </motion.div>
          
          {/* Story Cards */}
          <div className="space-y-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white/80 backdrop-blur-sm p-8 rounded-lg border-2 border-dashed border-amber-700/30"
            >
              <h3 className="text-3xl mb-4" style={{ fontFamily: 'Amatic SC, cursive' }}>
                Cómo nos conocimos
              </h3>
              <p className="text-amber-700 leading-relaxed">
                {weddingConfig.story?.howWeMet || "En una tarde perfecta de primavera, nuestros caminos se cruzaron en el jardín botánico..."}
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white/80 backdrop-blur-sm p-8 rounded-lg border-2 border-dashed border-amber-700/30"
            >
              <h3 className="text-3xl mb-4" style={{ fontFamily: 'Amatic SC, cursive' }}>
                La Propuesta
              </h3>
              <p className="text-amber-700 leading-relaxed">
                {weddingConfig.story?.proposal || "Bajo las estrellas, rodeados de luciérnagas, llegó el momento perfecto..."}
              </p>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Event Details - Rustic Cards */}
      <section className="py-20 px-8 bg-green-50/30">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl mb-4" style={{ fontFamily: 'Amatic SC, cursive' }}>
              Celebración
            </h2>
            <div className="flex items-center justify-center">
              <div className="h-px w-24 bg-amber-700/30"></div>
              <Heart className="w-6 h-6 text-rose-400 mx-4" />
              <div className="h-px w-24 bg-amber-700/30"></div>
            </div>
          </motion.div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* Ceremony Card */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-white/90 p-8 rounded-lg shadow-lg border-2 border-dashed border-amber-700/30">
                <div className="text-center mb-6">
                  <Flower2 className="w-12 h-12 text-green-600 mx-auto mb-3" />
                  <h3 className="text-3xl" style={{ fontFamily: 'Amatic SC, cursive' }}>
                    Ceremonia
                  </h3>
                </div>
                
                <div className="space-y-4 text-amber-700">
                  <div className="flex items-start space-x-3">
                    <Clock className="w-5 h-5 text-green-600 mt-1" />
                    <div>
                      <p className="font-semibold">Hora</p>
                      <p>{weddingConfig.event.ceremony.time}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <MapPin className="w-5 h-5 text-green-600 mt-1" />
                    <div>
                      <p className="font-semibold">Lugar</p>
                      <p>{weddingConfig.event.ceremony.venue}</p>
                      <p className="text-sm opacity-75">{weddingConfig.event.ceremony.address}</p>
                    </div>
                  </div>
                  
                  <a
                    href={weddingConfig.event.ceremony.mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-4 px-6 py-2 bg-green-100 text-green-700 rounded-full hover:bg-green-200 transition-colors"
                  >
                    Ver Mapa
                  </a>
                </div>
              </div>
            </motion.div>
            
            {/* Reception Card */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="relative"
            >
              <div className="bg-white/90 p-8 rounded-lg shadow-lg border-2 border-dashed border-amber-700/30">
                <div className="text-center mb-6">
                  <Heart className="w-12 h-12 text-rose-400 mx-auto mb-3" />
                  <h3 className="text-3xl" style={{ fontFamily: 'Amatic SC, cursive' }}>
                    Recepción
                  </h3>
                </div>
                
                <div className="space-y-4 text-amber-700">
                  <div className="flex items-start space-x-3">
                    <Clock className="w-5 h-5 text-rose-400 mt-1" />
                    <div>
                      <p className="font-semibold">Hora</p>
                      <p>{weddingConfig.event.reception.time}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <MapPin className="w-5 h-5 text-rose-400 mt-1" />
                    <div>
                      <p className="font-semibold">Lugar</p>
                      <p>{weddingConfig.event.reception.venue}</p>
                      <p className="text-sm opacity-75">{weddingConfig.event.reception.address}</p>
                    </div>
                  </div>
                  
                  <a
                    href={weddingConfig.event.reception.mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-4 px-6 py-2 bg-rose-100 text-rose-700 rounded-full hover:bg-rose-200 transition-colors"
                  >
                    Ver Mapa
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* RSVP Section */}
      <section className="py-20 px-8">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl mb-4" style={{ fontFamily: 'Amatic SC, cursive' }}>
              ¿Nos acompañas?
            </h2>
            <div className="flex items-center justify-center mb-8">
              <div className="h-px w-24 bg-amber-700/30"></div>
              <Sparkles className="w-6 h-6 text-amber-600 mx-4" />
              <div className="h-px w-24 bg-amber-700/30"></div>
            </div>
            
            <p className="text-amber-700 mb-8">
              Por favor confirma tu asistencia antes del<br />
              <span className="font-bold text-xl">
                {format(new Date(weddingConfig.rsvp.deadline), "d 'de' MMMM", { locale: es })}
              </span>
            </p>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onRSVP}
              className="px-8 py-3 bg-gradient-to-r from-green-100 to-rose-100 text-amber-800 rounded-full border-2 border-amber-700/30 hover:from-green-200 hover:to-rose-200 transition-all font-semibold shadow-lg"
            >
              Confirmar Asistencia
            </motion.button>
          </motion.div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="py-12 bg-amber-50/50 border-t-2 border-dashed border-amber-700/30">
        <div className="text-center">
          <div className="flex items-center justify-center mb-4">
            <Flower2 className="w-6 h-6 text-green-600 mx-2" />
            <Heart className="w-6 h-6 text-rose-400 mx-2" />
            <Flower2 className="w-6 h-6 text-green-600 mx-2" />
          </div>
          <p className="text-2xl text-amber-700" style={{ fontFamily: 'Dancing Script, cursive' }}>
            {weddingConfig.couple.bride.name.split(' ')[0]} & {weddingConfig.couple.groom.name.split(' ')[0]}
          </p>
          <p className="text-amber-600 mt-2">
            {format(new Date(weddingConfig.event.date), "d 'de' MMMM 'de' yyyy", { locale: es })}
          </p>
        </div>
      </footer>
    </div>
  );
};

export default RusticTheme;