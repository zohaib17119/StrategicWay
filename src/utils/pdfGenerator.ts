import { jsPDF } from 'jspdf';
import { Invoice } from '../pages/Invoice/Data/mockInvoices';

export function generateInvoicePDF(invoice: Invoice): jsPDF {
  const doc = new jsPDF();

  // Define constants
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 20;
  const contentWidth = pageWidth - margin * 2;

  // Define font sizes
  const headerFontSize = 18;
  const titleFontSize = 14;
  const normalFontSize = 12;
  const smallFontSize = 10;

  let y = margin;

  // Header Section
  doc.setFontSize(headerFontSize);
  doc.setFont('helvetica', 'bold');
  doc.text(invoice.company, margin, y);

  doc.setFontSize(normalFontSize);
  doc.setFont('helvetica', 'normal');
  doc.text(`Address: ${invoice.address}`, margin, y + 6);
  doc.text(`City: ${invoice.city}`, margin, y + 12);
  doc.text(`Phone: ${invoice.phone}`, margin, y + 18);
  doc.text(`Fax: ${invoice.fax}`, margin, y + 24);

  doc.setFontSize(headerFontSize);
  doc.setFont('helvetica', 'bold');
  doc.text('Invoice', pageWidth - margin - 40, y);

  doc.setFontSize(normalFontSize);
  doc.setFont('helvetica', 'normal');
  doc.text(`Date: ${invoice.date}`, pageWidth - margin - 40, y + 6);
  doc.text(`Invoice #: ${invoice.invoiceId}`, pageWidth - margin - 40, y + 12);
  doc.text(`Customer ID: ${invoice.customerID}`, pageWidth - margin - 40, y + 18);

  y += 40;

  // Bill To Section
  doc.setFontSize(titleFontSize);
  doc.setFont('helvetica', 'bold');
  doc.text('Bill To:', margin, y);

  y += 6;
  doc.setFontSize(normalFontSize);
  doc.setFont('helvetica', 'normal');
  doc.text(invoice.patient, margin, y);
  doc.text(invoice.billToCompanyName, margin, y + 6);
  doc.text(invoice.billToStreetAddress, margin, y + 12);
  doc.text(invoice.billToCityStateZip, margin, y + 18);
  doc.text(`Phone: ${invoice.billToPhone}`, margin, y + 24);

  y += 40;

  // Table Header
  const tableHeaders = ['Dates Worked', 'Shift Worked', 'Kronos ID', 'Employee Name', 'Facility', 'Rate', 'Hours', 'Amount'];
  const columnWidths = [20, 25, 25, 40, 30, 20, 15, 20];
  let currentX = margin;
// Table Header
doc.setFontSize(smallFontSize); // Reduced font size for table headers
doc.setFont('helvetica', 'bold');
doc.setFillColor(200, 200, 200);

// Ensure the rectangle spans the entire table width
doc.rect(margin, y - 5, contentWidth, 10, 'F');

tableHeaders.forEach((header, index) => {
  const truncatedHeader = header.length > 6 ? `${header.slice(0, 6)}...` : header;
  doc.text(truncatedHeader, currentX, y);
  currentX += columnWidths[index];
});

  y += 10;

  // Table Content
  currentX = margin;
  doc.setFontSize(smallFontSize); // Reduced font size for table content
  doc.setFont('helvetica', 'normal');
  doc.text(invoice.serviceDate, currentX, y);
  currentX += columnWidths[0];
  doc.text(invoice.shiftWorked, currentX, y);
  currentX += columnWidths[1];
  doc.text(invoice.kronosId, currentX, y);
  currentX += columnWidths[2];
  doc.text(invoice.employeeName, currentX, y);
  currentX += columnWidths[3];
  doc.text(invoice.facility, currentX, y);
  currentX += columnWidths[4];
  doc.text(invoice.rate, currentX, y);
  currentX += columnWidths[5];
  doc.text(invoice.hours, currentX, y);
  currentX += columnWidths[6];
  doc.text(invoice.amount, currentX, y);
  y += 20;

  // Align "Other Comments" and "Subtotal" in the Same Row
  const commentsWidth = contentWidth / 2 - margin;
  const totalsX = pageWidth / 2 + margin;

  // Other Comments Section
  if (invoice.comments) {
    doc.setFontSize(titleFontSize);
    doc.setFont('helvetica', 'bold');
    doc.text('Other Comments:', margin, y);

    doc.setFontSize(normalFontSize);
    doc.setFont('helvetica', 'normal');
    doc.text(invoice.comments, margin, y + 6, { maxWidth: commentsWidth });
  }

  // Totals Section
  doc.setFontSize(titleFontSize);
  doc.setFont('helvetica', 'bold');
  doc.text('Subtotal:', totalsX, y);
  doc.text(invoice.subtotal, totalsX + 50, y);

  y += 10;
  doc.text('Other:', totalsX, y);
  doc.text(invoice.other, totalsX + 50, y);

  y += 10;
  doc.text('Total:', totalsX, y);
  doc.text(invoice.amount, totalsX + 50, y);

  y += 20; // Add some spacing after the totals section

  // Contact Information Section
  doc.setFontSize(titleFontSize);
  doc.setFont('helvetica', 'bold');
  doc.text(
    'If you have any questions about this invoice, please contact:',
    pageWidth / 2, // Center horizontally
    y,
    { align: 'center' }
  );
  
  y += 10;
  doc.setFontSize(normalFontSize);
  doc.setFont('helvetica', 'normal');
  doc.text(
    `${invoice.contactName}, ${invoice.contactPhone}, ${invoice.contactEmail}`,
    pageWidth / 2, // Center horizontally
    y,
    { align: 'center' }
  );
  
  y += 10;
  // Thank-You Message
  doc.setFontSize(titleFontSize);
  doc.setFont('helvetica', 'bold');
  doc.text(
    'Thank You For Your Business!',
    pageWidth / 2, // Center horizontally
    y,
    { align: 'center' }
  );
  return doc;
}

export function downloadPDF(doc: jsPDF, filename: string): void {
  // Save PDF file
  doc.save(filename);
}