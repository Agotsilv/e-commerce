/** @param {import('knex').Knex} knex */
exports.seed = async function seed(knex) {
 // Verificar se as tabelas existem antes de deletar
 const hasCartItems = await knex.schema.hasTable('cart_items');
 const hasCarts = await knex.schema.hasTable('carts');
 const hasProducts = await knex.schema.hasTable('products');

 if (hasCartItems) await knex('cart_items').del();
 if (hasCarts) await knex('carts').del();
 if (hasProducts) await knex('products').del();

 await knex('products').insert([
  { id: 1, name: 'Fone Bluetooth X', code: 'FONE001', description: 'Fone sem fio com cancelamento de ruído', price: 299.90, stock: 50 },
  { id: 2, name: 'Caixa de Som Portátil', code: 'CAIXA001', description: 'Som potente com 12h de bateria', price: 199.00, stock: 70 },
  { id: 3, name: 'Teclado Mecânico', code: 'TECLADO001', description: 'Switches azuis, RGB', price: 389.99, stock: 30 },
  { id: 4, name: 'Mouse Gamer', code: 'MOUSE001', description: '16000 DPI, 7 botões', price: 149.50, stock: 100 },
  { id: 5, name: 'Monitor Full HD 24"', code: 'MONITOR001', description: 'Painel IPS, 75Hz', price: 799.00, stock: 25 },
  { id: 6, name: 'Smartwatch Fit', code: 'WATCH001', description: 'Monitoramento cardíaco, GPS', price: 499.90, stock: 40 },
  { id: 7, name: 'Notebook Ultra Slim', code: 'NOTEBOOK001', description: 'Intel i5, 8GB RAM, SSD 256GB', price: 3499.00, stock: 15 },
  { id: 8, name: 'Headset Gamer Pro', code: 'HEADSET001', description: 'Som Surround 7.1, microfone removível', price: 299.00, stock: 60 },
  { id: 9, name: 'Câmera de Ação 4K', code: 'CAMERA001', description: 'À prova d água, Wi-Fi', price: 899.90, stock: 35 },
  { id: 10, name: 'Carregador Portátil 20000mAh', code: 'CARREGADOR001', description: 'Powerbank com carregamento rápido', price: 179.90, stock: 80 },
  { id: 11, name: 'Console de Videogame X', code: 'CONSOLE001', description: '1TB SSD, suporte a 4K', price: 3999.00, stock: 10 },
  { id: 12, name: 'Controle Sem Fio', code: 'CONTROLE001', description: 'Compatível com PC e Console', price: 299.00, stock: 45 },
  { id: 13, name: 'Cadeira Gamer Ergonômica', code: 'CADEIRA001', description: 'Apoio lombar e regulagem completa', price: 1299.00, stock: 20 },
  { id: 14, name: 'Tablet 10"', code: 'TABLET001', description: 'Tela Full HD, 64GB', price: 1399.90, stock: 25 },
  { id: 15, name: 'HD Externo 2TB', code: 'HD001', description: 'USB 3.0, portátil', price: 499.00, stock: 55 },
  { id: 16, name: 'SSD NVMe 1TB', code: 'SSD001', description: 'Leitura 3500MB/s, gravação 3000MB/s', price: 699.00, stock: 35 },
  { id: 17, name: 'Impressora Multifuncional Wi-Fi', code: 'IMPRESSORA001', description: 'Imprime, copia e digitaliza', price: 799.00, stock: 18 },
  { id: 18, name: 'Smart TV 50"', code: 'TV001', description: '4K UHD, HDR, Wi-Fi integrado', price: 2499.00, stock: 12 },
  { id: 19, name: 'Caixa de Som Inteligente', code: 'CAIXA002', description: 'Assistente de voz integrado', price: 699.90, stock: 30 },
  { id: 20, name: 'Teclado Sem Fio', code: 'TECLADO002', description: 'Conexão Bluetooth, compacto', price: 199.00, stock: 60 },
  { id: 21, name: 'Mouse Sem Fio', code: 'MOUSE002', description: 'Design ergonômico, bateria recarregável', price: 129.90, stock: 70 },
  { id: 22, name: 'Webcam Full HD', code: 'WEBCAM001', description: 'Microfone embutido, 1080p', price: 249.00, stock: 50 },
  { id: 23, name: 'Microfone Condensador', code: 'MIC001', description: 'Ideal para streaming e gravações', price: 499.90, stock: 35 },
  { id: 24, name: 'Ring Light 12"', code: 'LIGHT001', description: 'Iluminação LED com tripé', price: 199.00, stock: 45 },
  { id: 25, name: 'Projetor Portátil', code: 'PROJETOR001', description: 'Resolução HD, Wi-Fi, Bluetooth', price: 1199.00, stock: 20 },
  { id: 26, name: 'Roteador Wi-Fi 6', code: 'ROTEADOR001', description: 'Velocidade até 1.8Gbps', price: 699.00, stock: 40 },
  { id: 27, name: 'Fone Intra-Auricular', code: 'FONE002', description: 'Som estéreo, cabo reforçado', price: 89.90, stock: 100 },
  { id: 28, name: 'Adaptador HDMI', code: 'ADAPTADOR001', description: 'Compatível com 4K e 60Hz', price: 49.90, stock: 150 },
  { id: 29, name: 'Cabo USB-C 1m', code: 'CABO001', description: 'Carregamento rápido', price: 29.90, stock: 200 },
  { id: 30, name: 'Suporte para Notebook', code: 'SUPORTE001', description: 'Regulável, dobra portátil', price: 149.90, stock: 60 },
  { id: 31, name: 'Teclado Gamer RGB', code: 'TECLADO003', description: 'Retroiluminação, teclas programáveis', price: 399.00, stock: 40 },
  { id: 32, name: 'Mouse Gamer RGB', code: 'MOUSE003', description: 'Sensor 16000 DPI', price: 199.90, stock: 80 },
  { id: 33, name: 'Cadeira Escritório', code: 'CADEIRA002', description: 'Ergonômica, altura regulável', price: 699.00, stock: 25 },
  { id: 34, name: 'Smartphone Android', code: 'CELULAR001', description: 'Tela 6.5", 128GB', price: 2299.00, stock: 35 },
  { id: 35, name: 'Carregador Rápido', code: 'CARREGADOR002', description: '30W, USB-C', price: 79.90, stock: 120 },
  { id: 36, name: 'Fone de Ouvido Over Ear', code: 'FONE003', description: 'Cancelamento de ruído ativo', price: 399.90, stock: 40 },
  { id: 37, name: 'Caixa de Som Bluetooth', code: 'CAIXA003', description: '12h de bateria, à prova d agua', price: 249.00, stock: 50 },
  { id: 38, name: 'Mousepad Gamer', code: 'MOUSEPAD001', description: 'RGB, superfície otimizada', price: 129.90, stock: 100 },
  { id: 39, name: 'Monitor 27" QHD', code: 'MONITOR002', description: '144Hz, painel IPS', price: 1799.00, stock: 20 },
  { id: 40, name: 'Hub USB 4 portas', code: 'HUB001', description: 'Compatível com USB 3.0', price: 89.90, stock: 70 },
  { id: 41, name: 'Microfone USB', code: 'MIC002', description: 'Condenser, ideal streaming', price: 349.00, stock: 30 },
  { id: 42, name: 'Webcam 4K', code: 'WEBCAM002', description: 'Imagem nítida, microfone embutido', price: 499.00, stock: 25 },
  { id: 43, name: 'Cabo Lightning', code: 'CABO002', description: 'Carregamento rápido para iPhone', price: 49.90, stock: 200 },
  { id: 44, name: 'Suporte de Celular', code: 'SUPORTE002', description: 'Ajustável, portátil', price: 69.90, stock: 80 },
  { id: 45, name: 'Teclado Bluetooth', code: 'TECLADO004', description: 'Compacto, silencioso', price: 179.90, stock: 60 },
  { id: 46, name: 'Caixa de Som Stereo', code: 'CAIXA004', description: 'Som potente, entrada auxiliar', price: 149.90, stock: 40 },
  { id: 47, name: 'Fone Gamer com Microfone', code: 'FONE004', description: 'RGB, cancelamento de ruído', price: 249.90, stock: 50 },
  { id: 48, name: 'Mouse Óptico', code: 'MOUSE004', description: '1600 DPI, ambidestro', price: 89.90, stock: 100 },
  { id: 49, name: 'Cadeira Gamer Luxo', code: 'CADEIRA003', description: 'Ajustes completos, apoio de cabeça', price: 1599.00, stock: 15 },
  { id: 50, name: 'Monitor Curvo 32"', code: 'MONITOR003', description: 'QHD, 165Hz, painel VA', price: 2499.00, stock: 10 }
 ]);
};