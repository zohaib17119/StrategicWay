import { Col, Row } from 'react-bootstrap';
import RobiDataAnalyze from 'src/components/Essity/RobiButton'
import ExportDropdown from 'src/components/ExportDropdownComponent/ExportDropdown'
import BillingCards from './components/BillingCards';
import BillingCycle from './components/BillingCycle';
import ReadyToBillCard from './components/ReadyToBillCard';
import ReconciliationServiceGraph from './components/ReconciliationServiceGraph';
const billingData = [
    {
        name: 'John Smith',
        study: 'US123',
        date: '02-10-2025',
        description: 'Cardiac Ultrasound',
        amount: '450',
    },
    {
        name: 'Sarah Davis',
        study: 'US124',
        date: '02-10-2025',
        description: 'Abdominal Ultrasound',
        amount: '350',
    },
];

const BillingDashboard = () => {
    function generatePDF(): void {
        // Example implementation: Simulate PDF generation
        setTimeout(() => {
            console.log("PDF generated successfully!");
        }, 2000);
    }

    const pdfDownloadLoading = false; // Define the variable with an initial value

    return (
        <>
            <Row className='justify-content-end'>
                <Col md={2} className='mt-2'>
                    <ExportDropdown
                        generatePDF={generatePDF}
                        generateXLS={() => console.log("Generate XLS")}
                        pdfDownloadLoading={pdfDownloadLoading}
                    />
                </Col>
            </Row>

            <div className={`my-2`}>
                <RobiDataAnalyze />
            </div>
            <BillingCards />
            <BillingCycle />
            <ReadyToBillCard data={billingData} />
            <ReconciliationServiceGraph/>

        </>
    )
}

export default BillingDashboard
