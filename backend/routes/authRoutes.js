const express = require('express');
const { OAuth2Client } = require('google-auth-library');
const jwt = require('jsonwebtoken'); // Per creare token JWT (opzionale)
const router = express.Router();

const GOOGLE_CLIENT_ID = '723696423178-rkid85vchda0cm9qp85t76rfu715fatt.apps.googleusercontent.com'; // Sostituisci con il tuo client ID
const client = new OAuth2Client(GOOGLE_CLIENT_ID);

// Endpoint per il login con Google
router.post('/google-login', async (req, res) => {
  const { token } = req.body;

  try {
    // Verifica il token di Google
    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload(); // Contiene i dati dell'utente (es. email, nome)
    const { email, name, picture } = payload;

    // Puoi aggiungere qui la logica per salvare l'utente nel database, se necessario.

    // Genera un token JWT personalizzato (opzionale)
    const customToken = jwt.sign({ email, name }, 'your_jwt_secret', { expiresIn: '1h' });

    return res.status(200).json({
      message: 'Login con Google effettuato con successo',
      token: customToken, // Restituisci il token JWT al client
      user: { email, name, picture },
    });
  } catch (error) {
    console.error('Errore durante la verifica del token di Google:', error);
    return res.status(401).json({ message: 'Token di Google non valido' });
  }
});

module.exports = router;