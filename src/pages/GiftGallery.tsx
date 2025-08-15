import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  Gift,
  ArrowLeft,
  Share2,
  Star,
  Sparkles,
  Flower,
  ShoppingBag,
} from "lucide-react";

interface GiftItem {
  id: string;
  name: string;
  description: string;
  image: string;
  price?: string;
  priority: "high" | "medium" | "low";
  category: string;
  purchased: boolean;
  purchaser?: string;
}

interface GiftGalleryProps {
  onBack?: () => void;
}

const GiftGallery: React.FC<GiftGalleryProps> = ({ onBack }) => {
  const [gifts, setGifts] = useState<GiftItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchGifts();
  }, []);

  const fetchGifts = async () => {
    try {
      setIsLoading(true);
      const response = await fetch("/api/gifts");
      if (!response.ok) throw new Error("Failed to fetch gifts");
      const data = await response.json();
      setGifts(data);
    } catch (error) {
      console.error("Error fetching gifts:", error);
      setError("Error al cargar los regalos");
    } finally {
      setIsLoading(false);
    }
  };

  const categories = [
    { id: "all", name: "Todos", icon: Gift },
    { id: "hogar", name: "Hogar", icon: Heart },
    { id: "cocina", name: "Cocina", icon: Sparkles },
    { id: "decoracion", name: "Decoración", icon: Flower },
    { id: "experiencias", name: "Experiencias", icon: Star },
  ];

  const filteredGifts = gifts.filter(
    (gift) => selectedCategory === "all" || gift.category === selectedCategory,
  );

  const handlePurchaseGift = async (giftId: string) => {
    const purchaser = prompt(
      "Ingresa tu nombre para reservar este regalo:",
    )?.trim();

    if (!purchaser) return;

    try {
      const response = await fetch(`/api/gifts/${giftId}/purchase`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ purchaser }),
      });

      if (response.ok) {
        setGifts(
          gifts.map((gift) =>
            gift.id === giftId
              ? { ...gift, purchased: true, purchaser }
              : gift,
          ),
        );
        alert("¡Gracias por tu regalo! Se ha reservado exitosamente.");
      }
    } catch (error) {
      console.error("Error purchasing gift:", error);
      alert("Error al reservar el regalo. Inténtalo de nuevo.");
    }
  };

  const shareGiftGallery = () => {
    if (navigator.share) {
      navigator.share({
        title: "Mesa de Regalos",
        text: "Mira nuestra galería de regalos deseados",
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("¡Link copiado al portapapeles!");
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800 border-red-200";
      case "medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "low":
        return "bg-green-100 text-green-800 border-green-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getPriorityText = (priority: string) => {
    switch (priority) {
      case "high":
        return "Alta prioridad";
      case "medium":
        return "Media prioridad";
      case "low":
        return "Baja prioridad";
      default:
        return "";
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
      className="min-h-screen bg-white"
      style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
    >
      {/* Header */}
      <motion.section
        className="relative bg-gradient-to-b from-sage-50/50 to-white py-12 md:py-20 px-6"
        {...fadeInUp}
      >
        <div className="max-w-4xl mx-auto text-center">
          {onBack && (
            <motion.button
              onClick={onBack}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="absolute top-6 left-6 flex items-center space-x-2 text-sage-600 hover:text-sage-700"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Volver</span>
            </motion.button>
          )}

          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.6, type: "spring" }}
            className="inline-block mb-6"
          >
            <Gift className="w-12 h-12 md:w-16 md:h-16 text-sage-500" />
          </motion.div>

          <motion.h1
            className="text-4xl md:text-5xl lg:text-6xl mb-4 text-gray-800"
            style={{ fontFamily: "Snell Roundhand, cursive" }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Galería de Regalos
          </motion.h1>

          <motion.p
            className="text-lg md:text-xl text-gray-600 mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Aquí encontrarás todo lo que soñamos para nuestro nuevo hogar
          </motion.p>

          <motion.p
            className="text-sage-600 font-medium mb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            Tu presencia es el mejor regalo, pero si deseas obsequiarnos algo,
            <br />
            estas son nuestras sugerencias con mucho amor
          </motion.p>

          <motion.div
            className="bg-white border-2 border-sage-200 rounded-2xl p-6 mb-8 max-w-3xl mx-auto shadow-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            style={{
              background: "linear-gradient(135deg, #ffffff 0%, #f8fdf7 100%)",
            }}
          >
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-14 h-14 bg-sage-100 border-2 border-sage-300 rounded-full mb-4 shadow-lg">
                <Heart className="w-7 h-7 text-sage-600" />
              </div>
              <h4 className="text-sage-800 font-semibold text-xl mb-3 flex items-center justify-center gap-3">
                <span className="text-2xl">✨</span>
                <span>Consejo Especial</span>
                <span className="text-2xl">✨</span>
              </h4>
              <p className="text-gray-700 text-base leading-relaxed max-w-2xl mx-auto mb-4">
                Para evitar regalos duplicados y ayudar a otros invitados, te sugerimos 
                <strong className="text-sage-700"> reservar tu regalo</strong> haciendo clic en:
              </p>
              <div className="inline-block bg-sage-100 border-2 border-sage-400 text-sage-700 px-6 py-3 rounded-full text-sm font-medium shadow-lg mb-4 transform hover:scale-105 transition-all">
                <Gift className="inline w-4 h-4 mr-2 text-sage-600" />
                "Quiero regalarlo"
              </div>
              <p className="text-sage-600 text-sm italic">
                De esta manera, otros invitados sabrán que ya está apartado 💝
              </p>
            </div>
          </motion.div>

          <motion.button
            onClick={shareGiftGallery}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center space-x-2 bg-sage-500 text-white px-6 py-3 rounded-full hover:bg-sage-600 transition-colors"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <Share2 className="w-4 h-4" />
            <span>Compartir</span>
          </motion.button>
        </div>
      </motion.section>

      {/* Categories Filter */}
      <section className="py-8 px-6 bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="flex flex-wrap justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <motion.button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all ${
                    selectedCategory === category.id
                      ? "bg-sage-500 text-white shadow-lg"
                      : "bg-gray-100 text-gray-700 hover:bg-sage-100"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{category.name}</span>
                </motion.button>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Gift Grid */}
      <section className="py-12 md:py-20 px-6">
        <div className="max-w-6xl mx-auto">
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className="bg-gray-200 rounded-2xl h-96 animate-pulse"
                />
              ))}
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <p className="text-red-600 mb-4">{error}</p>
              <button
                onClick={fetchGifts}
                className="bg-sage-500 text-white px-6 py-3 rounded-full hover:bg-sage-600"
              >
                Reintentar
              </button>
            </div>
          ) : filteredGifts.length === 0 ? (
            <motion.div
              className="text-center py-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <Gift className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">
                No hay regalos en esta categoría aún
              </p>
            </motion.div>
          ) : (
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <AnimatePresence>
                {filteredGifts.map((gift, index) => (
                  <motion.div
                    key={gift.id}
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -50 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ y: -5 }}
                    className={`bg-white rounded-2xl shadow-lg overflow-hidden transition-all ${
                      gift.purchased ? "opacity-75" : ""
                    }`}
                  >
                    {/* Gift Image */}
                    <div className="relative h-64 overflow-hidden">
                      <img
                        src={gift.image}
                        alt={gift.name}
                        className={`w-full h-full object-cover transition-all duration-300 ${
                          gift.purchased ? "blur-xs" : ""
                        }`}
                      />
                      
                      {/* Priority Badge */}
                      {gift.priority !== "low" && (
                        <div className="absolute top-3 right-3">
                          <span
                            className={`px-2 py-1 text-xs font-medium rounded-full border ${getPriorityColor(gift.priority)}`}
                          >
                            {getPriorityText(gift.priority)}
                          </span>
                        </div>
                      )}

                      {/* Reserved Badge */}
                      {gift.purchased && (
                        <div className="absolute top-3 left-3">
                          <div className="bg-green-500/90 backdrop-blur-sm rounded-full p-2 shadow-lg">
                            <ShoppingBag className="w-4 h-4 text-white" />
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Gift Details */}
                    <div className="p-6">
                      <h3 className="text-xl font-semibold text-gray-800 mb-2">
                        {gift.name}
                      </h3>
                      
                      <p className="text-gray-600 mb-4 line-clamp-2">
                        {gift.description}
                      </p>

                      <div className="flex items-center justify-between mb-4">
                        {gift.price && (
                          <span className="text-lg font-semibold text-sage-600">
                            {gift.price}
                          </span>
                        )}
                        <span className="text-sm text-gray-500 capitalize">
                          {gift.category}
                        </span>
                      </div>

                      {gift.purchased ? (
                        <div className="text-center py-3">
                          <p className="text-green-600 font-medium mb-1">
                            ¡Ya reservado!
                          </p>
                          <p className="text-sm text-gray-500">
                            Por: {gift.purchaser}
                          </p>
                        </div>
                      ) : (
                        <motion.button
                          onClick={() => handlePurchaseGift(gift.id)}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="w-full bg-sage-500 text-white py-3 rounded-full font-medium hover:bg-sage-600 transition-colors"
                        >
                          Quiero regalarlo
                        </motion.button>
                      )}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>

      {/* Beautiful Footer */}
      <footer className="py-16 bg-gradient-to-b from-sage-50/30 to-white">
        <div className="text-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Heart className="w-8 h-8 text-sage-400 mx-auto mb-4" />
            
            <p className="text-xl text-gray-700 mb-4">
              ¡Gracias por hacer nuestros sueños realidad!
            </p>
            
            <p className="text-sage-600 italic">
              Con amor, los futuros esposos
            </p>
          </motion.div>
        </div>
      </footer>

      {/* Custom Sage Colors Styles */}
      <style jsx global>{`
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
        .text-sage-800 {
          color: #5a6954;
        }
        .bg-sage-50 {
          background-color: #f5f7f3;
        }
        .bg-sage-100 {
          background-color: #e8ece4;
        }
        .bg-sage-500 {
          background-color: #8b9b7e;
        }
        .bg-sage-600 {
          background-color: #7a8a6e;
        }
        .border-sage-200 {
          border-color: #d1d9cc;
        }
        .border-sage-300 {
          border-color: #b8c4b0;
        }
        .border-sage-400 {
          border-color: #a4b396;
        }
        .from-sage-500 {
          --tw-gradient-from: #8b9b7e;
        }
        .to-sage-600 {
          --tw-gradient-to: #7a8a6e;
        }
        .hover\\:bg-sage-100:hover {
          background-color: #e8ece4;
        }
        .hover\\:bg-sage-600:hover {
          background-color: #7a8a6e;
        }
        .from-sage-50 {
          --tw-gradient-from: #f5f7f3;
        }
        .bg-amber-50 {
          background-color: #fffbeb;
        }
        .bg-amber-100 {
          background-color: #fef3c7;
        }
        .from-amber-50 {
          --tw-gradient-from: #fffbeb;
        }
        .to-yellow-50 {
          --tw-gradient-to: #fefce8;
        }
        .border-amber-200 {
          border-color: #fde68a;
        }
        .text-amber-600 {
          color: #d97706;
        }
        .text-amber-700 {
          color: #b45309;
        }
        .text-amber-800 {
          color: #92400e;
        }
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
};

export default GiftGallery;