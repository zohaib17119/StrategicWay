import { Invoice } from '../Data/mockInvoices';

interface SelectedInvoicesListProps {
  invoices: Invoice[];
}

export default function SelectedInvoicesList({ invoices }: SelectedInvoicesListProps) {
  if (!invoices || invoices.length === 0) {
    return (
      <div className="selected-invoices-empty">
        <p>No invoices selected</p>
      </div>
    );
  }

  return (
    <div className="selected-invoices-container">
      <style>
        {`
          .selected-invoices-container {
            margin-top: 20px;
          }
          
          .selected-invoices-list {
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
            margin-top: 10px;
          }
          
          .selected-invoice-item {
            background-color: #e9ecef;
            border-radius: 4px;
            padding: 8px 12px;
            display: flex;
            align-items: center;
            font-size: 14px;
          }
          
          .selected-invoice-id {
            font-weight: bold;
            margin-right: 8px;
          }
          
          .selected-invoice-patient {
            color: #666;
          }
          
          .selected-invoices-empty {
            margin-top: 20px;
            color: #6c757d;
            font-style: italic;
          }
        `}
      </style>
      <h3>Selected Invoices ({invoices.length})</h3>
      <div className="selected-invoices-list">
        {invoices.map((invoice) => (
          <div key={invoice.invoiceId} className="selected-invoice-item">
            <span className="selected-invoice-id">{invoice.invoiceId}</span>
            <span className="selected-invoice-patient">{invoice.patient}</span>
          </div>
        ))}
      </div>
    </div>
  );
}