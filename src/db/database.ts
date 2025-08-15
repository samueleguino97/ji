import { Database } from "bun:sqlite";
import { readFileSync } from "fs";
import { join } from "path";

// Initialize database
const db = new Database("wedding.db");
db.exec("PRAGMA journal_mode = WAL");

// Run initialization script
const initSQL = readFileSync(join(import.meta.dir, "init.sql"), "utf-8");
db.exec(initSQL);

// Helper to convert SQLite boolean values
const convertGuest = (guest: any) => {
  if (!guest) return null;
  return {
    ...guest,
    invitation_sent: !!guest.invitation_sent,
    confirmed: !!guest.confirmed,
    attending: guest.attending === null ? null : !!guest.attending,
    max_guests: guest.max_guests,
    guest_count: guest.guest_count,
    // Map snake_case to camelCase
    invitationSent: !!guest.invitation_sent,
    maxGuests: guest.max_guests,
    guestCount: guest.guest_count,
    rsvpDate: guest.rsvp_date
  };
};

// Guest operations
export const guestDb = {
  // Get all guests
  getAll: () => {
    const guests = db.prepare("SELECT * FROM guests ORDER BY name").all();
    return guests.map(convertGuest);
  },

  // Get single guest
  getById: (id: string) => {
    const guest = db.prepare("SELECT * FROM guests WHERE id = ?").get(id);
    return convertGuest(guest);
  },

  // Create new guest
  create: (guest: any) => {
    const id = `guest_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const stmt = db.prepare(`
      INSERT INTO guests (id, name, email, phone, max_guests, invitation_sent, confirmed)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);
    
    stmt.run(
      id,
      guest.name,
      guest.email || null,
      guest.phone || null,
      guest.maxGuests || 2,
      false,
      false
    );
    
    return convertGuest(db.prepare("SELECT * FROM guests WHERE id = ?").get(id));
  },

  // Update guest
  update: (id: string, updates: any) => {
    const guest = guestDb.getById(id);
    if (!guest) return null;

    const fields = [];
    const values = [];
    
    if (updates.name !== undefined) {
      fields.push("name = ?");
      values.push(updates.name);
    }
    if (updates.email !== undefined) {
      fields.push("email = ?");
      values.push(updates.email);
    }
    if (updates.phone !== undefined) {
      fields.push("phone = ?");
      values.push(updates.phone);
    }
    if (updates.maxGuests !== undefined) {
      fields.push("max_guests = ?");
      values.push(updates.maxGuests);
    }
    if (updates.invitationSent !== undefined) {
      fields.push("invitation_sent = ?");
      values.push(updates.invitationSent ? 1 : 0);
    }
    if (updates.confirmed !== undefined) {
      fields.push("confirmed = ?");
      values.push(updates.confirmed ? 1 : 0);
    }
    if (updates.attending !== undefined) {
      fields.push("attending = ?");
      values.push(updates.attending ? 1 : 0);
    }
    if (updates.guestCount !== undefined) {
      fields.push("guest_count = ?");
      values.push(updates.guestCount);
    }
    if (updates.message !== undefined) {
      fields.push("message = ?");
      values.push(updates.message);
    }
    if (updates.rsvpDate !== undefined) {
      fields.push("rsvp_date = ?");
      values.push(updates.rsvpDate);
    }
    
    if (fields.length > 0) {
      fields.push("updated_at = CURRENT_TIMESTAMP");
      values.push(id);
      
      const stmt = db.prepare(`
        UPDATE guests 
        SET ${fields.join(", ")}
        WHERE id = ?
      `);
      stmt.run(...values);
    }
    
    return convertGuest(db.prepare("SELECT * FROM guests WHERE id = ?").get(id));
  },

  // Delete guest
  delete: (id: string) => {
    const guest = convertGuest(db.prepare("SELECT * FROM guests WHERE id = ?").get(id));
    if (!guest) return null;
    
    db.prepare("DELETE FROM guests WHERE id = ?").run(id);
    return guest;
  },

  // RSVP for a guest
  rsvp: (rsvpData: any) => {
    let guest = null;
    
    // Try to find by ID first
    if (rsvpData.guestId) {
      guest = guestDb.getById(rsvpData.guestId);
    }
    
    // If not found by ID, try by name (for guests without invitation link)
    if (!guest && rsvpData.name) {
      // Create a new guest entry
      guest = guestDb.create({
        name: rsvpData.name,
        email: rsvpData.email,
        phone: rsvpData.phone
      });
    }
    
    if (guest) {
      // Update with RSVP data
      return guestDb.update(guest.id, {
        confirmed: true,
        attending: rsvpData.attending,
        guestCount: rsvpData.guestCount || 1,
        message: rsvpData.message,
        rsvpDate: new Date().toISOString()
      });
    }
    
    return null;
  }
};

