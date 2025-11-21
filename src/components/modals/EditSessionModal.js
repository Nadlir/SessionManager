// src/components/modals/EditSessionModal.js (NEW FILE)
import React, { useState, useEffect } from 'react';
import './Modal.css'; 

const EditSessionModal = ({ isOpen, onClose, clients, onSave, sessionData }) => {
  // Use state to manage the form inputs, initialized with existing sessionData
  const [formData, setFormData] = useState(sessionData || {
    fechaCita: '',
    pacienteId: '',
    description: '',
    monto: 0,
    out: false,
    reportsRosangela: false,
  });

  // Effect to re-initialize form data when a new sessionData object is passed (when the modal opens/changes session)
  useEffect(() => {
    if (sessionData) {
      setFormData({
        ...sessionData,
        // Ensure date is formatted correctly for input[type="date"]
        fechaCita: sessionData.fechaCita.split('T')[0],
      });
    }
  }, [sessionData]);


  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prevData => ({
      ...prevData,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Pass the session ID back to the update function
    const updatedSession = {
        ...formData,
        id: sessionData.id, // Ensure the original ID is preserved
        monto: parseFloat(formData.monto)
    };

    onSave(updatedSession); 
    onClose();
  };

  if (!isOpen || !sessionData) return null; // Do not render if closed or no data

  return (
    <div className="modal-backdrop">
      <div className="modal-content">
        <h2>Edit Session for: {clients.find(c => c.id === formData.pacienteId)?.name || 'Unknown'}</h2>
        <form onSubmit={handleSubmit}>
          
          {/* 1. Fecha cita (Date) */}
          <div className="form-group">
            <label htmlFor="fechaCita">Fecha cita (Date):</label>
            <input
              type="date"
              id="fechaCita"
              name="fechaCita"
              value={formData.fechaCita}
              onChange={handleChange}
              required
            />
          </div>

          {/* 2. Paciente (Dropdown from Clients list) - Read-only in edit mode, usually */}
          <div className="form-group">
            <label htmlFor="pacienteId">Paciente (Client):</label>
            <select
              id="pacienteId"
              name="pacienteId"
              value={formData.pacienteId}
              onChange={handleChange}
              required
            >
              <option value="" disabled>Select a Client</option>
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
              value={formData.description}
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
              value={formData.monto}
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
              checked={formData.out}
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
              checked={formData.reportsRosangela}
              onChange={handleChange}
            />
          </div>

          <div className="modal-actions">
            <button type="submit" className="save-button">Update Session</button>
            <button type="button" onClick={onClose} className="cancel-button">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditSessionModal;