import { SQLiteDatabase } from "expo-sqlite";

async function migrateDB(db: SQLiteDatabase) {
  await new Promise((resolve) => setTimeout(resolve, 5000));
  await db.execAsync(`
CREATE TABLE if not exists todos (id INTEGER PRIMARY KEY NOT NULL, value TEXT NOT NULL, intValue INTEGER);
`);
}
export default migrateDB;
