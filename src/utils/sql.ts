import { SQLiteDatabase } from "expo-sqlite";
import { Todo } from "../types/todos";

export async function getTodos(db: SQLiteDatabase) {
  const results = await db.getAllAsync<Todo>("select * from todos");
  return results;
}

export async function setTodos(
  db: SQLiteDatabase,
  value: string,
  intValue: number
) {
  await db.runAsync(
    `insert into todos (value , intValue) values(? ,?)`,
    value,
    intValue
  );
}
