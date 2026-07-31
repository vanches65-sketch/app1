import { config } from "dotenv";
import postgres from "postgres";
config({ path: ".env.local" });
const sql = postgres(process.env.DATABASE_URL);
const tables = await sql.unsafe("SELECT table_name FROM information_schema.tables WHERE table_schema = 'public'");
console.log(JSON.stringify(tables, null, 2));
await sql.end();
