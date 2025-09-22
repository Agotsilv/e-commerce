/** @param {import('knex').Knex} knex */
exports.seed = async function seed(knex) {
 await knex('cart_items').del();
 await knex('carts').del();
 await knex('products').del();

 await knex('products').insert([
  { id: 1, name: 'Fone Bluetooth X', code: 'PRD-001', description: 'Fone sem fio com cancelamento de ruído', price: 299.90, stock: 50 },
  { id: 2, name: 'Caixa de Som Portátil', code: 'PRD-002', description: 'Som potente com 12h de bateria', price: 199.00, stock: 70 },
  { id: 3, name: 'Teclado Mecânico', code: 'PRD-003', description: 'Switches azuis, RGB', price: 389.99, stock: 30 },
  { id: 4, name: 'Mouse Gamer', code: 'PRD-004', description: '16000 DPI, 7 botões', price: 149.50, stock: 100 },
 ]);
};


