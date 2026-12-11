exports.up = function (knex) {
  return knex.schema.createTable('paises', function (table) {
    table.increments('id').primary();
    table.string('nombre', 120).notNullable().unique();
    table.string('codigo_iso', 3).notNullable();
    table.string('capital', 120).notNullable();
    table.string('region', 80).notNullable();
    table.string('moneda', 50).notNullable();
    table.boolean('activo_viajes').notNullable().defaultTo(true);
    table.timestamps(true, true);
  });
};

exports.down = function (knex) {
  return knex.schema.dropTableIfExists('paises');
};