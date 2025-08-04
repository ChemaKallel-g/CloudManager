const { Datacenter, Service, Platform, Equipment } = require('../models');

// 🔹 GET: Tous les datacenters
exports.getAll = async (req, res) => {
  try {
    const datacenters = await Datacenter.findAll();
    res.json(datacenters);
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur: ' + err.message });
  }
};

// 🔹 GET: Un datacenter par ID
exports.getById = async (req, res) => {
  try {
    const datacenter = await Datacenter.findByPk(req.params.id);
    if (!datacenter) {
      return res.status(404).json({ error: 'Datacenter non trouvé' });
    }
    res.json(datacenter);
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur: ' + err.message });
  }
};

// 🔹 POST: Créer un datacenter
exports.create = async (req, res) => {
  try {
    const { name, location } = req.body;
    if (!name || !location) {
      return res.status(400).json({ error: 'Nom et emplacement requis' });
    }

    const newDatacenter = await Datacenter.create({ name, location });
    res.status(201).json(newDatacenter);
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur: ' + err.message });
  }
};

// 🔹 PUT: Modifier un datacenter
exports.update = async (req, res) => {
  try {
    const { name, location } = req.body;
    const datacenter = await Datacenter.findByPk(req.params.id);
    if (!datacenter) {
      return res.status(404).json({ error: 'Datacenter non trouvé' });
    }

    await datacenter.update({ name, location });
    res.json(datacenter);
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur: ' + err.message });
  }
};

// 🔹 DELETE: Supprimer un datacenter
exports.delete = async (req, res) => {
  try {
    const datacenter = await Datacenter.findByPk(req.params.id);
    if (!datacenter) {
      return res.status(404).json({ error: 'Datacenter non trouvé' });
    }

    await datacenter.destroy();
    res.json({ message: 'Datacenter supprimé' });
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur: ' + err.message });
  }
};

// 🔹 GET: Récupérer les équipements groupés par service > plateforme
exports.getGroupedEquipments = async (req, res) => {
  const datacenterId = req.params.id;

  try {
    const datacenter = await Datacenter.findByPk(datacenterId, {
      attributes: ['id', 'name'],
      include: {
        model: Service,
        as: 'datacenterServices', // ⚠️ Assurez-vous que l'alias correspond bien au modèle
        attributes: ['id', 'name'],
        include: {
          model: Platform,
          as: 'platform', // ⚠️ corriger selon l'association dans service.model.js
          attributes: ['id', 'name'],
          include: {
            model: Equipment,
            as: 'equipments',
            attributes: ['id', 'name', 'model', 'cpu', 'ram', 'ipAddress', 'serialNumber']
          }
        }
      }
    });

    if (!datacenter) {
      return res.status(404).json({ error: 'Datacenter non trouvé' });
    }

    res.json(datacenter);
  } catch (error) {
    console.error('Erreur récupération équipements groupés :', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};
