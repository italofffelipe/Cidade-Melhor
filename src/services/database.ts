import * as SQLite from 'expo-sqlite';

export const db = SQLite.openDatabaseSync(
  'cidade-melhor.db'
);

export async function inicializarBanco() {
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS ocorrencias (
      id INTEGER PRIMARY KEY NOT NULL,
      titulo TEXT NOT NULL,
      bairro TEXT NOT NULL,
      descricao TEXT NOT NULL,
      status TEXT NOT NULL,
      data TEXT NOT NULL
    );
  `);
}