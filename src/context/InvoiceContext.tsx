import { createContext, useState, ReactNode, useContext } from 'react';
import { Outlet } from 'react-router-dom';

interface InvoiceContextProps {
  selectedInvoices: string[];
  setSelectedInvoices: (invoiceIds: string[]) => void;
  clearSelection: () => void;
}

 const InvoiceContext = createContext<InvoiceContextProps>({
  selectedInvoices: [],
  setSelectedInvoices: () => {},
  clearSelection: () => {},
});

export function useInvoices(): InvoiceContextProps {
  return useContext(InvoiceContext);
}

interface InvoiceProviderProps {
  children: ReactNode;
}

export function InvoiceProvider() {
  const [selectedInvoices, setSelectedInvoices] = useState<string[]>([]);

  const clearSelection = () => {
    setSelectedInvoices([]);
  };

  return (
    <InvoiceContext.Provider value={{ selectedInvoices, setSelectedInvoices, clearSelection }}>
      <Outlet />
    </InvoiceContext.Provider>
  );
}