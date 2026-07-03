import { useEffect, useState } from "react";
import { FiArrowLeft, FiUpload, FiPlus, FiTrash2 } from "react-icons/fi";
import BookkeepingService from "src/Services/bookkeeping.service";
import styles from "./styles.module.scss";

interface LineItem {
  id: string;
  description: string;
  quantity: number;
  rate: number;
  amount: number;
}

interface CreateInvoiceFormProps {
  onBack: () => void;
  onSave: (invoiceData: any) => Promise<void> | void;
}

const CreateInvoiceForm: React.FC<CreateInvoiceFormProps> = ({ onBack, onSave }) => {
  const [invoiceNumber, setInvoiceNumber] = useState("INV-001");
  const [issueDate, setIssueDate] = useState("01/14/2026");
  const [dueDate, setDueDate] = useState("");
  const [customer, setCustomer] = useState("");
  const [customerId, setCustomerId] = useState("");
  const [customers, setCustomers] = useState<any[]>([]);
  const [isLoadingCustomers, setIsLoadingCustomers] = useState(false);
  const [lineItems, setLineItems] = useState<LineItem[]>([
    { id: "1", description: "", quantity: 1, rate: 0, amount: 0 }
  ]);
  const [attachments, setAttachments] = useState<File[]>([]);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const loadCustomers = async () => {
      setIsLoadingCustomers(true);
      try {
        const response = await BookkeepingService.listCustomers({ page: 1, limit: 200 });
        setCustomers(response.data?.data?.items ?? response.data?.data ?? []);
      } finally {
        setIsLoadingCustomers(false);
      }
    };
    loadCustomers();
  }, []);

  const handleAddLineItem = () => {
    const newId = String(lineItems.length + 1);
    setLineItems([...lineItems, { id: newId, description: "", quantity: 1, rate: 0, amount: 0 }]);
  };

  const handleRemoveLineItem = (id: string) => {
    if (lineItems.length > 1) {
      setLineItems(lineItems.filter(item => item.id !== id));
    }
  };

  const handleLineItemChange = (id: string, field: keyof LineItem, value: string | number) => {
    setLineItems(lineItems.map(item => {
      if (item.id === id) {
        const updatedItem = { ...item, [field]: value };
        if (field === "quantity" || field === "rate") {
          updatedItem.amount = updatedItem.quantity * updatedItem.rate;
        }
        return updatedItem;
      }
      return item;
    }));
  };

  const calculateSubtotal = () => {
    return lineItems.reduce((sum, item) => sum + item.amount, 0);
  };

  const calculateTax = () => {
    return calculateSubtotal() * 0.10; // 10% tax
  };

  const calculateTotal = () => {
    return calculateSubtotal() + calculateTax();
  };

  const handleSave = async () => {
    if (isSaving) return;
    setIsSaving(true);
    try {
      await onSave({
        invoiceNumber,
        issueDate,
        dueDate,
        customer,
        customerName: customer,
        customerId,
        lineItems,
        subtotal: calculateSubtotal(),
        tax: calculateTax(),
        total: calculateTotal()
      });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className={styles.formContainer}>
      {/* Header */}
      <div className={styles.formHeader}>
        <button type="button" className={styles.backButton} onClick={onBack}>
          <FiArrowLeft />
        </button>
        <h2>Create an Invoice</h2>
        <div className={styles.headerActions}>
          <button type="button" className={styles.saveDraftBtn} onClick={onBack}>
            Save Draft
          </button>
          <button type="button" className={styles.sendInvoiceBtn} onClick={handleSave} disabled={isSaving}>
            {isSaving ? "Sending..." : "Send Invoice"}
          </button>
          <button type="button" className={styles.moreBtn}>⋮</button>
        </div>
      </div>

      <div className={styles.formBody}>
          <div className={styles.formContent}>
            {/* Invoice Details */}
            <div className={styles.invoiceDetails}>
              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label>Invoice Number</label>
                  <input
                    type="text"
                    value={invoiceNumber}
                    onChange={(e) => setInvoiceNumber(e.target.value)}
                    className={styles.input}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label>Issue Date</label>
                  <input
                    type="text"
                    value={issueDate}
                    onChange={(e) => setIssueDate(e.target.value)}
                    className={styles.inputWithIcon}
                    placeholder="mm/dd/yyyy"
                  />
                </div>
              </div>

              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label>Due Date</label>
                  <input
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className={styles.input}
                    placeholder="Select due date"
                  />
                </div>
              </div>

              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label>Customer</label>
                  <select
                    value={customerId}
                    onChange={(e) => {
                      const selectedId = e.target.value;
                      setCustomerId(selectedId);
                      const selectedCustomer = customers.find((item: any) => String(item._id) === selectedId);
                      setCustomer(selectedCustomer?.name || "");
                    }}
                    className={styles.input}
                    disabled={isLoadingCustomers}
                  >
                    <option value="">{isLoadingCustomers ? "Loading customers..." : "Select customer"}</option>
                    {customers.map((item: any) => (
                      <option key={item._id} value={String(item._id)}>
                        {item.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Line Items */}
            <div className={styles.lineItemsSection}>
              <h3>Line Items</h3>
              <div className={styles.lineItemsTable}>
                <div className={styles.tableHeader}>
                  <span className={styles.colDescription}>Description</span>
                  <span className={styles.colQty}>Qty</span>
                  <span className={styles.colRate}>Rate</span>
                  <span className={styles.colAmount}>Amount</span>
                  <span className={styles.colAction}></span>
                </div>

                {lineItems.map((item) => (
                  <div key={item.id} className={styles.tableRow}>
                    <input
                      type="text"
                      value={item.description}
                      onChange={(e) => handleLineItemChange(item.id, "description", e.target.value)}
                      placeholder="Item description"
                      className={`${styles.input} ${styles.colDescription}`}
                    />
                    <input
                      type="number"
                      value={item.quantity}
                      onChange={(e) => handleLineItemChange(item.id, "quantity", Number(e.target.value))}
                      className={`${styles.input} ${styles.colQty}`}
                      min="1"
                    />
                    <input
                      type="number"
                      value={item.rate}
                      onChange={(e) => handleLineItemChange(item.id, "rate", Number(e.target.value))}
                      className={`${styles.input} ${styles.colRate}`}
                      min="0"
                    />
                    <span className={styles.colAmount}>${item.amount.toFixed(2)}</span>
                    <button
                      type="button"
                      className={styles.deleteBtn}
                      onClick={() => handleRemoveLineItem(item.id)}
                      disabled={lineItems.length === 1}
                    >
                      <FiTrash2 />
                    </button>
                  </div>
                ))}

                <button type="button" className={styles.addLineBtn} onClick={handleAddLineItem}>
                  <FiPlus /> Add line item
                </button>
              </div>
            </div>

            {/* Attachments */}
            <div className={styles.attachmentsSection}>
              <h3>Attachments</h3>
              <div className={styles.uploadArea}>
                <FiUpload />
                <span className={styles.uploadText}>Upload Files</span>
                <span className={styles.uploadSubtext}>Or drag and drop</span>
              </div>
            </div>

            {/* Summary */}
            <div className={styles.invoiceSummary}>
              <div className={styles.summaryRow}>
                <span>Subtotal</span>
                <span>${calculateSubtotal().toFixed(2)}</span>
              </div>
              <div className={styles.summaryRow}>
                <span>Tax (10%)</span>
                <span>${calculateTax().toFixed(2)}</span>
              </div>
              <div className={`${styles.summaryRow} ${styles.totalRow}`}>
                <span>Amount Due</span>
                <span className={styles.totalAmount}>${calculateTotal().toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
  );
};

export default CreateInvoiceForm;
