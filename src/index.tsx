import { serve } from "bun";
import index from "./index.html";
import { guestDb, configDb, authDb, giftDb } from "./db/database";
import { 
  uploadToR2, 
  deleteFromR2, 
  generateUniqueFilename, 
  extractKeyFromUrl,
  isR2Configured 
} from "./services/r2-storage";

const server = serve({
  routes: {
    // Guest Management APIs
    "/api/guests": {
      async GET(req) {
        try {
          const guests = guestDb.getAll();
          return Response.json(guests);
        } catch (error) {
          console.error("Error fetching guests:", error);
          return new Response("Internal Server Error", { status: 500 });
        }
      },
      async POST(req) {
        try {
          const guestData = await req.json();
          const guest = guestDb.create(guestData);
          return Response.json(guest);
        } catch (error) {
          console.error("Error creating guest:", error);
          return new Response("Internal Server Error", { status: 500 });
        }
      },
    },

    "/api/guests/:id": {
      async GET(req) {
        try {
          const guest = guestDb.getById(req.params.id);
          if (!guest) return new Response("Guest not found", { status: 404 });
          return Response.json(guest);
        } catch (error) {
          console.error("Error fetching guest:", error);
          return new Response("Internal Server Error", { status: 500 });
        }
      },
      async PUT(req) {
        try {
          const updates = await req.json();
          const guest = guestDb.update(req.params.id, updates);
          if (!guest) return new Response("Guest not found", { status: 404 });
          return Response.json(guest);
        } catch (error) {
          console.error("Error updating guest:", error);
          return new Response("Internal Server Error", { status: 500 });
        }
      },
      async DELETE(req) {
        try {
          const guest = guestDb.delete(req.params.id);
          if (!guest) return new Response("Guest not found", { status: 404 });
          return Response.json(guest);
        } catch (error) {
          console.error("Error deleting guest:", error);
          return new Response("Internal Server Error", { status: 500 });
        }
      },
    },

    // Wedding Config API
    "/api/wedding-config": {
      async GET(req) {
        try {
          const config = configDb.get();
          return Response.json(config || {});
        } catch (error) {
          console.error("Error fetching config:", error);
          return new Response("Internal Server Error", { status: 500 });
        }
      },
      async PUT(req) {
        try {
          const config = await req.json();
          const updated = configDb.update(config);
          return Response.json(updated);
        } catch (error) {
          console.error("Error updating config:", error);
          return new Response("Internal Server Error", { status: 500 });
        }
      },
    },

    // RSVP API
    "/api/rsvp": {
      async POST(req) {
        try {
          const rsvpData = await req.json();
          const guest = guestDb.rsvp(rsvpData);
          
          if (guest) {
            return Response.json({ success: true, guest });
          } else {
            return Response.json({ success: false, message: "Failed to save RSVP" }, { status: 400 });
          }
        } catch (error) {
          console.error("Error processing RSVP:", error);
          return Response.json({ success: false, message: "Internal Server Error" }, { status: 500 });
        }
      },
    },

    // Admin Auth API
    "/api/admin/login": {
      async POST(req) {
        try {
          const { password } = await req.json();
          if (authDb.checkPassword(password)) {
            const token = "admin-token-" + Date.now();
            const response = Response.json({ success: true, token });
            // Set cookie that expires in 7 days
            response.headers.set(
              "Set-Cookie", 
              `adminToken=${token}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${7 * 24 * 60 * 60}`
            );
            return response;
          }
          return Response.json({ success: false }, { status: 401 });
        } catch (error) {
          console.error("Error during login:", error);
          return Response.json({ success: false }, { status: 500 });
        }
      },
    },

    // Check auth status
    "/api/admin/check": {
      async GET(req) {
        const cookie = req.headers.get("cookie");
        const adminToken = cookie?.split(";").find(c => c.trim().startsWith("adminToken="));
        
        if (adminToken) {
          const token = adminToken.split("=")[1];
          // In production, verify token properly
          if (token && token.startsWith("admin-token-")) {
            return Response.json({ authenticated: true });
          }
        }
        return Response.json({ authenticated: false });
      },
    },

    // Logout endpoint
    "/api/admin/logout": {
      async POST(req) {
        const response = Response.json({ success: true });
        // Clear the cookie
        response.headers.set(
          "Set-Cookie",
          "adminToken=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0"
        );
        return response;
      },
    },

    // Photo Upload API
    "/api/upload": {
      async POST(req) {
        try {
          // Check if R2 is configured
          if (!isR2Configured()) {
            return Response.json(
              { success: false, message: "Photo upload not configured. Please set R2 credentials." },
              { status: 503 }
            );
          }

          const formData = await req.formData();
          const file = formData.get("file") as File;
          
          if (!file) {
            return Response.json(
              { success: false, message: "No file provided" },
              { status: 400 }
            );
          }

          // Validate file type
          const allowedTypes = ["image/jpeg", "image/png", "image/gif", "image/webp"];
          if (!allowedTypes.includes(file.type)) {
            return Response.json(
              { success: false, message: "Invalid file type. Only JPEG, PNG, GIF, and WebP are allowed." },
              { status: 400 }
            );
          }

          // Validate file size (max 10MB)
          const maxSize = 10 * 1024 * 1024; // 10MB
          if (file.size > maxSize) {
            return Response.json(
              { success: false, message: "File too large. Maximum size is 10MB." },
              { status: 400 }
            );
          }

          // Generate unique filename
          const key = generateUniqueFilename(file.name);
          
          // Upload to R2
          const url = await uploadToR2(file, key, file.type);
          
          return Response.json({
            success: true,
            url,
            key,
            filename: file.name,
            size: file.size,
            type: file.type
          });
        } catch (error) {
          console.error("Error uploading file:", error);
          return Response.json(
            { success: false, message: "Failed to upload file" },
            { status: 500 }
          );
        }
      },
    },

    // Photo Delete API
    "/api/upload/delete": {
      async POST(req) {
        try {
          // Check if R2 is configured
          if (!isR2Configured()) {
            return Response.json(
              { success: false, message: "Photo upload not configured" },
              { status: 503 }
            );
          }

          const { url } = await req.json();
          
          if (!url) {
            return Response.json(
              { success: false, message: "No URL provided" },
              { status: 400 }
            );
          }

          // Extract key from URL
          const key = extractKeyFromUrl(url);
          
          if (!key) {
            return Response.json(
              { success: false, message: "Invalid URL format" },
              { status: 400 }
            );
          }

          // Delete from R2
          await deleteFromR2(key);
          
          return Response.json({
            success: true,
            message: "Photo deleted successfully"
          });
        } catch (error) {
          console.error("Error deleting file:", error);
          return Response.json(
            { success: false, message: "Failed to delete file" },
            { status: 500 }
          );
        }
      },
    },

    // Gift Management APIs
    "/api/gifts": {
      async GET(req) {
        try {
          const url = new URL(req.url);
          const category = url.searchParams.get("category");
          
          const gifts = category ? giftDb.getByCategory(category) : giftDb.getAll();
          return Response.json(gifts);
        } catch (error) {
          console.error("Error fetching gifts:", error);
          return new Response("Internal Server Error", { status: 500 });
        }
      },
      async POST(req) {
        try {
          const giftData = await req.json();
          const gift = giftDb.create(giftData);
          return Response.json(gift);
        } catch (error) {
          console.error("Error creating gift:", error);
          return new Response("Internal Server Error", { status: 500 });
        }
      },
    },

    "/api/gifts/:id": {
      async GET(req) {
        try {
          const gift = giftDb.getById(req.params.id);
          if (!gift) return new Response("Gift not found", { status: 404 });
          return Response.json(gift);
        } catch (error) {
          console.error("Error fetching gift:", error);
          return new Response("Internal Server Error", { status: 500 });
        }
      },
      async PUT(req) {
        try {
          const updates = await req.json();
          const gift = giftDb.update(req.params.id, updates);
          if (!gift) return new Response("Gift not found", { status: 404 });
          return Response.json(gift);
        } catch (error) {
          console.error("Error updating gift:", error);
          return new Response("Internal Server Error", { status: 500 });
        }
      },
      async DELETE(req) {
        try {
          const gift = giftDb.delete(req.params.id);
          if (!gift) return new Response("Gift not found", { status: 404 });
          return Response.json(gift);
        } catch (error) {
          console.error("Error deleting gift:", error);
          return new Response("Internal Server Error", { status: 500 });
        }
      },
    },

    "/api/gifts/:id/purchase": {
      async POST(req) {
        try {
          const { purchaser } = await req.json();
          
          if (!purchaser?.trim()) {
            return Response.json(
              { success: false, message: "Purchaser name is required" },
              { status: 400 }
            );
          }

          const gift = giftDb.getById(req.params.id);
          if (!gift) {
            return Response.json(
              { success: false, message: "Gift not found" },
              { status: 404 }
            );
          }

          if (gift.purchased) {
            return Response.json(
              { success: false, message: "Gift already purchased" },
              { status: 400 }
            );
          }

          const updatedGift = giftDb.purchase(req.params.id, purchaser.trim());
          return Response.json({ success: true, gift: updatedGift });
        } catch (error) {
          console.error("Error purchasing gift:", error);
          return Response.json(
            { success: false, message: "Internal Server Error" },
            { status: 500 }
          );
        }
      },
    },

    // Serve index.html for all unmatched routes.
    "/*": index,
  },

  development: process.env.NODE_ENV !== "production" && {
    // Enable browser hot reloading in development
    hmr: true,

    // Echo console logs from the browser to the server
    console: true,
  },
});

console.log(`🚀 Server running at ${server.url}`);
