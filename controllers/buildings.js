// Buildings controller - handles the requests for the Buildings entity
const Building = require('../models/buildings');

// Time in the format HH:MM, for example 08:00
const isTime = (value) => typeof value === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(value);

// GET /api/buildings - all buildings
exports.getBuildings = async (req, res) => {
  try {
    const buildings = await Building.getAll();
    res.status(200).json(buildings);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ message: 'Database error' });
  }
};

// GET /api/buildings/summary - summary data about the buildings
exports.getSummary = async (req, res) => {
  try {
    const summary = await Building.getSummary();
    res.status(200).json(summary);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ message: 'Database error' });
  }
};

// GET /api/buildings/search?location=North campus - buildings in this location
exports.filterBuildings = async (req, res) => {
  try {
    const location = req.query.location;
    if (!location) {
      const buildings = await Building.getAll();
      return res.status(200).json(buildings);
    }
    const buildings = await Building.getByLocation(location);
    res.status(200).json(buildings);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ message: 'Database error' });
  }
};

// GET /api/buildings/:id - one building by its id
exports.getById = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const building = await Building.getById(id);
    if (!building) {
      return res.status(404).json({ message: 'Building not found' });
    }
    res.status(200).json(building);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ message: 'Database error' });
  }
};

// POST /api/buildings - save a new building in the database
exports.addBuilding = async (req, res) => {
  const { name, location, openTime, closeTime } = req.body || {};

  // Validation before saving
  if (typeof name !== 'string' || !name.trim()) {
    return res.status(400).json({ message: 'name is required' });
  }
  if (typeof location !== 'string' || !location.trim()) {
    return res.status(400).json({ message: 'location is required' });
  }
  if (!isTime(openTime) || !isTime(closeTime)) {
    return res.status(400).json({ message: 'openTime and closeTime must be in the format HH:MM' });
  }
  if (openTime >= closeTime) {
    return res.status(400).json({ message: 'closeTime must be after openTime' });
  }

  try {
    const building = new Building(name.trim(), location.trim(), openTime, closeTime);
    const insertedId = await building.save();
    res.status(201).json({ message: 'Building saved successfully', insertedId });
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ message: 'Database error' });
  }
};

// PUT /api/buildings/:id - update a building (not implemented yet - returns all buildings)
exports.updateBuilding = async (req, res) => {
  try {
    const buildings = await Building.getAll();
    res.status(200).json(buildings);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ message: 'Database error' });
  }
};

// DELETE /api/buildings/:id - delete a building (not implemented yet - returns all buildings)
exports.deleteBuilding = async (req, res) => {
  try {
    const buildings = await Building.getAll();
    res.status(200).json(buildings);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ message: 'Database error' });
  }
};
