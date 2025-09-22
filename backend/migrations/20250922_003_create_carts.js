/** @param {import('knex').Knex} knex */
exports.up = async function up(knex) {
 await knex.schema.createTable('carts', (table) => {
  table.increments('id').primary();
  table.integer('user_id').unsigned().notNullable().references('id').inTable('users').onDelete('CASCADE');
  table.timestamp('created_at').notNullable().defaultTo(knex.fn.now());
 });
};

/** @param {import('knex').Knex} knex */
exports.down = async function down(knex) {
 await knex.schema.dropTableIfExists('carts');
};


