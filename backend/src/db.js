const knex = require('knex');
const { Model } = require('objection');
const knexConfig = require('../knexfile');

const db = knex(knexConfig.development);
Model.knex(db);

async function esperarYPrepararBD(maxIntentos = 20, esperaMs = 2000) {
  for (let intento = 1; intento <= maxIntentos; intento++) {
    try {
      await db.raw('SELECT 1');
      await db.migrate.latest();
      await db.seed.run();
      console.log('Base de datos conectada, migraciones y seeds aplicados.');
      return true;
    } catch (err) {
      console.warn(`Intento ${intento}/${maxIntentos} esperando a MySQL: ${err.message}`);
      await new Promise((res) => setTimeout(res, esperaMs));
    }
  }
  console.error('No se pudo inicializar la base de datos al arrancar.');
  return false;
}

async function verificarConexionBD() {
  await db.raw('SELECT 1');
}

module.exports = {
  db,
  Model,
  esperarYPrepararBD,
  verificarConexionBD
};