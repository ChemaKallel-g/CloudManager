module.exports = (sequelize, DataTypes) => {
  const Equipment = sequelize.define('Equipment', {
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    model: {
      type: DataTypes.STRING
    },
    cpu: {
      type: DataTypes.STRING
    },
    ram: {
      type: DataTypes.STRING
    },
    ipAddress: {
      type: DataTypes.STRING
    },
    serialNumber: {
      type: DataTypes.STRING,
      allowNull: true
    },
    platformId: {
      type: DataTypes.INTEGER,
      allowNull: true
    }
  }, {
    tableName: 'equipments',
    timestamps: true
  });

  Equipment.associate = (models) => {
  Equipment.belongsTo(models.Platform, {
    foreignKey: 'platformId',
    as: 'platform'
  });
};
  return Equipment;
};
