import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import 'dotenv/config.js';
import { Client } from 'pg';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function resetTestDB() {
  console.log(process.env.DB_USER);
  const client = new Client({
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    database: process.env.DB_DATABASE,
  });

  await client.connect();

  const sqlFile = path.join(__dirname, 'init.sql');
  const sql = fs.readFileSync(sqlFile, 'utf8');

  await client.query(sql);
  await client.end();

  console.log('✅ Test database recreated');
}

resetTestDB();
