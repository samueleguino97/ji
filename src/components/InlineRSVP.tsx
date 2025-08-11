import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Heart, MessageSquare, User, Users } from 'lucide-react';

interface RSVPData {
  id: string;
  guestId: string;
  name: string;
  email?: string;
  phone?: string;
  attending: boolean | null;
  plusOneName?: string;
  message: string;
  timestamp: string;
}

interface InlineRSVPProps {
  inviteeId?: string;
}

const InlineRSVP: React.FC<InlineRSVPProps> = ({ inviteeId }) => {
  const [rsvpData, setRsvpData] = useState<RSVPData>({
    id: '',
    guestId: inviteeId || '',
    name: '',
    attending: null,
    plusOneName: '',
    message: '',
    timestamp: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // If we have an invitee ID, try to fetch their info
    if (inviteeId) {
      fetch(`/api/guests/${inviteeId}`)
        .then(res => res.json())
        .then(guest => {
          if (guest) {
            setRsvpData(prev => ({
              ...prev,
              name: guest.name,
              email: guest.email || '',
              phone: guest.phone || '',
              guestId: inviteeId
            }));
          }
        })
        .catch(console.error);
    }
  }, [inviteeId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch('/api/rsvp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...rsvpData,
          timestamp: new Date().toISOString()
        })
      });

      const result = await response.json();
      
      if (result.success) {
        setSubmitted(true);
      } else {
        alert('Error al enviar tu confirmación. Por favor intenta de nuevo.');
      }
    } catch (error) {
      console.error('Error submitting RSVP:', error);
      alert('Error al enviar tu confirmación. Por favor intenta de nuevo.');
    } finally {
      setIsLoading(false);
    }
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-lg shadow-xl p-8 max-w-md mx-auto text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", delay: 0.2 }}
          className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
        >
          <Check className="w-10 h-10 text-green-600" />
        </motion.div>
        <h3 className="text-2xl font-serif text-gray-800 mb-4">¡Gracias!</h3>
        <p className="text-gray-600">
          {rsvpData.attending 
            ? "¡Esperamos celebrar contigo!" 
            : "Te extrañaremos en nuestro día especial."}
        </p>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white rounded-lg shadow-xl p-8 max-w-2xl mx-auto"
    >
      <div className="text-center mb-8">
        <Heart className="w-12 h-12 text-rose-400 mx-auto mb-4 animate-pulse" />
        <h3 className="text-3xl font-serif text-gray-800 mb-2">Confirmación</h3>
        <p className="text-gray-600">Por favor confírmanos tu asistencia</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Name Field */}
        <div>
          <label className="flex items-center space-x-2 text-gray-700 mb-2">
            <User className="w-4 h-4" />
            <span>Tu Nombre *</span>
          </label>
          <input
            type="text"
            required
            value={rsvpData.name}
            onChange={(e) => setRsvpData({...rsvpData, name: e.target.value})}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent"
            placeholder="Ingresa tu nombre completo"
            disabled={!!inviteeId}
          />
        </div>
        
        {/* Optional Contact Info */}
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="text-gray-700 mb-2 block">Email (Opcional)</label>
            <input
              type="email"
              value={rsvpData.email || ''}
              onChange={(e) => setRsvpData({...rsvpData, email: e.target.value})}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent"
              placeholder="correo@ejemplo.com"
            />
          </div>
          
          <div>
            <label className="text-gray-700 mb-2 block">Teléfono (Opcional)</label>
            <input
              type="tel"
              value={rsvpData.phone || ''}
              onChange={(e) => setRsvpData({...rsvpData, phone: e.target.value})}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent"
              placeholder="+52 55 1234 5678"
            />
          </div>
        </div>

        {/* Attendance Selection */}
        <div>
          <label className="text-gray-700 mb-4 block">¿Asistirás? *</label>
          <div className="grid grid-cols-2 gap-4">
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setRsvpData({...rsvpData, attending: true})}
              className={`py-4 rounded-lg border-2 transition-all font-semibold ${
                rsvpData.attending === true
                  ? 'border-gold-500 bg-gold-50 text-gold-700'
                  : 'border-gray-300 hover:border-gray-400'
              }`}
            >
              Con Mucho Gusto Acepto
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setRsvpData({...rsvpData, attending: false})}
              className={`py-4 rounded-lg border-2 transition-all font-semibold ${
                rsvpData.attending === false
                  ? 'border-gray-500 bg-gray-50 text-gray-700'
                  : 'border-gray-300 hover:border-gray-400'
              }`}
            >
              Lamentablemente No Podré Asistir
            </motion.button>
          </div>
        </div>

        {/* Plus One (only if attending) */}
        <AnimatePresence>
          {rsvpData.attending === true && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
            >
              <label className="flex items-center space-x-2 text-gray-700 mb-2">
                <Users className="w-4 h-4" />
                <span>Nombre de Acompañante (Opcional)</span>
              </label>
              <input
                type="text"
                value={rsvpData.plusOneName}
                onChange={(e) => setRsvpData({...rsvpData, plusOneName: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                placeholder="Ingresa el nombre de tu acompañante"
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Message to Couple */}
        <div>
          <label className="flex items-center space-x-2 text-gray-700 mb-2">
            <MessageSquare className="w-4 h-4" />
            <span>Mensaje para los Novios</span>
          </label>
          <textarea
            value={rsvpData.message}
            onChange={(e) => setRsvpData({...rsvpData, message: e.target.value})}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent resize-none"
            rows={4}
            placeholder="Comparte tus buenos deseos, amor o un recuerdo especial..."
          />
        </div>

        {/* Submit Button */}
        <motion.button
          type="submit"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          disabled={rsvpData.attending === null || isLoading}
          className="w-full bg-gold-500 text-white py-4 rounded-lg font-semibold text-lg hover:bg-gold-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <span className="flex items-center justify-center">
              <svg className="animate-spin h-5 w-5 mr-3" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Enviando...
            </span>
          ) : (
            'Enviar Confirmación'
          )}
        </motion.button>
      </form>
    </motion.div>
  );
};

export default InlineRSVP;