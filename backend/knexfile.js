require('dotenv').config();

/** @type {import('knex').Knex.Config} */
module.exports = {
 client: 'sqlite3',
 connection: {
  filename: process.env.DB_FILE || './database.sqlite',
 },
 useNullAsDefault: true,
 migrations: {
  directory: './migrations',
  extension: 'js',
 },
 seeds: {
  directory: './seeds',
 },
};


