import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Crown, Diamond, Sparkles, MapPin, Clock, ChevronRight, Star } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

interface LuxeThemeProps {
  weddingConfig: any;
  inviteeId?: string;
  onRSVP?: () => void;
}

const LuxeTheme: React.FC<LuxeThemeProps> = ({ weddingConfig, inviteeId, onRSVP }) => {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-purple-900 to-indigo-950 text-white overflow-hidden">
      {/* Ornate Pattern Background */}
      <div 
        className="fixed inset-0 opacity-20"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3Cpattern id='ornate' width='50' height='50' patternUnits='userSpaceOnUse'%3E%3Ccircle cx='25' cy='25' r='20' fill='none' stroke='rgba(255,215,0,0.1)' stroke-width='1'/%3E%3Ccircle cx='25' cy='25' r='10' fill='none' stroke='rgba(255,215,0,0.08)' stroke-width='0.5'/%3E%3Cpath d='M25,5 L30,15 L40,15 L32,22 L35,32 L25,25 L15,32 L18,22 L10,15 L20,15 Z' fill='rgba(255,215,0,0.05)'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width='100' height='100' fill='url(%23ornate)' /%3E%3C/svg%3E")`,
          backgroundSize: '100px 100px'
        }}
      />
      
      {/* Floating Gold Particles */}
      <div className="fixed inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-yellow-400 rounded-full"
            animate={{
              y: [0, -1000],
              x: [0, Math.random() * 100 - 50],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              delay: Math.random() * 10,
              ease: "linear"
            }}
            style={{
              left: `${Math.random() * 100}%`,
              top: '100%',
            }}
          />
        ))}
      </div>
      
      {/* Hero Section - Royal Entrance */}
      <section className="relative min-h-screen flex items-center justify-center p-8">
        {/* Ornate Corner Decorations */}
        <div className="absolute top-0 left-0 w-48 h-48 opacity-60">
          <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{ stopColor: '#FFD700', stopOpacity: 1 }} />
                <stop offset="50%" style={{ stopColor: '#FFA500', stopOpacity: 1 }} />
                <stop offset="100%" style={{ stopColor: '#FFD700', stopOpacity: 1 }} />
              </linearGradient>
            </defs>
            <g fill="none" stroke="url(#goldGrad)" strokeWidth="2">
              <path d="M20,20 Q50,10 80,20 T140,20 T180,20" />
              <path d="M20,20 Q10,50 20,80 T20,140 T20,180" />
              <circle cx="50" cy="50" r="30" strokeDasharray="5,5" />
              <path d="M30,50 Q50,30 70,50 Q50,70 30,50" />
            </g>
          </svg>
        </div>
        <div className="absolute top-0 right-0 w-48 h-48 opacity-60 transform scale-x-[-1]">
          <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <g fill="none" stroke="url(#goldGrad)" strokeWidth="2">
              <path d="M20,20 Q50,10 80,20 T140,20 T180,20" />
              <path d="M20,20 Q10,50 20,80 T20,140 T20,180" />
              <circle cx="50" cy="50" r="30" strokeDasharray="5,5" />
              <path d="M30,50 Q50,30 70,50 Q50,70 30,50" />
            </g>
          </svg>
        </div>
        <div className="absolute bottom-0 left-0 w-48 h-48 opacity-60 transform scale-y-[-1]">
          <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <g fill="none" stroke="url(#goldGrad)" strokeWidth="2">
              <path d="M20,20 Q50,10 80,20 T140,20 T180,20" />
              <path d="M20,20 Q10,50 20,80 T20,140 T20,180" />
              <circle cx="50" cy="50" r="30" strokeDasharray="5,5" />
              <path d="M30,50 Q50,30 70,50 Q50,70 30,50" />
            </g>
          </svg>
        </div>
        <div className="absolute bottom-0 right-0 w-48 h-48 opacity-60 transform scale-[-1]">
          <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <g fill="none" stroke="url(#goldGrad)" strokeWidth="2">
              <path d="M20,20 Q50,10 80,20 T140,20 T180,20" />
              <path d="M20,20 Q10,50 20,80 T20,140 T20,180" />
              <circle cx="50" cy="50" r="30" strokeDasharray="5,5" />
              <path d="M30,50 Q50,30 70,50 Q50,70 30,50" />
            </g>
          </svg>
        </div>
        
        {/* Main Content */}
        <div className="relative z-10 max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          >
            {/* Crown Icon */}
            <motion.div
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="flex justify-center mb-8"
            >
              <Crown className="w-16 h-16 text-yellow-400" />
            </motion.div>
            
            {/* Ornate Title */}
            <div className="relative">
              <motion.h1 
                className="text-7xl md:text-9xl font-serif mb-6 bg-gradient-to-r from-yellow-200 via-yellow-400 to-yellow-200 bg-clip-text text-transparent"
                style={{ fontFamily: 'Didot, serif', letterSpacing: '0.05em' }}
                animate={{ 
                  backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                }}
                transition={{ duration: 5, repeat: Infinity }}
              >
                {weddingConfig.couple.bride.name.split(' ')[0]}
              </motion.h1>
              
              <div className="flex items-center justify-center my-8">
                <div className="h-px w-32 bg-gradient-to-r from-transparent via-yellow-400 to-transparent"></div>
                <Diamond className="w-8 h-8 text-yellow-400 mx-4" />
                <div className="h-px w-32 bg-gradient-to-r from-transparent via-yellow-400 to-transparent"></div>
              </div>
              
              <motion.h1 
                className="text-7xl md:text-9xl font-serif mb-12 bg-gradient-to-r from-yellow-200 via-yellow-400 to-yellow-200 bg-clip-text text-transparent"
                style={{ fontFamily: 'Didot, serif', letterSpacing: '0.05em' }}
                animate={{ 
                  backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                }}
                transition={{ duration: 5, repeat: Infinity, delay: 0.5 }}
              >
                {weddingConfig.couple.groom.name.split(' ')[0]}
              </motion.h1>
            </div>
            
            {/* Luxurious Date Display */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="relative"
            >
              <div className="inline-block p-8 bg-gradient-to-br from-purple-900/50 to-indigo-900/50 backdrop-blur-md border border-yellow-500/30 rounded-lg shadow-2xl">
                <p className="text-yellow-400 text-sm uppercase tracking-[0.3em] mb-3">
                  Cordialmente los invitamos
                </p>
                <p className="text-4xl md:text-5xl font-light text-white mb-3" style={{ fontFamily: 'Bodoni Moda, serif' }}>
                  {format(new Date(weddingConfig.event.date), "dd", { locale: es })}
                </p>
                <p className="text-2xl md:text-3xl text-yellow-300 mb-3" style={{ fontFamily: 'Great Vibes, cursive' }}>
                  de
                </p>
                <p className="text-4xl md:text-5xl font-light text-white mb-3" style={{ fontFamily: 'Bodoni Moda, serif' }}>
                  {format(new Date(weddingConfig.event.date), "MMMM", { locale: es })}
                </p>
                <div className="flex items-center justify-center my-4">
                  <Star className="w-4 h-4 text-yellow-400" />
                  <div className="h-px w-16 bg-yellow-400 mx-2"></div>
                  <Star className="w-4 h-4 text-yellow-400" />
                </div>
                <p className="text-3xl md:text-4xl text-yellow-400" style={{ fontFamily: 'Bodoni Moda, serif' }}>
                  {format(new Date(weddingConfig.event.date), "yyyy", { locale: es })}
                </p>
              </div>
            </motion.div>
            
            {/* Call to Action */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 1 }}
              className="mt-12"
            >
              <motion.a
                href="#details"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-yellow-400 to-yellow-600 text-purple-950 rounded-lg shadow-xl hover:shadow-2xl transform transition-all font-bold uppercase tracking-wider"
              >
                Descubre los Detalles
                <ChevronRight className="w-5 h-5 ml-2" />
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
        
        {/* Background Gradient Orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600 rounded-full filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-600 rounded-full filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>
      </section>
      
      {/* Royal Story Section */}
      <section id="details" className="py-20 px-8 relative">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Sparkles className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
            <h2 className="text-5xl md:text-6xl font-serif mb-4 text-yellow-400" style={{ fontFamily: 'Didot, serif' }}>
              Una Historia de Amor Real
            </h2>
            <div className="h-px w-32 bg-gradient-to-r from-transparent via-yellow-400 to-transparent mx-auto"></div>
          </motion.div>
          
          {/* Luxurious Story Cards */}
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              onHoverStart={() => setHoveredCard('story1')}
              onHoverEnd={() => setHoveredCard(null)}
              className="relative"
            >
              <div className="p-8 bg-gradient-to-br from-purple-900/50 to-indigo-900/50 backdrop-blur-md border border-yellow-500/30 rounded-lg shadow-2xl overflow-hidden">
                <AnimatePresence>
                  {hoveredCard === 'story1' && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-gradient-to-br from-yellow-400/10 to-transparent"
                    />
                  )}
                </AnimatePresence>
                <Diamond className="w-8 h-8 text-yellow-400 mb-4" />
                <h3 className="text-3xl font-serif text-yellow-400 mb-4" style={{ fontFamily: 'Bodoni Moda, serif' }}>
                  El Encuentro
                </h3>
                <p className="text-purple-100 leading-relaxed">
                  {weddingConfig.story?.howWeMet || "Como en un cuento de hadas, nuestros destinos se entrelazaron en una velada mágica..."}
                </p>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              onHoverStart={() => setHoveredCard('story2')}
              onHoverEnd={() => setHoveredCard(null)}
              className="relative"
            >
              <div className="p-8 bg-gradient-to-br from-purple-900/50 to-indigo-900/50 backdrop-blur-md border border-yellow-500/30 rounded-lg shadow-2xl overflow-hidden">
                <AnimatePresence>
                  {hoveredCard === 'story2' && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-gradient-to-br from-yellow-400/10 to-transparent"
                    />
                  )}
                </AnimatePresence>
                <Crown className="w-8 h-8 text-yellow-400 mb-4" />
                <h3 className="text-3xl font-serif text-yellow-400 mb-4" style={{ fontFamily: 'Bodoni Moda, serif' }}>
                  La Propuesta
                </h3>
                <p className="text-purple-100 leading-relaxed">
                  {weddingConfig.story?.proposal || "En un momento digno de la realeza, con el brillo de mil estrellas como testigos..."}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Opulent Event Details */}
      <section className="py-20 px-8 relative">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Diamond className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
            <h2 className="text-5xl md:text-6xl font-serif mb-4 text-yellow-400" style={{ fontFamily: 'Didot, serif' }}>
              La Gran Celebración
            </h2>
            <div className="h-px w-32 bg-gradient-to-r from-transparent via-yellow-400 to-transparent mx-auto"></div>
          </motion.div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* Ceremony Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-lg blur-xl opacity-30 group-hover:opacity-50 transition-opacity"></div>
              <div className="relative p-8 bg-gradient-to-br from-purple-900/80 to-indigo-900/80 backdrop-blur-md border border-yellow-500/50 rounded-lg shadow-2xl">
                <div className="text-center mb-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full mb-4">
                    <Star className="w-8 h-8 text-purple-950" />
                  </div>
                  <h3 className="text-3xl font-serif text-yellow-400" style={{ fontFamily: 'Bodoni Moda, serif' }}>
                    Ceremonia Real
                  </h3>
                </div>
                
                <div className="space-y-4 text-purple-100">
                  <div className="flex items-start space-x-3">
                    <Clock className="w-5 h-5 text-yellow-400 mt-1" />
                    <div className="text-left">
                      <p className="font-semibold text-yellow-400">Hora</p>
                      <p>{weddingConfig.event.ceremony.time}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <MapPin className="w-5 h-5 text-yellow-400 mt-1" />
                    <div className="text-left">
                      <p className="font-semibold text-yellow-400">Palacio</p>
                      <p>{weddingConfig.event.ceremony.venue}</p>
                      <p className="text-sm opacity-75">{weddingConfig.event.ceremony.address}</p>
                    </div>
                  </div>
                  
                  <motion.a
                    href={weddingConfig.event.ceremony.mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    className="inline-block mt-4 px-6 py-2 bg-gradient-to-r from-yellow-400 to-yellow-600 text-purple-950 rounded-lg font-semibold hover:shadow-lg transition-all"
                  >
                    Direcciones Reales
                  </motion.a>
                </div>
              </div>
            </motion.div>
            
            {/* Reception Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              transition={{ delay: 0.2 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-lg blur-xl opacity-30 group-hover:opacity-50 transition-opacity"></div>
              <div className="relative p-8 bg-gradient-to-br from-purple-900/80 to-indigo-900/80 backdrop-blur-md border border-yellow-500/50 rounded-lg shadow-2xl">
                <div className="text-center mb-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full mb-4">
                    <Crown className="w-8 h-8 text-purple-950" />
                  </div>
                  <h3 className="text-3xl font-serif text-yellow-400" style={{ fontFamily: 'Bodoni Moda, serif' }}>
                    Banquete Imperial
                  </h3>
                </div>
                
                <div className="space-y-4 text-purple-100">
                  <div className="flex items-start space-x-3">
                    <Clock className="w-5 h-5 text-yellow-400 mt-1" />
                    <div className="text-left">
                      <p className="font-semibold text-yellow-400">Hora</p>
                      <p>{weddingConfig.event.reception.time}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <MapPin className="w-5 h-5 text-yellow-400 mt-1" />
                    <div className="text-left">
                      <p className="font-semibold text-yellow-400">Salón</p>
                      <p>{weddingConfig.event.reception.venue}</p>
                      <p className="text-sm opacity-75">{weddingConfig.event.reception.address}</p>
                    </div>
                  </div>
                  
                  <motion.a
                    href={weddingConfig.event.reception.mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    className="inline-block mt-4 px-6 py-2 bg-gradient-to-r from-yellow-400 to-yellow-600 text-purple-950 rounded-lg font-semibold hover:shadow-lg transition-all"
                  >
                    Direcciones Reales
                  </motion.a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Royal RSVP */}
      <section className="py-20 px-8 relative">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <Crown className="w-12 h-12 text-yellow-400 mx-auto mb-6" />
            <h2 className="text-5xl md:text-6xl font-serif mb-6 text-yellow-400" style={{ fontFamily: 'Didot, serif' }}>
              Honor de su Presencia
            </h2>
            
            <p className="text-purple-100 text-lg mb-8">
              Su presencia será el mayor regalo en nuestra celebración real
            </p>
            
            <div className="inline-block p-6 bg-gradient-to-br from-purple-900/50 to-indigo-900/50 backdrop-blur-md border border-yellow-500/30 rounded-lg mb-8">
              <p className="text-yellow-400 text-sm uppercase tracking-wider mb-2">
                Confirmar antes del
              </p>
              <p className="text-3xl text-white font-light" style={{ fontFamily: 'Bodoni Moda, serif' }}>
                {format(new Date(weddingConfig.rsvp.deadline), "d 'de' MMMM", { locale: es })}
              </p>
            </div>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onRSVP}
              className="block mx-auto px-12 py-4 bg-gradient-to-r from-yellow-400 to-yellow-600 text-purple-950 rounded-lg shadow-2xl hover:shadow-3xl transform transition-all font-bold uppercase tracking-wider text-lg"
            >
              Confirmar Asistencia Real
            </motion.button>
          </motion.div>
        </div>
      </section>
      
      {/* Royal Footer */}
      <footer className="py-16 bg-purple-950/50 backdrop-blur-md border-t border-yellow-500/30">
        <div className="text-center">
          <Diamond className="w-8 h-8 text-yellow-400 mx-auto mb-4" />
          <p className="text-4xl font-serif text-yellow-400 mb-2" style={{ fontFamily: 'Great Vibes, cursive' }}>
            {weddingConfig.couple.bride.name.split(' ')[0]} & {weddingConfig.couple.groom.name.split(' ')[0]}
          </p>
          <p className="text-purple-200">
            {format(new Date(weddingConfig.event.date), "d 'de' MMMM 'de' yyyy", { locale: es })}
          </p>
          <div className="flex items-center justify-center mt-6">
            <Star className="w-4 h-4 text-yellow-400" />
            <div className="h-px w-16 bg-yellow-400 mx-2"></div>
            <Crown className="w-5 h-5 text-yellow-400" />
            <div className="h-px w-16 bg-yellow-400 mx-2"></div>
            <Star className="w-4 h-4 text-yellow-400" />
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LuxeTheme;