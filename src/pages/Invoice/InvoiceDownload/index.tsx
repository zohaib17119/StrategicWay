import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Invoice, invoiceService } from '../Data/mockInvoices';
import { useInvoices } from '../../../context/InvoiceContext';
import SelectedInvoicesList from '../components/SelectedInvoiceList';
import DownloadProgress from '../components/DownloadProgress';
import { generateInvoicePDF, downloadPDF } from '../../../utils/pdfGenerator';
import { createInvoicesZip } from '../../../utils/zipGenerator';
import Button from 'src/components/common/Button';

export default function InvoiceDownload() {
    const { selectedInvoices, clearSelection } = useInvoices();
    const [invoices, setInvoices] = useState<Invoice[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [downloadProgress, setDownloadProgress] = useState<number>(0);
    const [downloadMessage, setDownloadMessage] = useState<string>('');
    const [isDownloading, setIsDownloading] = useState<boolean>(false);

    const navigate = useNavigate();

    useEffect(() => {
        // If no invoices are selected, redirect back to selection page
        if (selectedInvoices.length === 0) {
            navigate('/selection');
            return;
        }

        fetchSelectedInvoices();
    }, [selectedInvoices, navigate]);

    async function fetchSelectedInvoices() {
        try {
            setLoading(true);
            const invoiceData = await invoiceService.getInvoicesByIds(selectedInvoices);
            setInvoices(invoiceData);
            setError(null);
        } catch (err) {
            console.error('Error fetching selected invoices:', err);
            setError('Failed to load selected invoices. Please try again.');
        } finally {
            setLoading(false);
        }
    }

    const handleDownloadAll = async () => {
        if (invoices.length === 0) return;

        setIsDownloading(true);
        setDownloadProgress(0);
        setDownloadMessage('Preparing invoices for download...');

        try {
            // Simulate progress
            setDownloadProgress(25);
            setDownloadMessage('Generating PDF documents...');

            // Small delay to show progress
            await new Promise(resolve => setTimeout(resolve, 800));

            setDownloadProgress(75);
            setDownloadMessage('Creating ZIP archive...');

            // Small delay to show progress
            await new Promise(resolve => setTimeout(resolve, 800));

            // Create and download the zip file
            await createInvoicesZip(invoices);

            setDownloadProgress(100);
            setDownloadMessage('Download complete!');

            // Reset after a delay
            setTimeout(() => {
                setIsDownloading(false);
                setDownloadProgress(0);
            }, 2000);

        } catch (err) {
            console.error('Error downloading invoices:', err);
            setError('Failed to download invoices. Please try again.');
            setIsDownloading(false);
        }
    };

    const handleDownloadSingle = (invoice: Invoice) => {
        try {
            const doc = generateInvoicePDF(invoice);
            const filename = `${invoice.invoiceId.replace(/\s+/g, '_')}.pdf`;
            downloadPDF(doc, filename);
        } catch (err) {
            console.error('Error downloading invoice:', err);
            setError('Failed to download invoice. Please try again.');
        }
    };

    const handleBackToSelection = () => {
        navigate('/invoice/select');
    };

    const handleClearAndReturn = () => {
        clearSelection();
        navigate('/invoice/select');
    };

    return (
        <div className="invoice-download-container">
            <style>
                {`
          .invoice-download-container {
            padding: 20px;
          }
          
          .download-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 30px;
          }
          
          .download-title {
            font-size: 24px;
            color: #0066cc;
          }
          
          .invoice-item {
            background-color: white;
            border-radius: 8px;
            padding: 15px;
            margin-bottom: 15px;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
            display: flex;
            justify-content: space-between;
            align-items: center;
          }
          
          .invoice-details {
            flex: 1;
          }
          
          .invoice-id {
            font-weight: bold;
            color: #0066cc;
            font-size: 16px;
            margin-bottom: 5px;
          }
          
          .invoice-info {
            display: flex;
            color: #666;
            font-size: 14px;
            gap: 15px;
          }
          
          .buttons-container {
            display: flex;
            gap: 10px;
            margin-top: 30px;
            justify-content: space-between;
          }
          
          .download-all-button {
            background-color: #28a745;
            color: white;
            border: none;
            padding: 10px 20px;
            border-radius: 4px;
            cursor: pointer;
            font-weight: bold;
            display: flex;
            align-items: center;
            gap: 5px;
          }
          
          .download-single-button {
            background-color: #0066cc;
            color: white;
            border: none;
            padding: 8px 12px;
            border-radius: 4px;
            cursor: pointer;
          }
          
          .back-button {
            background-color: #6c757d;
            color: white;
            border: none;
            padding: 10px 20px;
            border-radius: 4px;
            cursor: pointer;
          }
          
          .clear-button {
            background-color: #dc3545;
            color: white;
            border: none;
            padding: 10px 20px;
            border-radius: 4px;
            cursor: pointer;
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
        `}
            </style>
            <div className="download-header">
                <h2 className="download-title">Download Invoices</h2>
            </div>

            {error && <div className="error-container">{error}</div>}

            {loading ? (
                <div className="loading-container">Loading selected invoices...</div>
            ) : (
                <>
                    <SelectedInvoicesList invoices={invoices} />

                    {isDownloading ? (
                        <DownloadProgress
                            progress={downloadProgress}
                            message={downloadMessage}
                        />
                    ) : (
                        <>
                            <div className="invoice-list">
                                {invoices.map(invoice => (
                                    <div key={invoice.invoiceId} className="invoice-item">
                                        <div className="invoice-details">
                                            <div className="invoice-id">{invoice.invoiceId}</div>
                                            <div className="invoice-info">
                                                <span>{invoice.patient}</span>
                                                <span>{invoice.date}</span>
                                                <span>{invoice.amount}</span>
                                            </div>
                                        </div>
                                        <Button
                                            onClick={() => navigate('/invoice', { state: { invoice } })}
                                            label="Edit Invoice"
                                        />
                                        <Button

                                            onClick={() => handleDownloadSingle(invoice)}
                                            label="Download PDF"

                                        />
                                    </div>
                                ))}
                            </div>

                            <div className="buttons-container">
                                <div>
                                    <Button
                                        onClick={handleBackToSelection}
                                        label="Back to Selection"
                                    />
                                </div>
                                <div>
                                    <Button

                                        onClick={handleDownloadAll}
                                        label="Download All Invoices"
                                    />
                                </div>
                                <div>
                                    <Button
                                        onClick={handleClearAndReturn}
                                        label="Clear Selection"
                                    />
                                </div>
                            </div>
                        </>
                    )}
                </>
            )}
        </div>
    );
}