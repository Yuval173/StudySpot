# StudySpot – Server

REST API for StudySpot, a web app for booking study rooms on campus.

- Exercise 1: Express server with two entities (Rooms, Buildings) returning static JSON.
- Exercise 2: Added controllers - each route calls a controller function.
- Exercise 3: Added models and MySQL - saving (POST) and reading (GET) are done against the database.

## Team

- Moshe Cohen
- Yonatan Arad
- Yuval Abudi

## Run

1. Create the database: open `sql/setup.sql` in MySQL Workbench and run it.
2. Copy `.env.example` to `.env` and put your MySQL password in it.
3. Install and start:

```bash
npm install
npm start
```

The server runs on http://localhost:3000

## Routes

| Method | Controller function | URL | Returns |
|---|---|---|---|
| GET | `roomsController.getRooms` | `/api/rooms` | Array of all study rooms |
| GET | `roomsController.getAvailableRooms` | `/api/rooms/available` | Rooms that are available right now |
| GET | `roomsController.filterRooms` | `/api/rooms/search?minCapacity=6` | Rooms with at least this capacity |
| GET | `roomsController.getById` | `/api/rooms/:id` | One room (or 404) |
| POST | `roomsController.addRoom` | `/api/rooms` | Saves a room – 201 with `insertedId` (or 400) |
| PUT | `roomsController.updateRoom` | `/api/rooms/:id` | Not implemented yet – returns all rooms |
| DELETE | `roomsController.deleteRoom` | `/api/rooms/:id` | Not implemented yet – returns all rooms |
| GET | `buildingsController.getBuildings` | `/api/buildings` | Array of all campus buildings |
| GET | `buildingsController.getSummary` | `/api/buildings/summary` | Summary data about the buildings |
| GET | `buildingsController.filterBuildings` | `/api/buildings/search?location=North campus` | Buildings in this location |
| GET | `buildingsController.getById` | `/api/buildings/:id` | One building (or 404) |
| POST | `buildingsController.addBuilding` | `/api/buildings` | Saves a building – 201 with `insertedId` (or 400) |
| PUT | `buildingsController.updateBuilding` | `/api/buildings/:id` | Not implemented yet – returns all buildings |
| DELETE | `buildingsController.deleteBuilding` | `/api/buildings/:id` | Not implemented yet – returns all buildings |

Any other path returns `404 { "message": "Route not found" }`. A database problem returns `500 { "message": "Database error" }`.

### Example POST bodies (Postman → Body → raw → JSON)

`POST /api/buildings`
```json
{ "name": "Sports Center", "location": "East campus", "openTime": "07:00", "closeTime": "23:00" }
```

`POST /api/rooms`
```json
{ "buildingId": 1, "name": "Room 301", "floor": 3, "capacity": 6, "hasProjector": true, "hasWhiteboard": false, "isAvailableNow": true }
```

## Folder structure

```
StudySpot/
├── app.js
├── package.json
├── .env.example
├── routes/
│   ├── rooms.js
│   └── buildings.js
├── controllers/
│   ├── rooms.js
│   └── buildings.js
├── models/
│   ├── rooms.js
│   └── buildings.js
├── util/
│   └── database.js
└── sql/
    └── setup.sql
```
