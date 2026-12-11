exports.seed = async function (knex) {
  const paisesIniciales = [
    { nombre: 'Ecuador', codigo_iso: 'ECU', capital: 'Quito', region: 'Sudamérica', moneda: 'USD', activo_viajes: true },
    { nombre: 'Colombia', codigo_iso: 'COL', capital: 'Bogotá', region: 'Sudamérica', moneda: 'COP', activo_viajes: true },
    { nombre: 'Perú', codigo_iso: 'PER', capital: 'Lima', region: 'Sudamérica', moneda: 'PEN', activo_viajes: true },
    { nombre: 'Chile', codigo_iso: 'CHL', capital: 'Santiago', region: 'Sudamérica', moneda: 'CLP', activo_viajes: true },
    { nombre: 'Argentina', codigo_iso: 'ARG', capital: 'Buenos Aires', region: 'Sudamérica', moneda: 'ARS', activo_viajes: true },
    { nombre: 'Brasil', codigo_iso: 'BRA', capital: 'Brasilia', region: 'Sudamérica', moneda: 'BRL', activo_viajes: true },
    { nombre: 'México', codigo_iso: 'MEX', capital: 'Ciudad de México', region: 'Norteamérica', moneda: 'MXN', activo_viajes: true },
    { nombre: 'España', codigo_iso: 'ESP', capital: 'Madrid', region: 'Europa', moneda: 'EUR', activo_viajes: true },
    { nombre: 'Francia', codigo_iso: 'FRA', capital: 'París', region: 'Europa', moneda: 'EUR', activo_viajes: true },
    { nombre: 'Japón', codigo_iso: 'JPN', capital: 'Tokio', region: 'Asia', moneda: 'JPY', activo_viajes: true },
    { nombre: 'Panamá', codigo_iso: 'PAN', capital: 'Ciudad de Panamá', region: 'Centroamérica', moneda: 'PAB', activo_viajes: true },
    { nombre: 'Estados Unidos', codigo_iso: 'USA', capital: 'Washington D. C.', region: 'Norteamérica', moneda: 'USD', activo_viajes: true }
  ];

  for (const pais of paisesIniciales) {
    const existe = await knex('paises').where({ nombre: pais.nombre }).first();
    if (!existe) {
      await knex('paises').insert(pais);
    }
  }
};