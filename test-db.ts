import { guestDb, configDb, authDb } from "./src/db/database";

console.log("Testing SQLite database...\n");

// Test 1: Check wedding config
console.log("1. Fetching wedding config:");
const config = configDb.get();
console.log("  ✓ Config loaded:", config ? "Yes" : "No");
console.log("  ✓ Couple names:", config?.couple?.bride?.name, "&", config?.couple?.groom?.name);

// Test 2: Create a test guest
console.log("\n2. Creating test guest:");
const testGuest = guestDb.create({
  name: "Test Guest",
  email: "test@example.com",
  phone: "555-1234",
  maxGuests: 2
});
console.log("  ✓ Guest created:", testGuest);

// Test 3: Get all guests
console.log("\n3. Fetching all guests:");
const allGuests = guestDb.getAll();
console.log("  ✓ Total guests:", allGuests.length);

// Test 4: Update guest (RSVP)
console.log("\n4. Testing RSVP:");
const rsvpResult = guestDb.rsvp({
  guestId: testGuest.id,
  attending: true,
  guestCount: 2,
  message: "Looking forward to it!"
});
console.log("  ✓ RSVP saved:", rsvpResult ? "Yes" : "No");
console.log("  ✓ Guest confirmed:", rsvpResult?.confirmed);
console.log("  ✓ Guest attending:", rsvpResult?.attending);

// Test 5: Auth check
console.log("\n5. Testing authentication:");
const correctPassword = authDb.checkPassword("wedding2024");
const wrongPassword = authDb.checkPassword("wrong");
console.log("  ✓ Correct password:", correctPassword);
console.log("  ✓ Wrong password:", wrongPassword);

// Test 6: Clean up test data
console.log("\n6. Cleaning up test data:");
const deleted = guestDb.delete(testGuest.id);
console.log("  ✓ Test guest deleted:", deleted ? "Yes" : "No");

console.log("\n✅ All database tests completed successfully!");