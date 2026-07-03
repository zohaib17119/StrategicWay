import { Invoice } from '../Data/mockInvoices';

interface InvoiceTableProps {
  invoices: Invoice[];
  selectedInvoices: string[];
  setSelectedInvoices: (invoiceIds: string[]) => void;
}

export default function InvoiceTable({ 
  invoices, 
  selectedInvoices, 
  setSelectedInvoices 
}: InvoiceTableProps) {
  
  const handleSelectAll = () => {
    if (selectedInvoices.length === invoices.length) {
      setSelectedInvoices([]);
    } else {
      const allSelected = invoices.map(invoice => invoice.invoiceId);
      setSelectedInvoices(allSelected);
    }
  };
 const handleSelectInvoice = (invoiceId: string) => {
  if (selectedInvoices.includes(invoiceId)) {
    const updated = selectedInvoices.filter(id => id !== invoiceId);
    setSelectedInvoices(updated);
  } else {
    const updated = [...selectedInvoices, invoiceId];
    setSelectedInvoices(updated);
  }
};

  const getStatusClass = (status: string) => {
    switch (status) {
      case 'PAID':
        return 'status-paid';
      case 'PENDING':
        return 'status-pending';
      case 'OVERDUE':
        return 'status-overdue';
      default:
        return '';
    }
  };

  return (
    <div className="invoice-table-container">
      <style>
        {`
          .invoice-table-container {
            overflow-x: auto;
          }
          
          .invoice-table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 20px;
          }
          
          .invoice-table th, .invoice-table td {
            padding: 12px 15px;
            text-align: left;
            border-bottom: 1px solid #ddd;
          }
          
          .invoice-table th {
            background-color: #f8f9fa;
            font-weight: bold;
          }
          
          .invoice-table tr:hover {
            background-color: #f1f1f1;
          }
          
          .status-paid {
            color: #28a745;
            font-weight: bold;
          }
          
          .status-pending {
            color: #ffc107;
            font-weight: bold;
          }
          
          .status-overdue {
            color: #dc3545;
            font-weight: bold;
          }
          
          .checkbox-container {
            display: flex;
            align-items: center;
            justify-content: center;
          }
          
          .checkbox {
            width: 18px;
            height: 18px;
            cursor: pointer;
          }
        `}
      </style>
      <table className="invoice-table">
        <thead>
          <tr>
            <th>
              <div className="checkbox-container">
                <input
                  type="checkbox"
                  className="checkbox"
                  checked={selectedInvoices.length === invoices.length && invoices.length > 0}
                  onChange={handleSelectAll}
                />
              </div>
            </th>
            <th>Invoice ID</th>
            <th>Patient</th>
            <th>Amount</th>
            <th>Date</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {invoices.length > 0 ? (
            invoices.map((invoice) => (
              <tr key={invoice.invoiceId}>
                <td>
                  <div className="checkbox-container">
                    <input
                      type="checkbox"
                      className="checkbox"
                      checked={selectedInvoices.includes(invoice.invoiceId)}
                      onChange={() => handleSelectInvoice(invoice.invoiceId)}
                    />
                  </div>
                </td>
                <td>{invoice.invoiceId}</td>
                <td>{invoice.patient}</td>
                <td>{invoice.amount}</td>
                <td>{invoice.date}</td>
                <td className={getStatusClass(invoice.status)}>{invoice.status}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={6}>No invoices found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}