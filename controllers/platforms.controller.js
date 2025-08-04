const db = require('../models');
const Platform = db.Platform;

// Récupérer toutes les plateformes
exports.getAll = async (req, res) => {
  try {
    const where = {};
    if (req.query.serviceId) {
      where.serviceId = req.query.serviceId;
    }
    const platforms = await Platform.findAll({
      where,
      include: [
        { model: db.Equipment, as: 'equipments' }
      ]
    });
    res.json(platforms);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Récupérer une plateforme par ID
exports.getById = async (req, res) => {
  try {
    const platform = await Platform.findByPk(req.params.id);
    if (!platform) return res.status(404).json({ error: 'Platform not found' });
    res.json(platform);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Créer une plateforme
exports.create = async (req, res) => {
  try {
    const { name, description, serviceId } = req.body;
    console.log("from controller "+ req.body);
    if (!serviceId) return res.status(400).json({ error: 'Name is required' });

    const newPlatform = await Platform.create(req.body  );
    res.status(201).json(newPlatform);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Mettre à jour une plateforme
exports.update = async (req, res) => {
  try {
    const { name, description,serviceId } = req.body;
    const platform = await Platform.findByPk(req.params.id);
    if (!platform) return res.status(404).json({ error: 'Platform not found' });

    await platform.update({ name, description , serviceId });
    res.json(platform);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Supprimer une plateforme
exports.delete = async (req, res) => {
  try {
    const platform = await Platform.findByPk(req.params.id);
    if (!platform) return res.status(404).json({ error: 'Platform not found' });

    await platform.destroy();
    res.json({ message: 'Platform deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
