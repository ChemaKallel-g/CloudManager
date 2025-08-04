// models/datacenter.model.js
module.exports = (sequelize, DataTypes) => {
  const Datacenter = sequelize.define('Datacenter', {
    name: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: false
    },
    location: DataTypes.STRING
  }, {
    tableName: 'datacenters',
    timestamps: true
  });

  Datacenter.associate = (models) => {
  Datacenter.hasMany(models.Service, {
    foreignKey: 'datacenterId',
    as: 'services'
  });
};
  return Datacenter;
};
