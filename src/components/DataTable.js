// src/components/DataTable.js (Full code)
import React from 'react';
import './DataTable.css';

const DataTable = ({ sessions, clients, onEdit, onDelete }) => {
  const getClientName = (pacienteId) => {
    const client = clients.find(c => c.id === pacienteId); 
    return client ? client.name : 'Unknown Client';
  };

  const handleDelete = (session) => {
    if (window.confirm(`Are you sure you want to delete the session for ${getClientName(session.pacienteId)} on ${session.fechaCita}?`)) {
      onDelete(session.id);
    }
  };

  return (
    <div className="table-container">
      <h3>Session Data</h3>
      <table>
        <thead>
          <tr>
            <th>Fecha cita</th>
            <th>Paciente</th>
            <th>Description</th>
            <th>Monto</th>
            <th>Out?</th>
            <th>Reports Rosangela</th>
            <th>Actions</th> 
          </tr>
        </thead>
        <tbody>
          {sessions.map((session) => (
            <tr key={session.id}>
              <td>{session.fechaCita}</td>
              <td>{getClientName(session.pacienteId)}</td>
              <td>{session.description}</td>
              <td>$ {session.monto.toFixed(2)}</td>
              <td>{session.out ? 'Yes' : 'No'}</td>
              <td>{session.reportsRosangela ? 'Yes' : 'No'}</td>

              <td className="action-buttons">
                {/* --- UPDATED: EDIT BUTTON WITH ICON --- */}
                <button 
                  className="edit-button icon-only-button" 
                  onClick={() => onEdit(session)}
                  title="Edit Session" // Add a title for accessibility
                >
                  <img src="/icons/edit-icon.png" alt="Edit" />
                </button>
                {/* --- UPDATED: DELETE BUTTON WITH ICON --- */}
                <button 
                  className="delete-button icon-only-button" 
                  onClick={() => handleDelete(session)}
                  title="Delete Session" // Add a title for accessibility
                >
                  <img src="/icons/delete-icon.png" alt="Delete" />
                </button>
              </td>
            </tr>
          ))}
          {sessions.length === 0 && (
            <tr>
              <td colSpan="7" style={{ textAlign: 'center' }}>No sessions recorded yet.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default DataTable;