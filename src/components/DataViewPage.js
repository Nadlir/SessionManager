// src/components/DataViewPage.js (Full code)
import React, { useState } from 'react';
import DataTable from './DataTable';
import AddClientModal from './modals/AddClientModal';
import AddSessionModal from './modals/AddSessionModal';
import ShowPaymentModal from './modals/ShowPaymentModal';
import EditSessionModal from './modals/EditSessionModal';
// --- NEW IMPORT ---
import ClientTableModal from './modals/ClientTableModal'; 
import './DataViewPage.css'; 

const DataViewPage = ({ 
  sessions, 
  clients, 
  addClient, 
  deleteClient, // NEW
  updateClient, // NEW
  addSession,
  deleteSession, 
  updateSession 
}) => {
  // State for old AddClientModal is replaced/repurposed:
  // const [isClientModalOpen, setIsClientModalOpen] = useState(false); 
  const [isSessionModalOpen, setIsSessionModalOpen] = useState(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [sessionToEdit, setSessionToEdit] = useState(null);

  // --- NEW STATE: Client Table Modal ---
  const [isClientTableModalOpen, setIsClientTableModalOpen] = useState(false);

  // Function to handle opening the Edit Modal for sessions (Existing)
  const handleEdit = (session) => {
    setSessionToEdit(session);
    setIsEditModalOpen(true);
  };


  return (
    <div className="data-view-container">
      {/* --- Control Buttons with Icons --- */}
      <div className="header-controls">
        
        {/* --- UPDATED: Button to show all Clients/Patients --- */}
        <button className="icon-button" onClick={() => setIsClientTableModalOpen(true)}>
          <img src="/icons/new-patient.png" alt="View Patients" />
          <span>Patients</span> 
        </button>

        {/* Button to add a new session (Season) */}
        <button className="icon-button" onClick={() => setIsSessionModalOpen(true)}>
          <img src="/icons/new-session.png" alt="Add New Session" />
          <span>Add New Session</span>
        </button>

        {/* Button to show the payment calculation */}
        <button className="icon-button" onClick={() => setIsPaymentModalOpen(true)}>
          <img src="/icons/salary.png" alt="Show Payment" />
          <span>Show Payment</span>
        </button>
      </div>

      {/* --- Data Table (Sessions) --- */}
      <DataTable 
        sessions={sessions} 
        clients={clients} 
        onEdit={handleEdit}
        onDelete={deleteSession}
      />

      {/* --- Modals --- */}
      {/* AddClientModal will be rendered inside ClientTableModal now, but we keep the file for structure */}
      
      <AddSessionModal
        isOpen={isSessionModalOpen}
        onClose={() => setIsSessionModalOpen(false)}
        clients={clients} 
        onSave={addSession} 
      />

      <ShowPaymentModal
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        sessions={sessions} 
      />

      <EditSessionModal
        isOpen={isEditModalOpen}
        onClose={() => { setIsEditModalOpen(false); setSessionToEdit(null); }}
        sessionData={sessionToEdit}
        clients={clients}
        onSave={updateSession} 
      />

      {/* --- NEW: Client Table Modal --- */}
      <ClientTableModal
        isOpen={isClientTableModalOpen}
        onClose={() => setIsClientTableModalOpen(false)}
        clients={clients}
        addClient={addClient}
        deleteClient={deleteClient}
        updateClient={updateClient}
      />
    </div>
  );
};

export default DataViewPage;