// Wedding config operations
export const configDb = {
  // Get wedding config
  get: () => {
    const result = db.prepare("SELECT config FROM wedding_config WHERE id = 1").get() as any;
    return result ? JSON.parse(result.config) : null;
  },

  // Update wedding config
  update: (config: any) => {
    const stmt = db.prepare(`
      UPDATE wedding_config 
      SET config = ?, updated_at = CURRENT_TIMESTAMP 
      WHERE id = 1
    `);
    stmt.run(JSON.stringify(config));
    return config;
  }
};

// Helper to convert SQLite gift values
const convertGift = (gift: any) => {
  if (!gift) return null;
  return {
    ...gift,
    purchased: !!gift.purchased,
  };
};

// Gift operations
export const giftDb = {
  // Get all gifts
  getAll: () => {
    const gifts = db.prepare("SELECT * FROM gifts ORDER BY priority DESC, name").all();
    return gifts.map(convertGift);
  },

  // Get gifts by category
  getByCategory: (category: string) => {
    const gifts = db.prepare("SELECT * FROM gifts WHERE category = ? ORDER BY priority DESC, name").all(category);
    return gifts.map(convertGift);
  },

  // Get single gift
  getById: (id: string) => {
    const gift = db.prepare("SELECT * FROM gifts WHERE id = ?").get(id);
    return convertGift(gift);
  },

  // Create new gift
  create: (gift: any) => {
    const id = `gift_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const stmt = db.prepare(`
      INSERT INTO gifts (id, name, description, image, price, priority, category, purchased, purchaser)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    
    stmt.run(
      id,
      gift.name,
      gift.description || null,
      gift.image || null,
      gift.price || null,
      gift.priority || 'medium',
      gift.category || 'hogar',
      false,
      null
    );
    
    return convertGift(db.prepare("SELECT * FROM gifts WHERE id = ?").get(id));
  },

  // Update gift
  update: (id: string, updates: any) => {
    const gift = giftDb.getById(id);
    if (!gift) return null;

    const fields = [];
    const values = [];
    
    if (updates.name !== undefined) {
      fields.push("name = ?");
      values.push(updates.name);
    }
    if (updates.description !== undefined) {
      fields.push("description = ?");
      values.push(updates.description);
    }
    if (updates.image !== undefined) {
      fields.push("image = ?");
      values.push(updates.image);
    }
    if (updates.price !== undefined) {
      fields.push("price = ?");
      values.push(updates.price);
    }
    if (updates.priority !== undefined) {
      fields.push("priority = ?");
      values.push(updates.priority);
    }
    if (updates.category !== undefined) {
      fields.push("category = ?");
      values.push(updates.category);
    }
    if (updates.purchased !== undefined) {
      fields.push("purchased = ?");
      values.push(updates.purchased ? 1 : 0);
    }
    if (updates.purchaser !== undefined) {
      fields.push("purchaser = ?");
      values.push(updates.purchaser);
    }
    
    if (fields.length > 0) {
      fields.push("updated_at = CURRENT_TIMESTAMP");
      values.push(id);
      
      const stmt = db.prepare(`
        UPDATE gifts 
        SET ${fields.join(", ")}
        WHERE id = ?
      `);
      stmt.run(...values);
    }
    
    return convertGift(db.prepare("SELECT * FROM gifts WHERE id = ?").get(id));
  },

  // Delete gift
  delete: (id: string) => {
    const gift = convertGift(db.prepare("SELECT * FROM gifts WHERE id = ?").get(id));
    if (!gift) return null;
    
    db.prepare("DELETE FROM gifts WHERE id = ?").run(id);
    return gift;
  },

  // Purchase/reserve a gift
  purchase: (id: string, purchaser: string) => {
    return giftDb.update(id, {
      purchased: true,
      purchaser: purchaser
    });
  }
};

// Auth operations (simple password check)
export const authDb = {
  checkPassword: (password: string) => {
    // In production, use proper hashing
    return password === "wedding2024";
  }
};

export default db;