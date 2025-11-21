// src/components/modals/ShowPaymentModal.js
import React from 'react';
import './Modal.css'; 
import './ShowPaymentModal.css'; 

// Helper function to perform all required calculations
const calculatePaymentSummary = (sessions) => {
    // 1. Initial Aggregations based on session data (Monto)
    let totalBilledSessions = 0; // TOTAL BILLED SESSIONS
    let totalOutpatientConsultations = 0; // TOTAL OUTPATIENT CONSULTATIONS
    let totalReportsRosangela = 0; // Reports Rosangela

    sessions.forEach(session => {
        // Must ensure monto is treated as a number
        const monto = parseFloat(session.monto) || 0; 
        
        // Always add to TOTAL BILLED SESSIONS
        totalBilledSessions += monto; 

        // Add to Outpatient if 'out' is true
        if (session.out) {
            totalOutpatientConsultations += monto;
        }

        // Add to Reports Rosangela if 'reportsRosangela' is true
        if (session.reportsRosangela) {
            totalReportsRosangela += monto;
        }
    });

    // 2. Fixed Values
    const totalPaymentCoordination = 15000.00; // TOTAL PAYMENT COORDINATION
    const virtualOrGroups = 0.00; // 15% Virtual/Groups (Fixed at 0)
    const others = 0.00; // OTHERS (Fixed at empty/0)

    // 3. Dependent Totals
    const totalDiversa = 
        totalBilledSessions + 
        totalOutpatientConsultations + 
        totalReportsRosangela + 
        totalPaymentCoordination; // TOTAL DIVERSA

    // 4. Percentage Deductions
    const sessions40Percent = totalBilledSessions * 0.40; // 40% SESSIONS
    const outpatient20Percent = totalOutpatientConsultations * 0.20; // 20% OUTPATIENT
    
    // 5. Final Calculations
    const totalToBePayed = 
        totalDiversa - 
        sessions40Percent - 
        outpatient20Percent; // TOTAL TO BE PAYED

    const taxes10Percent = totalToBePayed * 0.10; // %10% TAXES

    const netPayment = totalToBePayed - taxes10Percent; // NET PAYMENT

    // Return the calculated summary object
    return {
        totalBilledSessions,
        totalOutpatientConsultations,
        totalReportsRosangela,
        totalPaymentCoordination,
        totalDiversa,
        sessions40Percent,
        outpatient20Percent,
        virtualOrGroups,
        others,
        totalToBePayed,
        taxes10Percent,
        netPayment,
    };
};

const ShowPaymentModal = ({ isOpen, onClose, sessions }) => {
    if (!isOpen) return null;

    // Perform calculations when the modal opens
    const summary = calculatePaymentSummary(sessions);

    // Map the calculation results to display labels
    const displaySummary = [
        { label: "TOTAL BILLED SESSIONS", value: summary.totalBilledSessions },
        { label: "TOTAL OUTPATIENT CONSULTATIONS", value: summary.totalOutpatientConsultations },
        { label: "Reports Rosangela", value: summary.totalReportsRosangela },
        { label: "TOTAL PAYMENT COORDINATION", value: summary.totalPaymentCoordination },
        { label: "TOTAL DIVERSA", value: summary.totalDiversa },
        { label: "40% SESSIONS", value: summary.sessions40Percent, isDeduction: true },
        { label: "20% OUTPATIENT", value: summary.outpatient20Percent, isDeduction: true },
        { label: "15% Virtual/Groups", value: summary.virtualOrGroups, isDeduction: true },
        { label: "OTHERS", value: summary.others, isDeduction: true },
        { label: "TOTAL TO BE PAYED", value: summary.totalToBePayed, isFinal: true },
        { label: "%10% TAXES", value: summary.taxes10Percent, isTax: true },
        { label: "NET PAYMENT", value: summary.netPayment, isNet: true },
    ];

    return (
        <div className="modal-backdrop">
            <div className="modal-content">
                <h2>Payment Report Summary</h2>
                <div className="payment-list-grid">
                    {displaySummary.map((item) => (
                        <div key={item.label} className={`payment-item ${item.isFinal ? 'final-total' : ''} ${item.isNet ? 'net-payment' : ''}`}>
                            {/* Label */}
                            <span className="payment-label">{item.label}:</span>
                            {/* Value, formatted as currency */}
                            <strong className="payment-value">
                                {item.isDeduction && '(-)'}
                                $ {item.value.toFixed(2)}
                            </strong>
                        </div>
                    ))}
                </div>
                <button onClick={onClose} className="close-button">Close Report</button>
            </div>
        </div>
    );
};

export default ShowPaymentModal;