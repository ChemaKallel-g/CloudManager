require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();

const equipmentRoutes = require('./routes/equipment.routes');
const datacenterRoutes = require('./routes/datacenter.routes');
const platformRoutes = require('./routes/platforms.routes');
const serviceRoutes = require('./routes/service.routes');
const authRoutes = require('./routes/auth.routes');

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/equipments', equipmentRoutes);
app.use('/api/datacenters', datacenterRoutes);
app.use('/api/platforms', platformRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/auth', authRoutes);

module.exports = app;