const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/datacenter.controller');
const verifyToken = require('../middlewares/auth.middleware');
router.get('/', verifyToken, ctrl.getAll);
router.get('/:id', verifyToken, ctrl.getById);
router.post('/', verifyToken, ctrl.create);
router.put('/:id', verifyToken, ctrl.update);
router.delete('/:id', verifyToken, ctrl.delete);

// ✅ Appel au controller pour la route groupée
router.get('/:id/equipments/grouped', verifyToken, ctrl.getGroupedEquipments);

module.exports = router;
