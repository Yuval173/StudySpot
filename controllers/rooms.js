// Rooms controller - handles the requests for the Rooms entity
const Room = require('../models/rooms');

// GET /api/rooms - all rooms
exports.getRooms = async (req, res) => {
  try {
    const rooms = await Room.getAll();
    res.status(200).json(rooms);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ message: 'Database error' });
  }
};

// GET /api/rooms/available - rooms that are free right now
exports.getAvailableRooms = async (req, res) => {
  try {
    const rooms = await Room.getAvailable();
    res.status(200).json(rooms);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ message: 'Database error' });
  }
};

// GET /api/rooms/search?minCapacity=6 - rooms with at least this capacity
exports.filterRooms = async (req, res) => {
  try {
    const minCapacity = req.query.minCapacity;
    if (!minCapacity) {
      const rooms = await Room.getAll();
      return res.status(200).json(rooms);
    }
    if (!Number.isFinite(Number(minCapacity))) {
      return res.status(400).json({ message: 'minCapacity must be a number' });
    }
    const rooms = await Room.getByMinCapacity(Number(minCapacity));
    res.status(200).json(rooms);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ message: 'Database error' });
  }
};

// GET /api/rooms/:id - one room by its id
exports.getById = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const room = await Room.getById(id);
    if (!room) {
      return res.status(404).json({ message: 'Room not found' });
    }
    res.status(200).json(room);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ message: 'Database error' });
  }
};

// POST /api/rooms - save a new room in the database
exports.addRoom = async (req, res) => {
  const { buildingId, name, floor, capacity, hasProjector = false, hasWhiteboard = false, isAvailableNow = true } = req.body || {};

  // Validation before saving
  if (typeof buildingId !== 'number' || !Number.isInteger(buildingId) || buildingId < 1) {
    return res.status(400).json({ message: 'buildingId must be a positive whole number' });
  }
  if (typeof name !== 'string' || !name.trim()) {
    return res.status(400).json({ message: 'name is required' });
  }
  if (typeof floor !== 'number' || !Number.isInteger(floor)) {
    return res.status(400).json({ message: 'floor must be a whole number' });
  }
  if (typeof capacity !== 'number' || !Number.isInteger(capacity) || capacity < 1) {
    return res.status(400).json({ message: 'capacity must be a positive whole number' });
  }
  if (typeof hasProjector !== 'boolean' || typeof hasWhiteboard !== 'boolean' || typeof isAvailableNow !== 'boolean') {
    return res.status(400).json({ message: 'hasProjector, hasWhiteboard and isAvailableNow must be true or false' });
  }

  try {
    const room = new Room(buildingId, name.trim(), floor, capacity, hasProjector, hasWhiteboard, isAvailableNow);
    const insertedId = await room.save();
    res.status(201).json({ message: 'Room saved successfully', insertedId });
  } catch (error) {
    // The building does not exist (foreign key)
    if (error.code === 'ER_NO_REFERENCED_ROW_2') {
      return res.status(400).json({ message: 'Building not found' });
    }
    console.error('Database error:', error);
    res.status(500).json({ message: 'Database error' });
  }
};

// PUT /api/rooms/:id - update a room (not implemented yet - returns all rooms)
exports.updateRoom = async (req, res) => {
  try {
    const rooms = await Room.getAll();
    res.status(200).json(rooms);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ message: 'Database error' });
  }
};

// DELETE /api/rooms/:id - delete a room (not implemented yet - returns all rooms)
exports.deleteRoom = async (req, res) => {
  try {
    const rooms = await Room.getAll();
    res.status(200).json(rooms);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ message: 'Database error' });
  }
};
