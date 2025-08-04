const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/platforms.controller');
const verifyToken = require('../middlewares/auth.middleware');
// GET /api/platforms?serviceId=1
router.get('/', verifyToken, ctrl.getAll);
router.get('/:id', verifyToken, ctrl.getById);
router.post('/', verifyToken, ctrl.create);
router.put('/:id', verifyToken, ctrl.update);
router.delete('/:id', verifyToken, ctrl.delete);

module.exports = router;
