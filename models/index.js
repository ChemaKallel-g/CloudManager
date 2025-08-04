const { Sequelize: SequelizeLib, DataTypes } = require('sequelize');
const dbConfig = require('../config/db.config.js');

const sequelize = new SequelizeLib(
  dbConfig.DB,
  dbConfig.USER,
  dbConfig.PASSWORD,
  {
    host: dbConfig.HOST,
    dialect: dbConfig.dialect,
    pool: dbConfig.pool
  }
);

const db = {};

db.Sequelize = SequelizeLib;
db.sequelize = sequelize;
// Charger les modèles
db.Datacenter = require('./datacenter.model')(sequelize, DataTypes);
db.Platform = require('./platform.model')(sequelize, DataTypes);
db.Equipment = require('./equipment.model')(sequelize, DataTypes);
db.Service = require('./service.model')(sequelize, DataTypes);
db.User = require('./user.model')(sequelize, DataTypes);

// Associer les modèles (si .associate existe)
Object.keys(db).forEach(modelName => {
  if (db[modelName]?.associate) {
    db[modelName].associate(db);
  }
});

module.exports = db;
