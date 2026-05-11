import { Elysia, t } from "elysia";
import { db } from "./db/db";
import { users } from "./db/schema";
import { eq } from "drizzle-orm";

const app = new Elysia()
  .get("/", () => ({ message: "Welcome to Elysia + Bun + Drizzle API" }))
  
  // Get all users
  .get("/users", async () => {
    return await db.select().from(users);
  })
  
  // Create a user
  .post("/users", async ({ body }) => {
    await db.insert(users).values(body);
    return { success: true };
  }, {
    body: t.Object({
      name: t.String(),
      email: t.String({ format: 'email' })
    })
  })
  
  // Get user by ID
  .get("/users/:id", async ({ params: { id } }) => {
    const result = await db.select().from(users).where(eq(users.id, Number(id)));
    return result[0] || { error: "User not found" };
  })
  
  .listen(3000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);
