import React, { useState, useEffect, useCallback } from 'react';
import { GoogleOAuthProvider, GoogleLogin } from '@react-oauth/google';
import axios from 'axios';
import './App.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';
const GOOGLE_CLIENT_ID = process.env.REACT_APP_GOOGLE_CLIENT_ID || '';

// Configure axios defaults
axios.defaults.baseURL = API_URL;

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Check for existing token on mount
  useEffect(() => {
    const token = localStorage.getItem('authToken');
    const savedUser = localStorage.getItem('user');
    
    if (token && savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        localStorage.removeItem('authToken');
        localStorage.removeItem('user');
      }
    }
    setLoading(false);
  }, []);

  const handleGoogleSuccess = useCallback(async (credentialResponse) => {
    setLoading(true);
    setError('');
    
    try {
      const response = await axios.post('/api/auth/google-login', {
        token: credentialResponse.credential
      });
      
      const { token, user: userData } = response.data;
      
      localStorage.setItem('authToken', token);
      localStorage.setItem('user', JSON.stringify(userData));
      setUser(userData);
    } catch (err) {
      console.error('Login error:', err);
      setError(err.response?.data?.message || 'Errore durante il login');
    } finally {
      setLoading(false);
    }
  }, []);

  const handleLogout = useCallback(() => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    setUser(null);
  }, []);

  if (loading) {
    return (
      <div className="App">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Caricamento...</p>
        </div>
      </div>
    );
  }

  return (
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <div className="App">
        <header className="App-header">
          <div className="logo-container">
            <span className="logo-icon">🏦</span>
            <h1>Banking App</h1>
          </div>
          {user && (
            <button className="logout-btn" onClick={handleLogout}>
              Esci
            </button>
          )}
        </header>

        <main className="App-main">
          {user ? (
            <Dashboard user={user} />
          ) : (
            <LoginPage 
              onSuccess={handleGoogleSuccess}
              error={error}
            />
          )}
        </main>

        <footer className="App-footer">
          <p>© 2024 Banking App - Tutti i diritti riservati</p>
        </footer>
      </div>
    </GoogleOAuthProvider>
  );
}

function LoginPage({ onSuccess, error }) {
  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Benvenuto</h2>
        <p>Accedi al tuo conto bancario</p>
        
        {error && <div className="error-message">{error}</div>}
        
        <div className="google-login-wrapper">
          <GoogleLogin
            onSuccess={onSuccess}
            onError={() => console.log('Login Failed')}
            theme="outline"
            size="large"
            text="signin_with"
            shape="rectangular"
          />
        </div>
        
        <div className="login-info">
          <p>Accedi in modo sicuro con il tuo account Google</p>
        </div>
      </div>
    </div>
  );
}

function Dashboard({ user }) {
  const [balance] = useState(15234.50);
  
  return (
    <div className="dashboard">
      <div className="welcome-section">
        <div className="user-info">
          {user.picture && (
            <img 
              src={user.picture} 
              alt={user.name} 
              className="user-avatar"
            />
          )}
          <div>
            <h2>Ciao, {user.name}!</h2>
            <p>{user.email}</p>
          </div>
        </div>
      </div>

      <div className="balance-card">
        <h3>Saldo Disponibile</h3>
        <p className="balance-amount">€ {balance.toLocaleString('it-IT', { minimumFractionDigits: 2 })}</p>
      </div>

      <div className="actions-grid">
        <ActionCard 
          icon="💸" 
          title="Trasferisci" 
          description="Invia denaro"
        />
        <ActionCard 
          icon="📊" 
          title="Movimenti" 
          description="Storico operazioni"
        />
        <ActionCard 
          icon="💳" 
          title="Carte" 
          description="Gestisci carte"
        />
        <ActionCard 
          icon="📱" 
          title="Ricarica" 
          description="Ricarica telefono"
        />
      </div>

      <div className="recent-transactions">
        <h3>Ultime Operazioni</h3>
        <TransactionList />
      </div>
    </div>
  );
}

function ActionCard({ icon, title, description }) {
  return (
    <div className="action-card">
      <span className="action-icon">{icon}</span>
      <h4>{title}</h4>
      <p>{description}</p>
    </div>
  );
}

function TransactionList() {
  const transactions = [
    { id: 1, description: 'Supermercato', amount: -45.30, date: '28 Nov' },
    { id: 2, description: 'Stipendio', amount: 2500.00, date: '27 Nov' },
    { id: 3, description: 'Netflix', amount: -12.99, date: '25 Nov' },
    { id: 4, description: 'Bonifico ricevuto', amount: 150.00, date: '24 Nov' },
  ];

  return (
    <div className="transaction-list">
      {transactions.map(tx => (
        <div key={tx.id} className="transaction-item">
          <div className="transaction-info">
            <span className="transaction-desc">{tx.description}</span>
            <span className="transaction-date">{tx.date}</span>
          </div>
          <span className={`transaction-amount ${tx.amount >= 0 ? 'positive' : 'negative'}`}>
            {tx.amount >= 0 ? '+' : ''}€ {Math.abs(tx.amount).toLocaleString('it-IT', { minimumFractionDigits: 2 })}
          </span>
        </div>
      ))}
    </div>
  );
}

export default App;
