const db = require('../util/database');

module.exports = class Building {
  constructor(name, location, openTime, closeTime) {
    this.name = name;
    this.location = location;
    this.openTime = openTime;
    this.closeTime = closeTime;
  }

  // INSERT - save this building and return the new id
  async save() {
    const [result] = await db.execute(
      'INSERT INTO buildings (name, location, openTime, closeTime) VALUES (?, ?, ?, ?)',
      [this.name, this.location, this.openTime, this.closeTime]
    );
    return result.insertId;
  }

  // SELECT all buildings
  static async getAll() {
    const [rows] = await db.execute('SELECT * FROM buildings');
    return rows;
  }

  // SELECT one building by id
  static async getById(id) {
    const [rows] = await db.execute('SELECT * FROM buildings WHERE id = ?', [id]);
    return rows[0];
  }

  // SELECT buildings in this location
  static async getByLocation(location) {
    const [rows] = await db.execute('SELECT * FROM buildings WHERE location = ?', [location]);
    return rows;
  }

  // SELECT summary data about the buildings and their rooms
  static async getSummary() {
    const [[buildings]] = await db.execute('SELECT COUNT(*) AS totalBuildings FROM buildings');
    const [[rooms]] = await db.execute('SELECT COUNT(*) AS totalRooms, COALESCE(SUM(capacity), 0) AS totalCapacity FROM rooms');
    const [latest] = await db.execute('SELECT name, closeTime FROM buildings ORDER BY closeTime DESC LIMIT 1');

    return {
      totalBuildings: buildings.totalBuildings,
      totalRooms: rooms.totalRooms,
      totalCapacity: Number(rooms.totalCapacity),
      openLatest: latest[0] || null,
    };
  }
};
