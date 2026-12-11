const { Model } = require('../db');

class Pais extends Model {
  static get tableName() {
    return 'paises';
  }
}

module.exports = Pais;