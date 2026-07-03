import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import { Invoice } from '../pages/Invoice/Data/mockInvoices';
import { generateInvoicePDF } from './pdfGenerator';

export async function createInvoicesZip(invoices: Invoice[]): Promise<void> {
  const zip = new JSZip();
  
  // Add each invoice as a PDF file to the zip
  for (const invoice of invoices) {
    const pdfDoc = generateInvoicePDF(invoice);
    const pdfBlob = pdfDoc.output('blob');
    
    // Add PDF to zip with filename based on invoice ID
    const filename = `${invoice.invoiceId.replace(/\s+/g, '_')}.pdf`;
    zip.file(filename, pdfBlob);
  }
  
  // Generate zip file
  const zipBlob = await zip.generateAsync({ type: 'blob' });
  
  // Download zip file
  saveAs(zipBlob, 'Medical_Invoices.zip');
}