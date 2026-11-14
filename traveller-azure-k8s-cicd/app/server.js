const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Traveller App Static Data / Destinations
const destinations = [
  { id: 1, name: 'Vietnam', type: 'Hotels & Houses', rating: 4.8 },
  { id: 2, name: 'Greece', type: 'Hotels & Houses', rating: 4.9 },
  { id: 3, name: 'Fjords - Norway', type: 'Hotels & House', rating: 4.95 },
  { id: 'egypt', name: 'Egypt', type: 'Hotels & Houses', rating: 4.7 }
];

// Liveness & Readiness Probes
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'healthy', app: 'Traveller' });
});

// API endpoint for destinations
app.get('/api/destinations', (req, res) => {
  res.json({ slogan: 'Explore The beauty of The Nature', destinations });
});

if (require.main === module) {
  app.listen(PORT, () => console.log(`Traveller app running on port ${PORT}`));
}

module.exports = app;
