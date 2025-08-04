const express = require('express');
const router = express.Router();

// ✅ Bien vérifier le chemin correct vers le controller et middleware
const equipmentController = require('../controllers/equipment.controller');
const verifyToken = require('../middlewares/auth.middleware');

// ✅ Chaque handler doit être une fonction — et controller doit contenir ces méthodes
// GET /api/equipments?platformId=1
router.get('/', verifyToken, equipmentController.getAllEquipments);
router.get('/grouped', verifyToken, equipmentController.getGroupedEquipments);
router.post('/', verifyToken, equipmentController.createEquipment);
router.put('/:id', verifyToken, equipmentController.updateEquipment);
router.delete('/:id', verifyToken, equipmentController.deleteEquipment);

module.exports = router;
