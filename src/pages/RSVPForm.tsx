import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Check, User, Users, Mail, Phone, Utensils, MessageSquare } from 'lucide-react';
import weddingConfig from '../weddingConfig.json';

interface Guest {
  id: string;
  name: string;
  email: string;
  phone: string;
  attending: boolean | null;
  mealChoice: string;
  plusOneName?: string;
  plusOneMeal?: string;
  dietaryRestrictions: string;
  message: string;
}

const RSVPForm: React.FC = () => {
  const [guest, setGuest] = useState<Guest>({
    id: Date.now().toString(),
    name: '',
    email: '',
    phone: '',
    attending: null,
    mealChoice: '',
    plusOneName: '',
    plusOneMeal: '',
    dietaryRestrictions: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [step, setStep] = useState(1);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Save to localStorage for now (in production, this would be an API call)
    const existingRSVPs = JSON.parse(localStorage.getItem('weddingRSVPs') || '[]');
    existingRSVPs.push(guest);
    localStorage.setItem('weddingRSVPs', JSON.stringify(existingRSVPs));
    
    setSubmitted(true);
  };

  const updateGuest = (field: keyof Guest, value: any) => {
    setGuest(prev => ({ ...prev, [field]: value }));
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-rose-50 to-white flex items-center justify-center px-4">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white rounded-lg shadow-2xl p-8 max-w-md w-full text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", delay: 0.2 }}
            className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <Check className="w-10 h-10 text-green-600" />
          </motion.div>
          <h2 className="text-3xl font-serif text-gray-800 mb-4">Thank You!</h2>
          <p className="text-gray-600 mb-6">
            Your RSVP has been received. We look forward to celebrating with you!
          </p>
          <button
            onClick={() => window.location.href = '/'}
            className="text-gold-600 hover:text-gold-700 font-semibold"
          >
            ← Back to Invitation
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-rose-50 to-white py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <button
            onClick={() => window.location.href = '/'}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Invitation</span>
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-lg shadow-2xl overflow-hidden"
        >
          <div className="bg-gradient-to-r from-gold-400 to-gold-600 p-6 text-white">
            <h1 className="text-3xl font-serif text-center">RSVP</h1>
            <p className="text-center mt-2 text-gold-100">
              {weddingConfig.couple.bride.name.split(' ')[0]} & {weddingConfig.couple.groom.name.split(' ')[0]}'s Wedding
            </p>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-gray-200 h-1">
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: `${(step / 3) * 100}%` }}
              className="h-full bg-gold-500"
            />
          </div>

          <form onSubmit={handleSubmit} className="p-8">
            {/* Step 1: Basic Info */}
            {step === 1 && (
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <h2 className="text-2xl font-serif text-gray-800 mb-6">Your Information</h2>
                
                <div>
                  <label className="flex items-center space-x-2 text-gray-700 mb-2">
                    <User className="w-4 h-4" />
                    <span>Full Name *</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={guest.name}
                    onChange={(e) => updateGuest('name', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label className="flex items-center space-x-2 text-gray-700 mb-2">
                    <Mail className="w-4 h-4" />
                    <span>Email *</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={guest.email}
                    onChange={(e) => updateGuest('email', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label className="flex items-center space-x-2 text-gray-700 mb-2">
                    <Phone className="w-4 h-4" />
                    <span>Phone Number</span>
                  </label>
                  <input
                    type="tel"
                    value={guest.phone}
                    onChange={(e) => updateGuest('phone', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                    placeholder="(555) 123-4567"
                  />
                </div>

                <div>
                  <label className="text-gray-700 mb-4 block">Will you be attending? *</label>
                  <div className="grid grid-cols-2 gap-4">
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => updateGuest('attending', true)}
                      className={`py-3 rounded-lg border-2 transition-all ${
                        guest.attending === true
                          ? 'border-gold-500 bg-gold-50 text-gold-700'
                          : 'border-gray-300 hover:border-gray-400'
                      }`}
                    >
                      Yes, I'll be there!
                    </motion.button>
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => updateGuest('attending', false)}
                      className={`py-3 rounded-lg border-2 transition-all ${
                        guest.attending === false
                          ? 'border-gray-500 bg-gray-50 text-gray-700'
                          : 'border-gray-300 hover:border-gray-400'
                      }`}
                    >
                      Sorry, can't make it
                    </motion.button>
                  </div>
                </div>

                <div className="flex justify-end">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setStep(2)}
                    disabled={guest.attending === null}
                    className="bg-gold-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gold-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Next →
                  </motion.button>
                </div>
              </motion.div>
            )}

            {/* Step 2: Meal & Plus One */}
            {step === 2 && guest.attending && (
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <h2 className="text-2xl font-serif text-gray-800 mb-6">Meal Selection</h2>
                
                <div>
                  <label className="flex items-center space-x-2 text-gray-700 mb-3">
                    <Utensils className="w-4 h-4" />
                    <span>Your Meal Choice *</span>
                  </label>
                  <div className="space-y-2">
                    {weddingConfig.rsvp.mealOptions.map((meal, index) => (
                      <motion.label
                        key={index}
                        whileHover={{ scale: 1.02 }}
                        className={`block p-4 border-2 rounded-lg cursor-pointer transition-all ${
                          guest.mealChoice === meal
                            ? 'border-gold-500 bg-gold-50'
                            : 'border-gray-300 hover:border-gray-400'
                        }`}
                      >
                        <input
                          type="radio"
                          name="meal"
                          value={meal}
                          checked={guest.mealChoice === meal}
                          onChange={(e) => updateGuest('mealChoice', e.target.value)}
                          className="sr-only"
                        />
                        <span className="text-gray-700">{meal}</span>
                      </motion.label>
                    ))}
                  </div>
                </div>

                {weddingConfig.rsvp.allowPlusOne && (
                  <div>
                    <label className="flex items-center space-x-2 text-gray-700 mb-2">
                      <Users className="w-4 h-4" />
                      <span>Plus One Name (Optional)</span>
                    </label>
                    <input
                      type="text"
                      value={guest.plusOneName}
                      onChange={(e) => updateGuest('plusOneName', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                      placeholder="Guest name"
                    />
                  </div>
                )}

                {guest.plusOneName && (
                  <div>
                    <label className="text-gray-700 mb-3 block">Plus One Meal Choice</label>
                    <div className="space-y-2">
                      {weddingConfig.rsvp.mealOptions.map((meal, index) => (
                        <motion.label
                          key={index}
                          whileHover={{ scale: 1.02 }}
                          className={`block p-4 border-2 rounded-lg cursor-pointer transition-all ${
                            guest.plusOneMeal === meal
                              ? 'border-gold-500 bg-gold-50'
                              : 'border-gray-300 hover:border-gray-400'
                          }`}
                        >
                          <input
                            type="radio"
                            name="plusOneMeal"
                            value={meal}
                            checked={guest.plusOneMeal === meal}
                            onChange={(e) => updateGuest('plusOneMeal', e.target.value)}
                            className="sr-only"
                          />
                          <span className="text-gray-700">{meal}</span>
                        </motion.label>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex justify-between">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setStep(1)}
                    className="text-gray-600 hover:text-gray-800 font-semibold"
                  >
                    ← Back
                  </motion.button>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setStep(3)}
                    disabled={!guest.mealChoice}
                    className="bg-gold-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gold-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Next →
                  </motion.button>
                </div>
              </motion.div>
            )}

            {/* Step 3: Additional Info */}
            {step === 3 && (
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <h2 className="text-2xl font-serif text-gray-800 mb-6">Additional Information</h2>
                
                <div>
                  <label className="text-gray-700 mb-2 block">Dietary Restrictions or Allergies</label>
                  <textarea
                    value={guest.dietaryRestrictions}
                    onChange={(e) => updateGuest('dietaryRestrictions', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                    rows={3}
                    placeholder="Please let us know of any dietary needs..."
                  />
                </div>

                <div>
                  <label className="flex items-center space-x-2 text-gray-700 mb-2">
                    <MessageSquare className="w-4 h-4" />
                    <span>Message for the Couple</span>
                  </label>
                  <textarea
                    value={guest.message}
                    onChange={(e) => updateGuest('message', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                    rows={4}
                    placeholder="Share your wishes or a special message..."
                  />
                </div>

                <div className="flex justify-between">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setStep(guest.attending ? 2 : 1)}
                    className="text-gray-600 hover:text-gray-800 font-semibold"
                  >
                    ← Back
                  </motion.button>
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
                  >
                    Submit RSVP
                  </motion.button>
                </div>
              </motion.div>
            )}

            {/* Step 2 for not attending */}
            {step === 2 && guest.attending === false && (
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <h2 className="text-2xl font-serif text-gray-800 mb-6">We'll Miss You!</h2>
                
                <p className="text-gray-600">
                  We're sorry you won't be able to join us. If you'd like to leave a message for the couple, please feel free to do so below.
                </p>

                <div>
                  <label className="flex items-center space-x-2 text-gray-700 mb-2">
                    <MessageSquare className="w-4 h-4" />
                    <span>Message for the Couple</span>
                  </label>
                  <textarea
                    value={guest.message}
                    onChange={(e) => updateGuest('message', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                    rows={4}
                    placeholder="Share your wishes or a special message..."
                  />
                </div>

                <div className="flex justify-between">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setStep(1)}
                    className="text-gray-600 hover:text-gray-800 font-semibold"
                  >
                    ← Back
                  </motion.button>
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-gold-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-gold-600 transition-colors"
                  >
                    Submit RSVP
                  </motion.button>
                </div>
              </motion.div>
            )}
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default RSVPForm;