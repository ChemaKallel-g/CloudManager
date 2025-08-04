require('dotenv').config();
console.log('✅ JWT_SECRET chargé :', process.env.JWT_SECRET);
const app = require('./app');
const db = require('./models');
const PORT = process.env.PORT || 3000;

console.log('DB_USER:', process.env.DB_USER); // debug
console.log('DB_HOST:', process.env.DB_HOST); // debug

// Sync database then start server
db.sequelize.sync({ alter: false }).then(() => {
  console.log("✅ Database synchronisée (modifications appliquées).");
  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
  });
}).catch((err) => {
  console.error("❌ Impossible de synchroniser la base de données :", err);
});

