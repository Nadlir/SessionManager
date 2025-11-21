// src/components/modals/AddSessionModal.js
import React, { useState } from 'react';
import './Modal.css';

const AddSessionModal = ({ isOpen, onClose, clients, onSave }) => {
  // 1. State to manage the new session inputs
  const [sessionData, setSessionData] = useState({
    fechaCita: '',
    pacienteId: '', // Will store the ID of the selected client
    description: '',
    monto: 0,
    out: false,
    reportsRosangela: false,
  });

  // 2. Handle changes for all form elements
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    // Handle booleans (checkboxes) differently from text/numbers
    setSessionData(prevData => ({
      ...prevData,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  // 3. Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!sessionData.fechaCita || !sessionData.pacienteId || sessionData.monto <= 0) {
      alert("Date, Client, and Monto are required fields.");
      return;
    }
    
    // Ensure Monto is a number
    const finalSession = {
        ...sessionData,
        monto: parseFloat(sessionData.monto)
    };

    // Call the function passed from App.js to save the new session
    onSave(finalSession); 

    // Reset form to initial state and close
    setSessionData({ 
        fechaCita: '', 
        pacienteId: '', 
        description: '', 
        monto: 0, 
        out: false, 
        reportsRosangela: false 
    });
    onClose();
  };

  if (!isOpen) return null;

  // 4. Render the Modal Structure
  return (
    <div className="modal-backdrop">
      <div className="modal-content">
        <h2>Add New Session</h2>
        <form onSubmit={handleSubmit}>
          
          {/* 1. Fecha cita (Date) */}
          <div className="form-group">
            <label htmlFor="fechaCita">Fecha cita (Date):</label>
            <input
              type="date"
              id="fechaCita"
              name="fechaCita"
              value={sessionData.fechaCita}
              onChange={handleChange}
              required
            />
          </div>

          {/* 2. Paciente (Dropdown from Clients list) */}
          <div className="form-group">
            <label htmlFor="pacienteId">Paciente (Client):</label>
            <select
              id="pacienteId"
              name="pacienteId"
              value={sessionData.pacienteId}
              onChange={handleChange}
              required
            >
              <option value="" disabled>Select a Client</option>
              {/* Map through the clients array to populate options */}
              {clients.map(client => (
                <option key={client.id} value={client.id}>
                  {client.name}
                </option>
              ))}
            </select>
          </div>

          {/* 3. Description */}
          <div className="form-group">
            <label htmlFor="description">Description:</label>
            <input
              type="text"
              id="description"
              name="description"
              value={sessionData.description}
              onChange={handleChange}
            />
          </div>

          {/* 4. Monto (Amount) */}
          <div className="form-group">
            <label htmlFor="monto">Monto (Amount):</label>
            <input
              type="number"
              id="monto"
              name="monto"
              value={sessionData.monto}
              onChange={handleChange}
              min="0.01"
              step="0.01"
              required
            />
          </div>

          {/* 5. Out? (Boolean Checkbox) */}
          <div className="form-group-checkbox">
            <label htmlFor="out">Out? (Outpatient Consultation):</label>
            <input
              type="checkbox"
              id="out"
              name="out"
              checked={sessionData.out}
              onChange={handleChange}
            />
          </div>

          {/* 6. Reports Rosangela (Boolean Checkbox) */}
          <div className="form-group-checkbox">
            <label htmlFor="reportsRosangela">Reports Rosangela:</label>
            <input
              type="checkbox"
              id="reportsRosangela"
              name="reportsRosangela"
              checked={sessionData.reportsRosangela}
              onChange={handleChange}
            />
          </div>

          <div className="modal-actions">
            <button type="submit" className="save-button">Save Session</button>
            <button type="button" onClick={onClose} className="cancel-button">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddSessionModal;