const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/authRoutes'); // Importa authRoutes

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Monta le rotte di autenticazione
app.use('/api/auth', authRoutes);

app.get('/', (req, res) => {
  res.send('Backend funzionante');
});

app.listen(PORT, () => {
  console.log(`Backend avviato su http://localhost:${PORT}`);
});