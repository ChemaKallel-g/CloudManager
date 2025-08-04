// controllers/servicesController.js
const db = require('../models');
const Service = db.Service;

exports.getAll = async (req, res) => {
  try {
    const where = {};
    if (req.query.datacenterId) {
      where.datacenterId = req.query.datacenterId;
    }
    const services = await Service.findAll({
      where,
      include: [
        { model: db.Datacenter, as: 'datacenter' },
        {
          model: db.Platform,
          as: 'platforms',
          include: [
            { model: db.Equipment, as: 'equipments' }
          ]
        }
      ],
    });
    res.json(services);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const service = await Service.findByPk(req.params.id, {
      include: [
        { model: db.Datacenter, as: 'datacenter' },
        {
          model: db.Platform,
          as: 'platforms',
          include: [
            { model: db.Equipment, as: 'equipments' }
          ]
        }
      ],
    });
    if (!service) return res.status(404).json({ error: 'Service not found' });
    res.json(service);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const { name, description, datacenterId, platformId } = req.body;
    const newService = await Service.create({ name, description, datacenterId, platformId });
    res.status(201).json(newService);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const service = await Service.findByPk(req.params.id);
    if (!service) return res.status(404).json({ error: 'Service not found' });

    const { name, description, datacenterId, platformId } = req.body;
    await service.update({ name, description, datacenterId, platformId });
    res.json(service);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.delete = async (req, res) => {
  try {
    const service = await Service.findByPk(req.params.id);
    if (!service) return res.status(404).json({ error: 'Service not found' });

    await service.destroy();
    res.json({ message: 'Service deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
