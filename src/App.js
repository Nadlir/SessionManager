// src/App.js (Full code)
import React, { useState } from 'react';
import DataViewPage from './components/DataViewPage';
import './App.css'; 

// Initial placeholder data (from previous steps)
const initialClients = [
  { id: 1, name: 'John Doe', phone: '555-1234', email: 'john@example.com' },
  { id: 2, name: 'Jane Smith', phone: '555-5678', email: 'jane@example.com' },
];

const initialSessions = [
  { id: 101, fechaCita: '2025-11-20', pacienteId: 1, description: 'Initial Consultation', monto: 150.00, out: true, reportsRosangela: false },
  { id: 102, fechaCita: '2025-11-18', pacienteId: 2, description: 'Follow-up Session', monto: 100.00, out: false, reportsRosangela: true },
];

const App = () => {
  const [clients, setClients] = useState(initialClients);
  const [sessions, setSessions] = useState(initialSessions);

  // Function to add a new client
  const handleAddClient = (newClient) => {
    setClients(prevClients => [...prevClients, { ...newClient, id: Date.now() }]);
  };

  // --- NEW: Function to delete a client ---
  const handleDeleteClient = (clientId) => {
    setClients(prevClients => prevClients.filter(client => client.id !== clientId));
    // Optionally: You might want to remove sessions associated with this client here too
  };

  // --- NEW: Function to update an existing client ---
  const handleUpdateClient = (updatedClient) => {
    setClients(prevClients => 
      prevClients.map(client => 
        client.id === updatedClient.id ? updatedClient : client
      )
    );
  };
  
  // Function to add a new session
  const handleAddSession = (newSession) => {
    setSessions(prevSessions => [...prevSessions, { ...newSession, id: Date.now() }]);
  };

  // Function to delete a session (Existing)
  const handleDeleteSession = (sessionId) => {
    setSessions(prevSessions => prevSessions.filter(session => session.id !== sessionId));
  };

  // Function to update an existing session (Existing)
  const handleUpdateSession = (updatedSession) => {
    setSessions(prevSessions => 
      prevSessions.map(session => 
        session.id === updatedSession.id ? updatedSession : session
      )
    );
  };

  return (
    <>
      <div className="App">
        <header>
          <h1>Session Manager Dashboard</h1>
        </header>
        <DataViewPage 
          clients={clients} 
          sessions={sessions} 
          addClient={handleAddClient} 
          // --- PASS NEW CLIENT FUNCTIONS ---
          deleteClient={handleDeleteClient} 
          updateClient={handleUpdateClient} 

          addSession={handleAddSession}
          deleteSession={handleDeleteSession} 
          updateSession={handleUpdateSession} 
        />
      </div>
    </>
  );
};

export default App;