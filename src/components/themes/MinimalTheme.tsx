import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Plus, Minus } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

interface MinimalThemeProps {
  weddingConfig: any;
  inviteeId?: string;
  onRSVP?: () => void;
}

const MinimalTheme: React.FC<MinimalThemeProps> = ({ weddingConfig, inviteeId, onRSVP }) => {
  return (
    <div className="min-h-screen bg-white text-black font-sans">
      {/* Grid Pattern Background */}
      <div 
        className="fixed inset-0 opacity-50"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3Cpattern id='grid' width='100' height='100' patternUnits='userSpaceOnUse'%3E%3Cpath d='M 100 0 L 0 0 0 100' fill='none' stroke='rgba(0,0,0,0.03)' stroke-width='1'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width='100' height='100' fill='url(%23grid)' /%3E%3C/svg%3E")`,
          backgroundSize: '100px 100px'
        }}
      />
      
      {/* Hero Section - Minimal Split Screen */}
      <section className="relative h-screen flex">
        {/* Left Side - Text */}
        <div className="w-full md:w-1/2 flex items-center justify-center p-12 bg-white">
          <div className="max-w-md">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
            >
              <h1 className="text-8xl md:text-9xl font-thin tracking-tighter mb-4">
                {weddingConfig.couple.bride.name.split(' ')[0].charAt(0)}
              </h1>
              <div className="w-full h-px bg-black my-6"></div>
              <h1 className="text-8xl md:text-9xl font-thin tracking-tighter mb-8">
                {weddingConfig.couple.groom.name.split(' ')[0].charAt(0)}
              </h1>
              
              <p className="text-sm uppercase tracking-[0.3em] mb-2">
                {format(new Date(weddingConfig.event.date), "dd", { locale: es })}
              </p>
              <p className="text-sm uppercase tracking-[0.3em] mb-2">
                {format(new Date(weddingConfig.event.date), "MMMM", { locale: es })}
              </p>
              <p className="text-sm uppercase tracking-[0.3em] mb-8">
                {format(new Date(weddingConfig.event.date), "yyyy", { locale: es })}
              </p>
              
              <motion.a
                href="#details"
                whileHover={{ x: 10 }}
                className="inline-flex items-center text-sm uppercase tracking-[0.2em] group"
              >
                Ver Detalles
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform" />
              </motion.a>
            </motion.div>
          </div>
        </div>
        
        {/* Right Side - Image */}
        <div className="hidden md:block w-1/2 relative">
          <div className="absolute inset-0 bg-black">
            <img
              src={weddingConfig.couple.couplePhoto}
              alt="Couple"
              className="w-full h-full object-cover opacity-80"
              style={{ filter: 'grayscale(100%) contrast(1.2)' }}
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        </div>
      </section>
      
      {/* Details Section - Typography Focus */}
      <section id="details" className="py-32 px-8 relative">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="space-y-24"
          >
            {/* Names Section */}
            <div className="text-center">
              <h2 className="text-6xl md:text-7xl font-thin tracking-tight mb-12">
                {weddingConfig.couple.bride.name}
              </h2>
              <div className="flex items-center justify-center space-x-8">
                <div className="h-px w-32 bg-black"></div>
                <Plus className="w-6 h-6" />
                <div className="h-px w-32 bg-black"></div>
              </div>
              <h2 className="text-6xl md:text-7xl font-thin tracking-tight mt-12">
                {weddingConfig.couple.groom.name}
              </h2>
            </div>
            
            {/* Location Grid */}
            <div className="grid md:grid-cols-2 gap-16">
              <div className="space-y-4">
                <p className="text-xs uppercase tracking-[0.3em] text-gray-500">Ceremonia</p>
                <h3 className="text-2xl font-light">{weddingConfig.event.ceremony.venue}</h3>
                <p className="text-sm text-gray-600">{weddingConfig.event.ceremony.time}</p>
                <p className="text-sm text-gray-600">{weddingConfig.event.ceremony.address}</p>
                <a 
                  href={weddingConfig.event.ceremony.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-xs uppercase tracking-[0.2em] border-b border-black pb-1 hover:pb-2 transition-all"
                >
                  Direcciones
                </a>
              </div>
              
              <div className="space-y-4">
                <p className="text-xs uppercase tracking-[0.3em] text-gray-500">Recepción</p>
                <h3 className="text-2xl font-light">{weddingConfig.event.reception.venue}</h3>
                <p className="text-sm text-gray-600">{weddingConfig.event.reception.time}</p>
                <p className="text-sm text-gray-600">{weddingConfig.event.reception.address}</p>
                <a 
                  href={weddingConfig.event.reception.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-xs uppercase tracking-[0.2em] border-b border-black pb-1 hover:pb-2 transition-all"
                >
                  Direcciones
                </a>
              </div>
            </div>
            
            {/* RSVP Section */}
            <div className="text-center pt-16">
              <h3 className="text-3xl font-light mb-8">Confirmación de Asistencia</h3>
              <p className="text-sm text-gray-600 mb-8">
                Por favor confirma antes del {format(new Date(weddingConfig.rsvp.deadline), "d 'de' MMMM", { locale: es })}
              </p>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onRSVP}
                className="px-12 py-4 border-2 border-black text-sm uppercase tracking-[0.2em] hover:bg-black hover:text-white transition-all"
              >
                Confirmar Asistencia
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="py-12 border-t border-gray-200">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-gray-500">
            {weddingConfig.couple.bride.name.split(' ')[0].charAt(0)} + {weddingConfig.couple.groom.name.split(' ')[0].charAt(0)}
          </p>
          <p className="text-xs uppercase tracking-[0.3em] text-gray-500 mt-2">
            {format(new Date(weddingConfig.event.date), "dd.MM.yyyy", { locale: es })}
          </p>
        </div>
      </footer>
    </div>
  );
};

export default MinimalTheme;