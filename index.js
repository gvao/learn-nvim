import { DatabaseSync } from "node:sqlite"

const db = new DatabaseSync(":memory:")
db.exec(`CREATE TABLE users (
id text,
name text
)`)

const userTable = db(``)

console.log(userTable)
