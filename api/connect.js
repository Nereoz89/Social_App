import pg from "pg";
import "dotenv/config";

export const db = new pg.Client({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_DATABASE,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});
db.connect();

db.query("SELECT NOW()", (err, res) => {
  if (err) {
    console.error("Errore di connessione:", err);
  } else {
    console.log("Connessione riuscita:", res.rows[0]);
  }
});
