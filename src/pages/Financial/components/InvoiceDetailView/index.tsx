import { useState } from "react";
import { FiArrowLeft, FiPrinter, FiDownload, FiPhone, FiMail, FiFileText, FiCheckCircle, FiAlertCircle, FiChevronLeft } from "react-icons/fi";
import { jsPDF } from "jspdf";
import ConfirmationModal from "src/components/Modals/ConfirmationModal";
import styles from "./styles.module.scss";

interface InvoiceDetailViewProps {
  invoiceId: string;
  onBack: () => void;
  onCallCustomer?: () => void;
  onSendFinalNotice?: () => void;
  onMarkAsPaid?: () => Promise<void> | void;
  onWriteOff?: () => Promise<void> | void;
  invoiceData?: any;
}

/** Safely format a number as USD with 2 decimal places */
const safeLocaleNumber = (value: unknown): string => {
  const num = typeof value === "number" && Number.isFinite(value) ? value : 0;
  return num.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
};

const InvoiceDetailView: React.FC<InvoiceDetailViewProps> = ({
  invoiceId,
  onBack,
  onCallCustomer,
  onSendFinalNotice,
  onMarkAsPaid,
  onWriteOff,
  invoiceData: providedData,
}) => {
  const [isMarkingPaid, setIsMarkingPaid] = useState(false);
  const [isWritingOff, setIsWritingOff] = useState(false);
  const [showWriteOffModal, setShowWriteOffModal] = useState(false);

  // Default invoice data (used if no data is provided)
  const defaultInvoiceData = {
    invoiceNumber: "INV-1038",
    customer: {
      name: "Johnson Contracting",
      customerId: "CUST-1001",
      email: "contact@johnsoncontracting.com",
      phone: "(555) 123-4567",
      project: "Bathroom Remodel",
      initials: "JC"
    },
    invoiceDetails: {
      invoiceNumber: "INV-1038",
      customerId: "CUST-1001",
      issueDate: "Nov 15, 2025",
      dueDate: "Dec 15, 2025",
      paymentTerms: "Net 30"
    },
    lineItems: [
      {
        description: "Bathroom Remodel",
        details: "Labor and materials",
        quantity: 1,
        rate: 3200.00,
        amount: 3200.00
      }
    ],
    subtotal: 3200.00,
    tax: 0.00,
    total: 3200.00,
    amountDue: 3200.00,
    status: "overdue",
    statusLabel: "Final Notice",
    daysOverdue: 42,
    activityTimeline: [
      {
        type: "final_notice",
        title: "Final Notice Sent",
        date: "Jan 6, 2026 at 2:30 PM"
      },
      {
        type: "reminder",
        title: "2nd Reminder Sent",
        date: "Jan 1, 2026 at 9:00 AM"
      },
      {
        type: "reminder",
        title: "1st Reminder Sent",
        date: "Dec 24, 2025 at 10:15 AM"
      },
      {
        type: "issued",
        title: "Invoice Issued",
        date: "Nov 15, 2025 at 3:45 PM"
      }
    ]
  };

  // Use provided data or default
  const invoiceData = providedData || defaultInvoiceData;
  const resolvedCustomerId = invoiceData?.customer?.customerId || invoiceData?.invoiceDetails?.customerId || invoiceData?.customerId || "-";
  const isClosedInvoice = invoiceData?.status === "paid" || invoiceData?.status === "written_off";
  const invoicePayments = invoiceData?.payments ?? [];
  
  console.log("InvoiceDetailView - providedData:", providedData);
  console.log("InvoiceDetailView - using invoiceData:", invoiceData);

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "final_notice":
        return <FiAlertCircle className={styles.iconDanger} />;
      case "reminder":
        return <FiMail className={styles.iconWarning} />;
      case "issued":
        return <FiCheckCircle className={styles.iconInfo} />;
      default:
        return <FiFileText />;
    }
  };

  const handleCallCustomer = () => {
    console.log("InvoiceDetailView - handleCallCustomer called");
    console.log("onCallCustomer callback exists:", !!onCallCustomer);
    if (onCallCustomer) {
      console.log("Calling onCallCustomer callback");
      onCallCustomer();
    } else {
      console.log("No callback, using tel: link");
      window.location.href = `tel:${invoiceData.customer.phone}`;
    }
  };

  const handleSendFinalNotice = () => {
    console.log("InvoiceDetailView - handleSendFinalNotice called");
    console.log("onSendFinalNotice callback exists:", !!onSendFinalNotice);
    if (onSendFinalNotice) {
      console.log("Calling onSendFinalNotice callback");
      onSendFinalNotice();
    } else {
      console.log("No onSendFinalNotice callback provided");
    }
  };

  const handleMarkAsPaid = async () => {
    if (!onMarkAsPaid || isMarkingPaid) return;
    try {
      setIsMarkingPaid(true);
      await onMarkAsPaid();
    } finally {
      setIsMarkingPaid(false);
    }
  };

  const handleWriteOff = () => {
    if (!onWriteOff || isWritingOff) return;
    setShowWriteOffModal(true);
  };

  const handleConfirmWriteOff = async () => {
    if (!onWriteOff || isWritingOff) return;
    try {
      setIsWritingOff(true);
      await onWriteOff();
      setShowWriteOffModal(false);
    } finally {
      setIsWritingOff(false);
    }
  };

  const handlePrintInvoice = () => {
    window.print();
  };

  const handleDownloadInvoice = () => {
    const doc = new jsPDF();
    let y = 20;
    doc.setFontSize(16);
    doc.text(`Invoice ${invoiceData?.invoiceNumber || invoiceId}`, 14, y);
    y += 10;
    doc.setFontSize(12);
    doc.text(`Customer: ${invoiceData?.customer?.name || "-"}`, 14, y); y += 7;
    doc.text(`Customer ID: ${resolvedCustomerId}`, 14, y); y += 7;
    doc.text(`Issue Date: ${invoiceData?.invoiceDetails?.issueDate || "-"}`, 14, y); y += 7;
    doc.text(`Due Date: ${invoiceData?.invoiceDetails?.dueDate || "-"}`, 14, y); y += 7;
    doc.text(`Status: ${invoiceData?.statusLabel || "Open"}`, 14, y); y += 7;
    doc.text(`Amount Due: $${safeLocaleNumber(invoiceData?.amountDue)}`, 14, y); y += 10;
    doc.text("Line Items:", 14, y); y += 7;

    (invoiceData?.lineItems ?? []).forEach((item: any, index: number) => {
      doc.text(
        `${index + 1}. ${item?.description || "Item"} | Qty: ${item?.quantity ?? 1} | Rate: $${safeLocaleNumber(item?.rate)} | Amount: $${safeLocaleNumber(item?.amount)}`,
        14,
        y
      );
      y += 7;
    });

    doc.text(`Subtotal: $${safeLocaleNumber(invoiceData?.subtotal)}`, 14, y); y += 7;
    doc.text(`Tax: $${safeLocaleNumber(invoiceData?.tax)}`, 14, y); y += 7;
    doc.text(`Total: $${safeLocaleNumber(invoiceData?.total)}`, 14, y);
    doc.save(`invoice-${invoiceData?.invoiceNumber || invoiceId}.pdf`);
  };

  return (
    <div className={styles.invoiceDetailContainer}>
      {/* Header */}
      <div className={styles.detailHeader}>
        <div className={styles.headerTop}>
          <button type="button" className={styles.backButton} onClick={onBack}>
            <FiChevronLeft />
          </button>
          <div className={styles.headerActions}>
            <button type="button" className={styles.iconButton} onClick={handlePrintInvoice}>
              <FiPrinter />
            </button>
            <button type="button" className={styles.iconButton} onClick={handleDownloadInvoice}>
              <FiDownload />
            </button>
          </div>
        </div>

        <div className={styles.headerContent}>
          <div className={styles.invoiceInfo}>
            <h1>Invoice {invoiceData.invoiceNumber}</h1>
            {invoiceData.isOverdue ? (
              <div className={styles.statusBadge}>
                <span className={styles.badgeDanger}>{invoiceData.statusLabel}</span>
                <span className={styles.overdueText}>- {invoiceData.daysOverdue} days overdue</span>
              </div>
            ) : (
              <div className={`${styles.statusBadge} ${styles.statusBadgeNeutral}`}>
                <span className={styles.badgeNeutral}>{invoiceData.statusLabel || "Open"}</span>
              </div>
            )}
          </div>
          <div className={styles.amountDue}>
            <div className={styles.amountLabel}>Amount Due</div>
            <div className={styles.amountValue}>${safeLocaleNumber(invoiceData.amountDue)}</div>
          </div>
        </div>
      </div>

      <div className={styles.detailContent}>
        {/* Main Content */}
        <div className={styles.mainColumn}>
          {/* Customer Information */}
          <div className={styles.section}>
            <h2>Customer Information</h2>
            <div className={styles.customerInfo}>
              <div className={styles.customerAvatar}>
                {invoiceData.customer.initials}
              </div>
              <div className={styles.customerDetails}>
                <h3>{invoiceData.customer.name}</h3>
                <p className={styles.customerProject}>{invoiceData.customer.project}</p>
                <div className={styles.customerContact}>
                  <span><FiMail /> {invoiceData.customer.email}</span>
                  <span><FiPhone /> {invoiceData.customer.phone}</span>
                  <span>Customer ID: {resolvedCustomerId}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Invoice Details */}
          <div className={styles.section}>
            <h2>Invoice Details</h2>
            <div className={styles.detailsGrid}>
              <div className={styles.detailItem}>
                <div className={styles.detailLabel}>Invoice Number</div>
                <div className={styles.detailValue}>{invoiceData.invoiceDetails.invoiceNumber}</div>
              </div>
              <div className={styles.detailItem}>
                <div className={styles.detailLabel}>Customer ID</div>
                <div className={styles.detailValue}>{resolvedCustomerId}</div>
              </div>
              <div className={styles.detailItem}>
                <div className={styles.detailLabel}>Issue Date</div>
                <div className={styles.detailValue}>{invoiceData.invoiceDetails.issueDate}</div>
              </div>
              <div className={styles.detailItem}>
                <div className={styles.detailLabel}>Due Date</div>
                <div className={`${styles.detailValue} ${invoiceData.isOverdue ? styles.overdue : ''}`}>{invoiceData.invoiceDetails.dueDate}</div>
              </div>
              <div className={styles.detailItem}>
                <div className={styles.detailLabel}>Payment Terms</div>
                <div className={styles.detailValue}>{invoiceData.invoiceDetails.paymentTerms}</div>
              </div>
            </div>
          </div>

          {/* Line Items */}
          <div className={styles.section}>
            <h2>Line Items</h2>
            <div className={styles.lineItemsTable}>
              <div className={styles.tableHeader}>
                <span>Description</span>
                <span>Quantity</span>
                <span>Rate</span>
                <span>Amount</span>
              </div>
              {invoiceData.lineItems.map((item, index) => (
                <div key={index} className={styles.tableRow}>
                  <div className={styles.itemDescription}>
                    <div className={styles.itemTitle}>{item.description}</div>
                    <div className={styles.itemDetails}>{item.details}</div>
                  </div>
                  <div>{item.quantity}</div>
                  <div>${safeLocaleNumber(item.rate)}</div>
                  <div>${safeLocaleNumber(item.amount)}</div>
                </div>
              ))}
            </div>

            <div className={styles.invoiceSummary}>
              <div className={styles.summaryRow}>
                <span>Subtotal</span>
                <span>${safeLocaleNumber(invoiceData.subtotal)}</span>
              </div>
              <div className={styles.summaryRow}>
                <span>Tax (0%)</span>
                <span>${safeLocaleNumber(invoiceData.tax)}</span>
              </div>
              <div className={`${styles.summaryRow} ${styles.totalRow}`}>
                <span>Total</span>
                <span>${safeLocaleNumber(invoiceData.total)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className={styles.sidebar}>
          {/* Quick Actions */}
          <div className={styles.quickActions}>
            <h3>{isClosedInvoice ? "Transaction Details" : "Quick Actions"}</h3>
            {!isClosedInvoice ? (
              <>
                <button
                  type="button"
                  className={`${styles.actionButton} ${invoiceData.isOverdue ? styles.primary : styles.ghost}`}
                  onClick={handleCallCustomer}
                >
                  Call Customer
                </button>
                <button
                  type="button"
                  className={`${styles.actionButton} ${invoiceData.isOverdue ? styles.secondary : styles.ghost}`}
                  onClick={handleSendFinalNotice}
                >
                  Send Final Notice
                </button>
                <button
                  type="button"
                  className={styles.actionButton + ' ' + styles.tertiary}
                  onClick={handleMarkAsPaid}
                  disabled={isMarkingPaid || invoiceData.status === "paid" || invoiceData.status === "written_off"}
                >
                  {isMarkingPaid ? "Marking..." : "Mark as Paid"}
                </button>
                <button
                  type="button"
                  className={styles.actionButton + ' ' + styles.ghost}
                  onClick={handleWriteOff}
                  disabled={isWritingOff || invoiceData.status === "written_off" || invoiceData.status === "paid"}
                >
                  {isWritingOff ? "Writing Off..." : "Write Off"}
                </button>
              </>
            ) : (
              <div className={styles.timeline}>
                {invoicePayments.length > 0 ? (
                  invoicePayments.map((payment: any, index: number) => (
                    <div key={`payment-${index}`} className={styles.timelineItem}>
                      <div className={styles.timelineIcon}>
                        <FiCheckCircle className={styles.iconInfo} />
                      </div>
                      <div className={styles.timelineContent}>
                        <div className={styles.timelineTitle}>
                          {payment?.method === "write_off" ? "Write Off Transaction" : "Payment Transaction"}
                        </div>
                        <div className={styles.timelineDate}>
                          ${safeLocaleNumber(payment?.amount)} | {payment?.date || "-"} | {payment?.reference || payment?.notes || "-"}
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className={styles.timelineItem}>
                    <div className={styles.timelineContent}>
                      <div className={styles.timelineTitle}>No transactions found.</div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Activity Timeline */}
          <div className={styles.activitySection}>
            <h3>Activity Timeline</h3>
            <div className={styles.timeline}>
              {invoiceData.activityTimeline.map((activity, index) => (
                <div key={index} className={styles.timelineItem}>
                  <div className={styles.timelineIcon}>
                    {getActivityIcon(activity.type)}
                  </div>
                  <div className={styles.timelineContent}>
                    <div className={styles.timelineTitle}>{activity.title}</div>
                    <div className={styles.timelineDate}>{activity.date}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <ConfirmationModal
        show={showWriteOffModal}
        onHide={() => setShowWriteOffModal(false)}
        okLabel={"Write Off"}
        cancelLabel={"Cancel"}
        title={"Confirm Write Off"}
        confirmation={`Write off Invoice ${invoiceData?.invoiceNumber || invoiceId} for $${safeLocaleNumber(invoiceData?.amountDue)}?`}
        noteText={"This action should only be used for uncollectible invoices."}
        cancel={() => setShowWriteOffModal(false)}
        proceed={handleConfirmWriteOff}
        isLoadingStatus={isWritingOff}
      />
    </div>
  );
};

export default InvoiceDetailView;





