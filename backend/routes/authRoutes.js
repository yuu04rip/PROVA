const express = require('express');
const { OAuth2Client } = require('google-auth-library');
const jwt = require('jsonwebtoken');
const router = express.Router();

// Use environment variables for sensitive data
const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID;
const JWT_SECRET = process.env.JWT_SECRET;
const client = new OAuth2Client(GOOGLE_CLIENT_ID);

// Validate required environment variables
if (!JWT_SECRET) {
  console.error('FATAL ERROR: JWT_SECRET environment variable is not defined');
  process.exit(1);
}

// Input validation middleware
const validateGoogleLoginInput = (req, res, next) => {
  const { token } = req.body;
  if (!token || typeof token !== 'string') {
    return res.status(400).json({ message: 'Token di Google richiesto' });
  }
  next();
};

// Endpoint per il login con Google
router.post('/google-login', validateGoogleLoginInput, async (req, res) => {
  const { token } = req.body;

  try {
    if (!GOOGLE_CLIENT_ID) {
      console.error('GOOGLE_CLIENT_ID non configurato');
      return res.status(500).json({ message: 'Configurazione server incompleta' });
    }

    // Verifica il token di Google
    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();
    const { email, name, picture, sub: googleId } = payload;

    // Genera un token JWT personalizzato
    const customToken = jwt.sign(
      { email, name, googleId },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    return res.status(200).json({
      message: 'Login con Google effettuato con successo',
      token: customToken,
      user: { email, name, picture },
    });
  } catch (error) {
    console.error('Errore durante la verifica del token di Google:', error.message);
    return res.status(401).json({ message: 'Token di Google non valido' });
  }
});

// Endpoint per verificare il token JWT
router.get('/verify', (req, res) => {
  const authHeader = req.headers.authorization;
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Token non fornito' });
  }

  const token = authHeader.substring(7);

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    return res.status(200).json({ valid: true, user: decoded });
  } catch (error) {
    return res.status(401).json({ message: 'Token non valido o scaduto' });
  }
});

module.exports = router;