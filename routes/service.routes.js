// routes/service.route.js
const express = require('express');
const router = express.Router();
const controller = require('../controllers/service.controller');
const verifyToken = require('../middlewares/auth.middleware');
router.get('/', verifyToken, controller.getAll);
router.get('/:id', verifyToken, controller.getById);
router.post('/', verifyToken, controller.create);
router.put('/:id', verifyToken, controller.update);
router.delete('/:id', verifyToken, controller.delete);

module.exports = router;
