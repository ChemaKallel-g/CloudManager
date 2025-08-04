const { Equipment } = require('../models');
const { Datacenter } = require('../models');
const { Platform } = require('../models');

exports.getGroupedEquipments = async (req, res) => {
  try {
    const equipments = await Equipment.findAll({
      include: [
        { model: Datacenter, as: 'datacenter' },
        { model: Platform, as: 'platform' }
      ]
    });

    const grouped = {};

    for (const eq of equipments) {
      const dcName = eq.datacenter?.name || 'Inconnu';
      const platformName = eq.platform?.name || 'Inconnu';

      if (!grouped[dcName]) grouped[dcName] = {};
      if (!grouped[dcName][platformName]) grouped[dcName][platformName] = [];

      grouped[dcName][platformName].push(eq);
    }

    res.json(grouped);
  } catch (err) {
    console.error('Erreur dans getGroupedEquipments:', err);
    res.status(500).json({ error: 'Erreur lors du groupement des équipements' });
  }
};

// GET / - Get all equipments
exports.getAllEquipments = async (req, res) => {
  try {
    const where = {};
    if (req.query.platformId) {
      where.platformId = req.query.platformId;
    }
    const equipments = await Equipment.findAll({
      where,
      include: [
        { model: Platform, as: 'platform' }
      ]
    });
    res.json(equipments);
  } catch (err) {
    console.error('Erreur dans getAllEquipments:', err);
    res.status(500).json({ error: 'Erreur lors de la récupération des équipements' });
  }
};

// POST / - Create a new equipment
exports.createEquipment = async (req, res) => {
  try {
    const equipment = await Equipment.create(req.body);
    res.status(201).json(equipment);
  } catch (err) {
    console.error('Erreur dans createEquipment:', err);
    res.status(500).json({ error: 'Erreur lors de la création de l\'équipement' });
  }
};

// PUT /:id - Update an equipment
exports.updateEquipment = async (req, res) => {
  try {
    const [updated] = await Equipment.update(req.body, {
      where: { id: req.params.id }
    });
    if (updated) {
      const updatedEquipment = await Equipment.findByPk(req.params.id);
      res.json(updatedEquipment);
    } else {
      res.status(404).json({ error: 'Équipement non trouvé' });
    }
  } catch (err) {
    console.error('Erreur dans updateEquipment:', err);
    res.status(500).json({ error: 'Erreur lors de la mise à jour de l\'équipement' });
  }
};

// DELETE /:id - Delete an equipment
exports.deleteEquipment = async (req, res) => {
  try {
    const deleted = await Equipment.destroy({
      where: { id: req.params.id }
    });
    if (deleted) {
      res.json({ message: 'Équipement supprimé' });
    } else {
      res.status(404).json({ error: 'Équipement non trouvé' });
    }
  } catch (err) {
    console.error('Erreur dans deleteEquipment:', err);
    res.status(500).json({ error: 'Erreur lors de la suppression de l\'équipement' });
  }
};
