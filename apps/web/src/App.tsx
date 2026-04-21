import React from 'react';

export default function App() {
  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center', 
      minHeight: '100vh',
      backgroundColor: '#FDFCF0', // Cor Creme
      textAlign: 'center',
      padding: '20px'
    }}>
      <div style={{ marginBottom: '30px' }}>
        <h1 style={{ color: '#CC7E5C', fontSize: '3.5rem', margin: '0', fontWeight: 'bold' }}>
          Terra Conecta
        </h1>
        <p style={{ color: '#6B8E23', fontSize: '1.5rem', fontWeight: '600', fontStyle: 'italic' }}>
          Mulheres do Campo
        </p>
      </div>
      
      <div style={{ fontSize: '6rem', margin: '30px 0' }}>
        🌱
      </div>

      <button 
        onClick={() => alert('IAGRO: Olá! Como posso ajudar no seu quintal hoje?')}
        style={{
          backgroundColor: '#CC7E5C',
          color: 'white',
          border: 'none',
          padding: '20px 40px',
          borderRadius: '20px',
          fontSize: '1.3rem',
          fontWeight: 'bold',
          cursor: 'pointer',
          boxShadow: '0 4px 15px rgba(204, 126, 92, 0.3)',
          transition: 'transform 0.2s'
        }}
      >
        Falar com o IAGRO
      </button>

      <footer style={{ marginTop: 'auto', color: '#4A3728', opacity: 0.6, fontSize: '0.9rem' }}>
        Apoio à Agricultura Familiar
      </footer>
    </div>
  );
}