// models/platform.model.js
module.exports = (sequelize, DataTypes) => {
  const Platform = sequelize.define('Platform', {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },
    description: DataTypes.STRING
  }, {
    tableName: 'platforms',
    timestamps: true
  });

  Platform.associate = (models) => {
  Platform.belongsTo(models.Service, {
    foreignKey: 'serviceId',
    as: 'service',
    onDelete: 'CASCADE'
  });

  Platform.hasMany(models.Equipment, {
    foreignKey: 'platformId',
    as: 'equipments',
    onDelete: 'CASCADE'
  });
};
  return Platform;
};
