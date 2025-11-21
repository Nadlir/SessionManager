// src/components/modals/AddClientModal.js
import React, { useState } from 'react';
// Import any CSS/styling you are using (e.g., './Modal.css')
import './Modal.css';

const AddClientModal = ({ isOpen, onClose, onSave }) => {
  // 1. State to manage the form inputs
  const [clientData, setClientData] = useState({
    name: '',
    phone: '',
    email: '',
  });

  // 2. Handle input changes and update state
  const handleChange = (e) => {
    const { name, value } = e.target;
    setClientData(prevData => ({
      ...prevData,
      [name]: value,
    }));
  };

  // 3. Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!clientData.name) {
      alert("Client Name is required.");
      return;
    }
    
    // Call the function passed from App.js to save the new client
    onSave(clientData); 

    // Clear the form and close the modal
    setClientData({ name: '', phone: '', email: '' });
    onClose();
  };

  // Do not render the modal if it's not open
  if (!isOpen) return null;

  // 4. Render the Modal Structure
  return (
    // Note: You will need to add CSS/styles for 'modal-backdrop' and 'modal-content' 
    // to make this look like a proper modal window.
    <div className="modal-backdrop">
      <div className="modal-content">
        <h2>Add New Client</h2>
        <form onSubmit={handleSubmit}>
          
          <div className="form-group">
            <label htmlFor="name">Name:</label>
            <input
              type="text"
              id="name"
              name="name"
              value={clientData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone:</label>
            <input
              type="text"
              id="phone"
              name="phone"
              value={clientData.phone}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email:</label>
            <input
              type="email"
              id="email"
              name="email"
              value={clientData.email}
              onChange={handleChange}
            />
          </div>

          <div className="modal-actions">
            <button type="submit" className="save-button">Save Client</button>
            <button type="button" onClick={onClose} className="cancel-button">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddClientModal;