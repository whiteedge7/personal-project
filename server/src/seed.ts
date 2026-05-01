import bcrypt from "bcryptjs";
import { db } from "./db.js";

/**
 * Ensures at least one user exists when the database is empty, using env seed credentials.
 */
export function seedUserIfEmpty(): void {
  const row = db.prepare("SELECT COUNT(*) as c FROM users").get() as { c: number };
  if (row.c > 0) {
    return;
  }

  const username = process.env.SEED_USERNAME?.trim();
  const password = process.env.SEED_PASSWORD;
  if (!username || !password) {
    console.warn(
      "[seed] No users in database. Set SEED_USERNAME and SEED_PASSWORD in .env to create the first user.",
    );
    return;
  }

  const passwordHash = bcrypt.hashSync(password, 10);
  db.prepare(
    "INSERT INTO users (username, password_hash) VALUES (?, ?)",
  ).run(username, passwordHash);
  console.info(`[seed] Created user "${username}"`);
}
