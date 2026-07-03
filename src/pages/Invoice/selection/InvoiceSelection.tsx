import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import InvoiceTable from '../components/InvoiceTable';
import SelectedInvoicesList from '../components/SelectedInvoiceList';
import { invoiceService, Invoice } from '../Data/mockInvoices';
import { useInvoices } from '../../../context/InvoiceContext';
import Button from 'src/components/common/Button';

export default function InvoiceSelection() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const { selectedInvoices, setSelectedInvoices } = useInvoices();
  const navigate = useNavigate();

  useEffect(() => {
    fetchInvoices();
  }, []);

  async function fetchInvoices() {
    try {
      setLoading(true);
      const invoiceData = await invoiceService.getAllInvoices();
      setInvoices(invoiceData);
      setError(null);
    } catch (err) {
      console.error('Error fetching invoices:', err);
      setError('Failed to load invoices. Please try again later.');
    } finally {
      setLoading(false);
    }
  }

  const handleProceed = () => {
    if (selectedInvoices.length > 0) {
      navigate('/invoice/download');
    }
  };

  const selectedInvoicesData = invoices.filter(invoice => 
    selectedInvoices.includes(invoice.invoiceId)
  );

  return (
    <div className="invoice-selection-container">
      <style>
        {`
          .invoice-selection-container {
            padding: 20px;
          }
          
          .invoice-selection-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 20px;
          }
          
          .invoice-selection-title {
            font-size: 24px;
            color: #0066cc;
          }
          
          .invoice-selection-count {
            background-color: #0066cc;
            color: white;
            padding: 5px 10px;
            border-radius: 20px;
            font-size: 14px;
            font-weight: bold;
          }
          
          .invoice-selection-actions {
            margin-top: 30px;
            display: flex;
            justify-content: flex-end;
          }
          
          .loading-container {
            text-align: center;
            padding: 40px;
            color: #666;
          }
          
          .error-container {
            background-color: #f8d7da;
            color: #721c24;
            padding: 15px;
            border-radius: 4px;
            margin-bottom: 20px;
          }
          
          .proceed-button {
            background-color: #28a745;
            color: white;
            padding: 10px 25px;
            border: none;
            border-radius: 4px;
            font-size: 16px;
            font-weight: bold;
            cursor: pointer;
            transition: background-color 0.3s;
          }
          
          .proceed-button:hover {
            background-color: #218838;
          }
          
          .proceed-button:disabled {
            background-color: #cccccc;
            cursor: not-allowed;
          }
        `}
      </style>
      <div className="invoice-selection-header">
        <h2 className="invoice-selection-title">Select Invoices</h2>
        {selectedInvoices.length > 0 && (
          <span className="invoice-selection-count">
            {selectedInvoices.length} selected
          </span>
        )}
      </div>
      
      {error && <div className="error-container">{error}</div>}
      
      {loading ? (
        <div className="loading-container">Loading invoices...</div>
      ) : (
        <>
          <InvoiceTable 
            invoices={invoices}
            selectedInvoices={selectedInvoices}
            setSelectedInvoices={setSelectedInvoices}
          />
          
          {selectedInvoices.length > 0 && (
            <SelectedInvoicesList invoices={selectedInvoicesData} />
          )}
          
          <div className="invoice-selection-actions">
            <Button
             disabled={selectedInvoices.length === 0}
             onClick={handleProceed}
             label='Proceed to Next'
            />
          </div>
        </>
      )}
    </div>
  );
}