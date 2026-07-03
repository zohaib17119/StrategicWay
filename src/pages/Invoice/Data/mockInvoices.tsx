export interface Invoice {
  invoiceId: string;
  patient: string;
  amount: string;
  date: string;
  status: 'PAID' | 'PENDING' | 'OVERDUE';
  company: string;
  address: string;
  city: string;
  phone: string;
  fax: string;
  customerID: string;
  serviceDate: string;
  service: string;
  rate: string;
  hours: string;
  subtotal: string;
  other: string;
  comments: string;
  shiftWorked: string;
  kronosId: string;
  employeeName: string;
  facility: string;
  weekEnding: string;
  billToName: string; // Added field for billing name
  billToCompanyName: string; // Added field for billing company name
  billToStreetAddress: string; // Added field for billing street address
  billToCityStateZip: string; // Added field for billing city, state, and ZIP
  billToPhone: string; // Added field for billing phone
  contactName: string; // Added field for contact name
  contactPhone: string; // Added field for contact phone
  contactEmail: string; // Added field for contact email
}

const invoices: Invoice[] = [
  {
    invoiceId: 'INV-001',
    patient: 'John Doe',
    amount: '$4100',
    date: '2025-04-10',
    status: 'PENDING',
    company: 'Your Company Name',
    address: '123 Main Street',
    city: 'City, ST ZIP',
    phone: '123-456-7890',
    fax: '123-456-7891',
    customerID: 'CUST-123',
    serviceDate: '2025-04-14',
    service: 'Multiple Shifts Worked',
    rate: '$50/hr, $60/hr',
    hours: '75', // 40 + 35
    subtotal: '$4100',
    other: '$0',
    comments: 'Please make payment within 30 days.',
    shiftWorked: 'Morning, Evening',
    kronosId: '12345, 67890',
    employeeName: 'Jane Smith, John Doe',
    facility: 'Facility A, Facility B',
    weekEnding: '2025-04-14',
    billToName: 'John Smith',
    billToCompanyName: 'Acme Corporation',
    billToStreetAddress: '456 Elm Street',
    billToCityStateZip: 'City, ST ZIP',
    billToPhone: '987-654-3210',
    contactName: 'Jane Doe',
    contactPhone: '123-456-7890',
    contactEmail: 'test@gmail.com',
  },
  {
    invoiceId: 'INV-002',
    patient: 'Alice Johnson',
    amount: '$3200',
    date: '2025-04-08',
    status: 'PAID',
    company: 'Your Company Name',
    address: '456 Oak Avenue',
    city: 'City, ST ZIP',
    phone: '234-567-8901',
    fax: '234-567-8902',
    customerID: 'CUST-456',
    serviceDate: '2025-04-12',
    service: 'Night Shift',
    rate: '$40/hr',
    hours: '80',
    subtotal: '$3200',
    other: '$0',
    comments: 'Thank you for your prompt payment.',
    shiftWorked: 'Night',
    kronosId: '23456',
    employeeName: 'Michael Brown',
    facility: 'Facility C',
    weekEnding: '2025-04-12',
    billToName: 'Alice Johnson',
    billToCompanyName: 'Tech Solutions',
    billToStreetAddress: '789 Pine Street',
    billToCityStateZip: 'City, ST ZIP',
    billToPhone: '876-543-2109',
    contactName: 'Robert Smith',
    contactPhone: '234-567-8901',
    contactEmail: 'alice.johnson@techsolutions.com',
  },
  {
    invoiceId: 'INV-003',
    patient: 'Bob Williams',
    amount: '$1500',
    date: '2025-04-07',
    status: 'OVERDUE',
    company: 'Your Company Name',
    address: '789 Maple Lane',
    city: 'City, ST ZIP',
    phone: '345-678-9012',
    fax: '345-678-9013',
    customerID: 'CUST-789',
    serviceDate: '2025-04-10',
    service: 'Day Shift',
    rate: '$50/hr',
    hours: '30',
    subtotal: '$1500',
    other: '$0',
    comments: 'Payment overdue. Please settle immediately.',
    shiftWorked: 'Day',
    kronosId: '34567',
    employeeName: 'Sarah Lee',
    facility: 'Facility D',
    weekEnding: '2025-04-10',
    billToName: 'Bob Williams',
    billToCompanyName: 'HealthCare Inc.',
    billToStreetAddress: '123 Birch Road',
    billToCityStateZip: 'City, ST ZIP',
    billToPhone: '765-432-1098',
    contactName: 'Emily Davis',
    contactPhone: '345-678-9012',
    contactEmail: 'bob.williams@healthcare.com',
  },
  {
    invoiceId: 'INV-004',
    patient: 'Charlie Davis',
    amount: '$2800',
    date: '2025-04-09',
    status: 'PENDING',
    company: 'Your Company Name',
    address: '321 Cedar Street',
    city: 'City, ST ZIP',
    phone: '456-789-0123',
    fax: '456-789-0124',
    customerID: 'CUST-101',
    serviceDate: '2025-04-13',
    service: 'Weekend Shifts',
    rate: '$70/hr',
    hours: '40',
    subtotal: '$2800',
    other: '$0',
    comments: 'Awaiting payment confirmation.',
    shiftWorked: 'Weekend',
    kronosId: '45678',
    employeeName: 'David Clark',
    facility: 'Facility E',
    weekEnding: '2025-04-13',
    billToName: 'Charlie Davis',
    billToCompanyName: 'Logistics Co.',
    billToStreetAddress: '654 Spruce Avenue',
    billToCityStateZip: 'City, ST ZIP',
    billToPhone: '654-321-0987',
    contactName: 'Sophia Wilson',
    contactPhone: '456-789-0123',
    contactEmail: 'charlie.davis@logisticsco.com',
  },
  {
    invoiceId: 'INV-005',
    patient: 'Emma Wilson',
    amount: '$5000',
    date: '2025-04-06',
    status: 'PAID',
    company: 'Your Company Name',
    address: '987 Willow Drive',
    city: 'City, ST ZIP',
    phone: '567-890-1234',
    fax: '567-890-1235',
    customerID: 'CUST-202',
    serviceDate: '2025-04-11',
    service: 'Full Week',
    rate: '$50/hr',
    hours: '100',
    subtotal: '$5000',
    other: '$0',
    comments: 'Thank you for your business.',
    shiftWorked: 'Full Week',
    kronosId: '56789',
    employeeName: 'Olivia Martinez',
    facility: 'Facility F',
    weekEnding: '2025-04-11',
    billToName: 'Emma Wilson',
    billToCompanyName: 'Retail Corp.',
    billToStreetAddress: '321 Aspen Way',
    billToCityStateZip: 'City, ST ZIP',
    billToPhone: '543-210-9876',
    contactName: 'Liam Johnson',
    contactPhone: '567-890-1234',
    contactEmail: 'emma.wilson@retailcorp.com',
  },
];

export const invoiceService = {
  // Get all invoices
  getAllInvoices: (): Promise<Invoice[]> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(invoices);
      }, 500);
    });
  },

  // Get invoice by ID
  getInvoiceById: (invoiceId: string): Promise<Invoice | undefined> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const invoice = invoices.find(inv => inv.invoiceId === invoiceId);
        resolve(invoice);
      }, 300);
    });
  },

  // Get invoices by multiple IDs
  getInvoicesByIds: (invoiceIds: string[]): Promise<Invoice[]> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const selectedInvoices = invoices.filter(invoice =>
          invoiceIds.includes(invoice.invoiceId)
        );
        resolve(selectedInvoices);
      }, 500);
    });
  }
};