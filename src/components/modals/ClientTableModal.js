// src/components/modals/ClientTableModal.js (NEW FILE)
import React, { useState } from 'react';
import AddClientModal from './AddClientModal';
import EditClientModal from './EditClientModal'; 
import './Modal.css'; 
import './ClientTableModal.css'; 

const ClientTableModal = ({ isOpen, onClose, clients, addClient, deleteClient, updateClient }) => {
    
    // State to manage the Add New Client modal within this modal
    const [isAddClientModalOpen, setIsAddClientModalOpen] = useState(false);
    
    // State to manage the Edit Client modal
    const [isEditClientModalOpen, setIsEditClientModalOpen] = useState(false);
    const [clientToEdit, setClientToEdit] = useState(null);

    // Handlers for client actions
    const handleDelete = (client) => {
        if (window.confirm(`Are you sure you want to delete client: ${client.name}?`)) {
            deleteClient(client.id);
        }
    };
    
    const handleEdit = (client) => {
        setClientToEdit(client);
        setIsEditClientModalOpen(true);
    };

    if (!isOpen) return null;

    return (
        <div className="modal-backdrop">
            <div className="modal-content client-table-modal">
                <div className="modal-header">
                    <h2>Patients List</h2>
                    <button className="icon-button small-icon-button" onClick={() => setIsAddClientModalOpen(true)}>
                        <img src="/icons/new-patient.png" alt="Add New Client" />
                        <span>Add New Client</span>
                    </button>
                </div>

                <div className="table-container-modal">
                    <table>
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Phone</th>
                                <th>Email</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {clients.map((client) => (
                                <tr key={client.id}>
                                    <td>{client.name}</td>
                                    <td>{client.phone}</td>
                                    <td>{client.email}</td>
                                    <td className="action-buttons-client">
                                        <button 
                                            className="edit-button icon-only-button" 
                                            onClick={() => handleEdit(client)}
                                            title="Edit Client" 
                                        >
                                            <img src="/icons/edit-icon.png" alt="Edit" />
                                        </button>
                                        <button 
                                            className="delete-button icon-only-button" 
                                            onClick={() => handleDelete(client)}
                                            title="Delete Client" 
                                        >
                                            <img src="/icons/delete-icon.png" alt="Delete" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            {clients.length === 0 && (
                                <tr>
                                    <td colSpan="4" style={{ textAlign: 'center' }}>No clients recorded yet.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                <button onClick={onClose} className="cancel-button close-button">Close</button>

                {/* Modals triggered from here */}
                <AddClientModal
                    isOpen={isAddClientModalOpen}
                    onClose={() => setIsAddClientModalOpen(false)}
                    onSave={addClient}
                />

                <EditClientModal
                    isOpen={isEditClientModalOpen}
                    onClose={() => { setIsEditClientModalOpen(false); setClientToEdit(null); }}
                    clientData={clientToEdit}
                    onSave={updateClient}
                />
            </div>
        </div>
    );
};

export default ClientTableModal;