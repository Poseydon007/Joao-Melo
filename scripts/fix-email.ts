import { db } from "../lib/db";
import { users } from "../lib/db/schema";
import bcrypt from "bcryptjs";
import { nanoid } from "nanoid";
import { eq } from "drizzle-orm";
import dotenv from "dotenv";

dotenv.config();

async function fix() {
  const correctEmail = "melo.j@tru-east.com";
  // We'll use the password from the environment if available, else a default
  const password = process.env.ADMIN_PASSWORD || "admin123";

  console.log(`Fixing admin user to: ${correctEmail}`);

  const hashedPassword = await bcrypt.hash(password, 10);

  try {
    // Check if user exists
    const existing = await db.query.users.findFirst({
      where: eq(users.email, correctEmail),
    });

    if (existing) {
      await db.update(users)
        .set({ password: hashedPassword })
        .where(eq(users.email, correctEmail));
      console.log("Updated password for melo.j@tru-east.com");
    } else {
      await db.insert(users).values({
        id: nanoid(),
        email: correctEmail,
        password: hashedPassword,
        name: "Melo J.",
      });
      console.log("Created user melo.j@tru-east.com successfully.");
    }
    
    // Also delete the old one if it exists to clean up
    await db.delete(users).where(eq(users.email, "melo@tru-east.com"));
    console.log("Removed incorrect email melo@tru-east.com");

  } catch (error) {
    console.error("Error fixing user:", error);
  }
}

fix();
