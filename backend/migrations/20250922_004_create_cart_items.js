/** @param {import('knex').Knex} knex */
exports.up = async function up(knex) {
 await knex.schema.createTable('cart_items', (table) => {
  table.increments('id').primary();
  table.integer('cart_id').unsigned().notNullable().references('id').inTable('carts').onDelete('CASCADE');
  table.integer('product_id').unsigned().notNullable().references('id').inTable('products').onDelete('RESTRICT');
  table.integer('quantity').unsigned().notNullable().defaultTo(1);
  table.decimal('unit_price', 10, 2).notNullable();
  table.timestamp('created_at').notNullable().defaultTo(knex.fn.now());
  // unique per product within a cart
  table.unique(['cart_id', 'product_id']);
 });
};

/** @param {import('knex').Knex} knex */
exports.down = async function down(knex) {
 await knex.schema.dropTableIfExists('cart_items');
};


