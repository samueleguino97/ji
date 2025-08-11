import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Heart, Users, MessageSquare, Calendar, UserCheck } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import LoadingSpinner from './LoadingSpinner';

interface GuestData {
  id: string;
  name: string;
  confirmed: boolean;
  attending?: boolean;
  guestCount?: number;
  maxGuests?: number;
  message?: string;
  rsvpDate?: string;
}

interface RSVPData {
  guestId: string;
  name: string;
  attending: boolean | null;
  guestCount: number;
  message: string;
}

interface SimpleRSVPProps {
  inviteeId?: string;
}

const SimpleRSVP: React.FC<SimpleRSVPProps> = ({ inviteeId }) => {
  const [guestData, setGuestData] = useState<GuestData | null>(null);
  const [rsvpData, setRsvpData] = useState<RSVPData>({
    guestId: inviteeId || '',
    name: '',
    attending: null,
    guestCount: 1,
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingGuest, setIsLoadingGuest] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    // If we have an invitee ID, try to fetch their info
    if (inviteeId) {
      setIsLoadingGuest(true);
      fetch(`/api/guests/${inviteeId}`)
        .then(res => res.json())
        .then(guest => {
          if (guest) {
            setGuestData(guest);
            setRsvpData(prev => ({
              ...prev,
              name: guest.name,
              guestId: inviteeId,
              guestCount: guest.guestCount || 1,
              attending: guest.attending,
              message: guest.message || ''
            }));
          }
        })
        .catch(console.error)
        .finally(() => setIsLoadingGuest(false));
    }
  }, [inviteeId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch('/api/rsvp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(rsvpData)
      });

      const result = await response.json();
      
      if (result.success) {
        setSubmitted(true);
        if (guestData) {
          setGuestData({
            ...guestData,
            confirmed: true,
            attending: rsvpData.attending || false,
            guestCount: rsvpData.guestCount,
            message: rsvpData.message,
            rsvpDate: new Date().toISOString()
          });
        }
        setIsEditing(false);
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

  // If guest has already confirmed and we're not editing
  if (guestData?.confirmed && !isEditing && !submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-white rounded-lg shadow-xl p-8 max-w-2xl mx-auto"
      >
        <div className="text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring" }}
            className={`w-20 h-20 ${guestData.attending ? 'bg-green-100' : 'bg-gray-100'} rounded-full flex items-center justify-center mx-auto mb-6`}
          >
            <UserCheck className={`w-10 h-10 ${guestData.attending ? 'text-green-600' : 'text-gray-600'}`} />
          </motion.div>
          
          <h3 className="text-2xl font-serif text-gray-800 mb-4">
            ¡Tu confirmación ha sido recibida!
          </h3>
          
          <div className="bg-gray-50 rounded-lg p-6 mb-6 text-left">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Nombre:</span>
                <span className="font-semibold">{guestData.name}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Estado:</span>
                <span className={`font-semibold ${guestData.attending ? 'text-green-600' : 'text-red-600'}`}>
                  {guestData.attending ? '✓ Asistirá' : '✗ No asistirá'}
                </span>
              </div>
              {guestData.attending && (
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Número de personas:</span>
                  <span className="font-semibold">{guestData.guestCount || 1}</span>
                </div>
              )}
              {guestData.rsvpDate && (
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Fecha de confirmación:</span>
                  <span className="text-sm">
                    {format(new Date(guestData.rsvpDate), "d 'de' MMMM, yyyy", { locale: es })}
                  </span>
                </div>
              )}
              {guestData.message && (
                <div className="pt-3 border-t">
                  <span className="text-gray-600 block mb-1">Tu mensaje:</span>
                  <p className="text-gray-800 italic">{guestData.message}</p>
                </div>
              )}
            </div>
          </div>

          <button
            onClick={() => setIsEditing(true)}
            className="text-gold-600 hover:text-gold-700 font-semibold"
          >
            ¿Necesitas actualizar tu confirmación?
          </button>
        </div>
      </motion.div>
    );
  }

  // Show thank you message after submission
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
            ? `¡Esperamos celebrar con ${rsvpData.guestCount > 1 ? 'ustedes' : 'contigo'}!` 
            : "Te extrañaremos en nuestro día especial."}
        </p>
      </motion.div>
    );
  }

  // Show loading state while fetching guest data
  if (isLoadingGuest) {
    return (
      <div className="bg-white rounded-lg shadow-xl p-8 max-w-2xl mx-auto flex justify-center">
        <LoadingSpinner size="medium" text="Cargando información..." />
      </div>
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
        <h3 className="text-3xl font-serif text-gray-800 mb-2">
          {isEditing ? 'Actualizar Confirmación' : 'Confirmación de Asistencia'}
        </h3>
        <p className="text-gray-600">
          {isEditing ? 'Actualiza tu información' : 'Por favor confírmanos tu asistencia'}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Name Field - Only required field */}
        <div>
          <label className="block text-gray-700 mb-2 font-semibold">
            Tu Nombre *
          </label>
          <input
            type="text"
            required
            value={rsvpData.name}
            onChange={(e) => setRsvpData({...rsvpData, name: e.target.value})}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent text-lg"
            placeholder="Ingresa tu nombre completo"
            disabled={!!inviteeId}
          />
        </div>

        {/* Attendance Selection */}
        <div>
          <label className="block text-gray-700 mb-4 font-semibold">¿Asistirás a nuestra boda? *</label>
          <div className="grid grid-cols-2 gap-4">
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setRsvpData({...rsvpData, attending: true})}
              className={`py-4 px-6 rounded-lg border-2 transition-all font-semibold text-lg ${
                rsvpData.attending === true
                  ? 'border-gold-500 bg-gold-50 text-gold-700'
                  : 'border-gray-300 hover:border-gray-400'
              }`}
            >
              ✓ Sí, Asistiré
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setRsvpData({...rsvpData, attending: false, guestCount: 0})}
              className={`py-4 px-6 rounded-lg border-2 transition-all font-semibold text-lg ${
                rsvpData.attending === false
                  ? 'border-gray-500 bg-gray-50 text-gray-700'
                  : 'border-gray-300 hover:border-gray-400'
              }`}
            >
              ✗ No Podré Asistir
            </motion.button>
          </div>
        </div>

        {/* Guest Count - Only shown if attending */}
        <AnimatePresence>
          {rsvpData.attending === true && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
            >
              <label className="flex items-center space-x-2 text-gray-700 mb-3 font-semibold">
                <Users className="w-5 h-5" />
                <span>¿Cuántas personas asistirán?</span>
              </label>
              <div className="flex items-center space-x-4">
                <button
                  type="button"
                  onClick={() => setRsvpData({...rsvpData, guestCount: Math.max(1, rsvpData.guestCount - 1)})}
                  className="w-12 h-12 rounded-full border-2 border-gray-300 hover:border-gold-500 flex items-center justify-center text-xl font-semibold transition-colors"
                >
                  -
                </button>
                <div className="text-3xl font-bold text-gray-800 w-16 text-center">
                  {rsvpData.guestCount}
                </div>
                <button
                  type="button"
                  onClick={() => setRsvpData({...rsvpData, guestCount: Math.min(guestData?.maxGuests || 2, rsvpData.guestCount + 1)})}
                  className="w-12 h-12 rounded-full border-2 border-gray-300 hover:border-gold-500 flex items-center justify-center text-xl font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={rsvpData.guestCount >= (guestData?.maxGuests || 2)}
                >
                  +
                </button>
              </div>
              <p className="text-sm text-gray-500 mt-2">
                {rsvpData.guestCount === 1 
                  ? 'Solo tú' 
                  : `Tú y ${rsvpData.guestCount - 1} acompañante${rsvpData.guestCount > 2 ? 's' : ''}`}
              </p>
              {(guestData?.maxGuests || 2) > 1 && (
                <p className="text-xs text-gray-400 mt-1">
                  Máximo {guestData?.maxGuests || 2} persona{(guestData?.maxGuests || 2) > 1 ? 's' : ''} permitida{(guestData?.maxGuests || 2) > 1 ? 's' : ''}
                </p>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Optional Message */}
        <div>
          <label className="flex items-center space-x-2 text-gray-700 mb-2">
            <MessageSquare className="w-4 h-4" />
            <span>Mensaje para los Novios (Opcional)</span>
          </label>
          <textarea
            value={rsvpData.message}
            onChange={(e) => setRsvpData({...rsvpData, message: e.target.value})}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent resize-none"
            rows={3}
            placeholder="Comparte tus buenos deseos..."
          />
        </div>

        <div className="flex space-x-4">
          {isEditing && (
            <button
              type="button"
              onClick={() => {
                setIsEditing(false);
                // Reset to original data
                if (guestData) {
                  setRsvpData({
                    guestId: guestData.id,
                    name: guestData.name,
                    attending: guestData.attending || null,
                    guestCount: guestData.guestCount || 1,
                    message: guestData.message || ''
                  });
                }
              }}
              className="flex-1 px-6 py-4 text-gray-600 hover:text-gray-800 font-semibold"
            >
              Cancelar
            </button>
          )}
          
          {/* Submit Button */}
          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            disabled={rsvpData.attending === null || isLoading}
            className="flex-1 bg-gold-500 text-white py-4 rounded-lg font-semibold text-lg hover:bg-gold-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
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
            isEditing ? 'Actualizar Confirmación' : 'Enviar Confirmación'
          )}
          </motion.button>
        </div>
      </form>
    </motion.div>
  );
};

export default SimpleRSVP;