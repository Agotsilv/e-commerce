/** @param {import('knex').Knex} knex */
exports.up = async function up(knex) {
 await knex.schema.createTable('users', (table) => {
  table.increments('id').primary();
  table.string('name').notNullable();
  table.string('email').notNullable().unique();
  table.string('password_hash').notNullable();
  table.timestamp('created_at').notNullable().defaultTo(knex.fn.now());
 });
};

/** @param {import('knex').Knex} knex */
exports.down = async function down(knex) {
 await knex.schema.dropTableIfExists('users');
};


