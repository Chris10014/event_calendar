module.exports = (sequelize, DataTypes) => {
  const Countries = sequelize.define(
    "countries",
    {
      id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
      country_code: { type: DataTypes.STRING, allowNull: false, unique: true },
      phone_code: { type: DataTypes.INTEGER, allowNull: true },
      country_name_en: { type: DataTypes.STRING, allowNull: false },
      country_name_de: { type: DataTypes.STRING, allowNull: true },
      alpha_3: { type: DataTypes.STRING, allowNull: true },
      continent_code: { type: DataTypes.STRING, allowNull: false },
      continent_name_en: { type: DataTypes.STRING, allowNull: false },
      continent_name_de: { type: DataTypes.STRING, allowNull: true },
    },
    {
      tableName: "countries",
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
    }
  );
  return Countries;
};
