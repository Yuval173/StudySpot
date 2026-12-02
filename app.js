const express = require('express');

const roomsRouter = require('./routes/rooms');
const buildingsRouter = require('./routes/buildings');

const app = express();
const PORT = process.env.PORT || 3000;

// Read JSON from the request body (req.body)
app.use(express.json());

// Home route
app.get('/', (req, res) => {
  res.json({ message: 'StudySpot API is running' });
});

// Entity routes
app.use('/api/rooms', roomsRouter);
app.use('/api/buildings', buildingsRouter);

// Error route - any path that does not exist
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

app.listen(PORT, () => {
  console.log(`StudySpot server is running on http://localhost:${PORT}`);
});
