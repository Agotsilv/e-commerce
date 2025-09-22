/** @param {import('knex').Knex} knex */
exports.up = async function up(knex) {
 await knex.schema.createTable('products', (table) => {
  table.increments('id').primary();
  table.string('name').notNullable();
  table.string('code').notNullable().unique();
  table.text('description');
  table.decimal('price', 10, 2).notNullable();
  table.integer('stock').notNullable().defaultTo(0);
  table.timestamp('created_at').notNullable().defaultTo(knex.fn.now());
 });
};

/** @param {import('knex').Knex} knex */
exports.down = async function down(knex) {
 await knex.schema.dropTableIfExists('products');
};


