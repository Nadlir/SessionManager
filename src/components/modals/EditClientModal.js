// src/components/modals/EditClientModal.js (NEW FILE)
import React, { useState, useEffect } from 'react';
import './Modal.css'; 

const EditClientModal = ({ isOpen, onClose, onSave, clientData }) => {
    
    const [formData, setFormData] = useState(clientData || {
        name: '',
        phone: '',
        email: '',
    });

    // Update form data when a different client is selected for editing
    useEffect(() => {
        if (clientData) {
            setFormData(clientData);
        }
    }, [clientData]);


    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevData => ({
            ...prevData,
            [name]: value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        const updatedClient = {
            ...formData,
            id: clientData.id, // Preserve the original ID
        };
        
        onSave(updatedClient); 
        onClose();
    };

    if (!isOpen || !clientData) return null;

    return (
        <div className="modal-backdrop">
            <div className="modal-content small-modal">
                <h2>Edit Client</h2>
                <form onSubmit={handleSubmit}>
                    
                    {/* Name */}
                    <div className="form-group">
                        <label htmlFor="name">Name:</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    {/* Phone */}
                    <div className="form-group">
                        <label htmlFor="phone">Phone:</label>
                        <input
                            type="text"
                            id="phone"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    {/* Email */}
                    <div className="form-group">
                        <label htmlFor="email">Email:</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="modal-actions">
                        <button type="submit" className="save-button">Update Client</button>
                        <button type="button" onClick={onClose} className="cancel-button">Cancel</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EditClientModal;