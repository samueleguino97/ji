import React, { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";

interface CountdownTimerDetailedProps {
  targetDate: string;
  className?: string;
}

const CountdownTimerDetailed: React.FC<CountdownTimerDetailedProps> = ({
  targetDate,
  className = "",
}) => {
  const [currentTime, setCurrentTime] = useState(new Date());

  // Real-time countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Memoize countdown calculation with real-time updates
  const countdown = useMemo(() => {
    const eventDate = new Date(targetDate);
    const now = currentTime;
    const timeDiff = eventDate.getTime() - now.getTime();

    if (timeDiff <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, isEventPassed: true };
    }

    const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeDiff % (1000 * 60)) / 1000);

    return { days, hours, minutes, seconds, isEventPassed: false };
  }, [targetDate, currentTime]);

  return (
    <div className={`inline-block bg-gradient-to-r from-sage-100 to-emerald-50 rounded-2xl p-6 md:p-8 shadow-xl ${className}`}>
      {countdown.isEventPassed ? (
        <div className="text-center">
          <p className="text-sage-700 text-sm md:text-base uppercase tracking-widest mb-2">
            ¡El gran día ha llegado!
          </p>
          <p className="text-2xl md:text-3xl font-bold text-sage-600">
            🎉 ¡Nos casamos hoy! 🎉
          </p>
        </div>
      ) : (
        <>
          <p className="text-sage-700 text-xs md:text-sm uppercase tracking-widest mb-4 text-center">
            Faltan
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            <motion.div 
              className="text-center"
              key={countdown.days}
              initial={{ scale: 1 }}
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 0.3 }}
            >
              <p className="text-2xl md:text-3xl font-bold text-sage-600">
                {countdown.days}
              </p>
              <p className="text-xs uppercase text-sage-500">
                Días
              </p>
            </motion.div>
            <motion.div 
              className="text-center"
              key={countdown.hours}
              initial={{ scale: 1 }}
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 0.3 }}
            >
              <p className="text-2xl md:text-3xl font-bold text-sage-600">
                {countdown.hours.toString().padStart(2, '0')}
              </p>
              <p className="text-xs uppercase text-sage-500">
                Horas
              </p>
            </motion.div>
            <motion.div 
              className="text-center"
              key={countdown.minutes}
              initial={{ scale: 1 }}
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 0.3 }}
            >
              <p className="text-2xl md:text-3xl font-bold text-sage-600">
                {countdown.minutes.toString().padStart(2, '0')}
              </p>
              <p className="text-xs uppercase text-sage-500">
                Minutos
              </p>
            </motion.div>
            <motion.div 
              className="text-center"
              key={countdown.seconds}
              initial={{ scale: 1 }}
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 0.3 }}
            >
              <p className="text-2xl md:text-3xl font-bold text-sage-600">
                {countdown.seconds.toString().padStart(2, '0')}
              </p>
              <p className="text-xs uppercase text-sage-500">
                Segundos
              </p>
            </motion.div>
          </div>
        </>
      )}
      
      {/* Custom Sage Colors Styles */}
      <style jsx>{`
        .text-sage-500 {
          color: #8b9b7e;
        }
        .text-sage-600 {
          color: #7a8a6e;
        }
        .text-sage-700 {
          color: #6a795f;
        }
        .bg-sage-100 {
          background-color: #e8ece4;
        }
        .from-sage-100 {
          --tw-gradient-from: #e8ece4;
        }
      `}</style>
    </div>
  );
};

export default CountdownTimerDetailed;