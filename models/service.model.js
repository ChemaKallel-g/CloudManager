module.exports = (sequelize, DataTypes) => {
  const Service = sequelize.define('Service', {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    datacenterId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  }, {
    tableName: 'services',
    timestamps: true,
  });

  Service.associate = (models) => {
  Service.belongsTo(models.Datacenter, {
    foreignKey: 'datacenterId',
    as: 'datacenter',
    onDelete: 'CASCADE'
  });

  Service.hasMany(models.Platform, {
    foreignKey: 'serviceId',
    as: 'platforms',
    onDelete: 'CASCADE'
  });
};
  return Service;
};