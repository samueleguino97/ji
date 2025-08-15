-- Create guests table
CREATE TABLE IF NOT EXISTS guests (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT,
    phone TEXT,
    max_guests INTEGER DEFAULT 2,
    invitation_sent BOOLEAN DEFAULT 0,
    confirmed BOOLEAN DEFAULT 0,
    attending BOOLEAN,
    guest_count INTEGER,
    message TEXT,
    rsvp_date DATETIME,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Create wedding_config table
CREATE TABLE IF NOT EXISTS wedding_config (
    id INTEGER PRIMARY KEY DEFAULT 1,
    config JSON NOT NULL,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Create admin_auth table
CREATE TABLE IF NOT EXISTS admin_auth (
    id INTEGER PRIMARY KEY DEFAULT 1,
    password_hash TEXT NOT NULL,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Create gifts table
CREATE TABLE IF NOT EXISTS gifts (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    description TEXT,
    image TEXT,
    price TEXT,
    priority TEXT DEFAULT 'medium' CHECK (priority IN ('high', 'medium', 'low')),
    category TEXT DEFAULT 'hogar',
    purchased BOOLEAN DEFAULT 0,
    purchaser TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_guests_confirmed ON guests(confirmed);
CREATE INDEX IF NOT EXISTS idx_guests_attending ON guests(attending);
CREATE INDEX IF NOT EXISTS idx_gifts_category ON gifts(category);
CREATE INDEX IF NOT EXISTS idx_gifts_purchased ON gifts(purchased);
CREATE INDEX IF NOT EXISTS idx_gifts_priority ON gifts(priority);

-- Insert default wedding config if not exists
INSERT OR IGNORE INTO wedding_config (id, config) VALUES (1, json('{
  "couple": {
    "bride": {
      "name": "Sofía Martínez",
      "photo": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
      "parents": "Sr. y Sra. Roberto Martínez"
    },
    "groom": {
      "name": "Miguel Rodríguez",
      "photo": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
      "parents": "Sr. y Sra. David Rodríguez"
    },
    "couplePhoto": "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=1200"
  },
  "event": {
    "date": "2026-06-15",
    "time": "4:00 PM",
    "ceremony": {
      "venue": "Catedral de Santa María",
      "address": "Calle de la Catedral 1234, Ciudad de México, CDMX 06000",
      "mapLink": "https://maps.google.com/?q=Catedral+Santa+María+Ciudad+de+México",
      "time": "4:00 PM"
    },
    "reception": {
      "venue": "Salón Gran Fiesta",
      "address": "Avenida Celebración 5678, Ciudad de México, CDMX 06100",
      "mapLink": "https://maps.google.com/?q=Salón+Gran+Fiesta+Ciudad+de+México",
      "time": "6:30 PM"
    }
  },
  "story": {
    "howWeMet": "Nos conocimos en una cafetería del centro en una tarde lluviosa. Lo que comenzó compartiendo mesa por el lugar lleno, se convirtió en una conversación de tres horas sobre todo, desde sueños de viaje hasta libros favoritos.",
    "proposal": "En nuestro sendero favorito con vista al valle, Miguel se arrodilló justo cuando el sol se ponía. Fue el momento perfecto que nunca olvidaremos.",
    "timeline": [
      {
        "date": "2019-03-15",
        "title": "Primer Encuentro",
        "description": "Un encuentro casual en Café Central"
      },
      {
        "date": "2019-06-20",
        "title": "Primera Cita",
        "description": "Cena en nuestro restaurante italiano favorito"
      },
      {
        "date": "2021-12-24",
        "title": "La Propuesta",
        "description": "Un momento mágico en el mirador"
      }
    ]
  },
  "gallery": [
    "https://images.unsplash.com/photo-1519741497674-611481863552?w=800",
    "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800",
    "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800",
    "https://images.unsplash.com/photo-1522413452208-996ff3f3e740?w=800",
    "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800",
    "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800",
    "https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=800",
    "https://images.unsplash.com/photo-1460978812857-470ed1c77af0?w=800",
    "https://images.unsplash.com/photo-1529636798458-92182e662485?w=800",
    "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800",
    "https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=800",
    "https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=800"
  ],
  "details": {
    "dressCode": "Vestimenta Formal - Etiqueta Opcional",
    "accommodations": [
      {
        "name": "Hotel Gran Plaza",
        "address": "Paseo de la Reforma 500, CDMX 06600",
        "phone": "(55) 5555-1234",
        "bookingLink": "https://hotelgranplaza.com",
        "groupCode": "BODA-MARTINEZ-RODRIGUEZ"
      }
    ],
    "registry": [
      {
        "name": "Liverpool",
        "link": "https://mesaderegalos.liverpool.com.mx"
      },
      {
        "name": "El Palacio de Hierro",
        "link": "https://elpalaciodehierro.com/mesa-de-regalos"
      }
    ],
    "schedule": [
      {
        "time": "3:30 PM",
        "event": "Llegada de Invitados",
        "description": "Por favor lleguen temprano para encontrar sus asientos"
      },
      {
        "time": "4:00 PM",
        "event": "Inicio de la Ceremonia",
        "description": "Intercambio de votos en la Catedral de Santa María"
      },
      {
        "time": "5:00 PM",
        "event": "Hora del Cóctel",
        "description": "Bebidas y aperitivos en la terraza"
      },
      {
        "time": "6:30 PM",
        "event": "Recepción",
        "description": "Cena, baile y celebración"
      },
      {
        "time": "11:00 PM",
        "event": "Despedida",
        "description": "Despedida con bengalas para los novios"
      }
    ]
  },
  "rsvp": {
    "deadline": "2026-05-15",
    "email": "confirmacion@sofiaymiguel.com",
    "phone": "(55) 1234-5678",
    "allowPlusOne": true
  },
  "theme": {
    "primaryColor": "#D4AF37",
    "secondaryColor": "#2C3E50",
    "accentColor": "#F8E5E5",
    "fontPrimary": "Playfair Display",
    "fontSecondary": "Montserrat"
  },
  "weddingQuote": {
    "text": "El amor no consiste en mirarse el uno al otro, sino en mirar juntos en la misma dirección",
    "author": "Antoine de Saint-Exupéry"
  }
}'));