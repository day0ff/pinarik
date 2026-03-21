import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import 'dotenv/config.js';
import { Client } from 'pg';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function resetTestDB() {
  const args = process.argv.slice(2);
  const fileName = args[0];

  if (!fileName) {
    console.error("❌ Please specify the file name");
    process.exit(1);
  }

  const client = new Client({
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    database: process.env.DB_DATABASE,
  });

  await client.connect();

  const sqlFile = path.join(__dirname, fileName);
  const sql = fs.readFileSync(sqlFile, 'utf8');

  await client.query(sql);
  await client.end();

  console.log('✅ Database operations completed successfully');
}

resetTestDB();
