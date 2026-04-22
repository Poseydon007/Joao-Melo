import { db } from "../lib/db";
import { users } from "../lib/db/schema";
import bcrypt from "bcryptjs";
import { nanoid } from "nanoid";
import dotenv from "dotenv";

dotenv.config();

async function bootstrap() {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !password) {
    console.error("ADMIN_EMAIL and ADMIN_PASSWORD must be set in .env");
    process.exit(1);
  }

  console.log(`Bootstrapping admin user: ${email}`);

  const hashedPassword = await bcrypt.hash(password, 10);

  try {
    await db.insert(users).values({
      id: nanoid(),
      email,
      password: hashedPassword,
      name: "Melo J.",
    });
    console.log("Admin user created successfully.");
  } catch (error) {
    console.error("Error creating admin user:", error);
  }
}

bootstrap();
