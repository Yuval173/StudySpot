const db = require('../util/database');

module.exports = class Room {
  constructor(buildingId, name, floor, capacity, hasProjector, hasWhiteboard, isAvailableNow) {
    this.buildingId = buildingId;
    this.name = name;
    this.floor = floor;
    this.capacity = capacity;
    this.hasProjector = hasProjector;
    this.hasWhiteboard = hasWhiteboard;
    this.isAvailableNow = isAvailableNow;
  }

  // INSERT - save this room and return the new id
  async save() {
    const [result] = await db.execute(
      'INSERT INTO rooms (buildingId, name, floor, capacity, hasProjector, hasWhiteboard, isAvailableNow) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [this.buildingId, this.name, this.floor, this.capacity, this.hasProjector, this.hasWhiteboard, this.isAvailableNow]
    );
    return result.insertId;
  }

  // SELECT all rooms
  static async getAll() {
    const [rows] = await db.execute('SELECT * FROM rooms');
    return rows;
  }

  // SELECT one room by id
  static async getById(id) {
    const [rows] = await db.execute('SELECT * FROM rooms WHERE id = ?', [id]);
    return rows[0];
  }

  // SELECT rooms that are available right now
  static async getAvailable() {
    const [rows] = await db.execute('SELECT * FROM rooms WHERE isAvailableNow = TRUE');
    return rows;
  }

  // SELECT rooms with at least this capacity
  static async getByMinCapacity(minCapacity) {
    const [rows] = await db.execute('SELECT * FROM rooms WHERE capacity >= ?', [minCapacity]);
    return rows;
  }
};
