import { createContext, useContext, useState, type ReactNode } from 'react';

interface InquiryContextValue {
  isOpen: boolean;
  preselectedService: string;
  openDrawer: (serviceTitle?: string) => void;
  closeDrawer: () => void;
}

const InquiryContext = createContext<InquiryContextValue | undefined>(undefined);

export function InquiryProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState('Cyber Security');

  const openDrawer = (serviceTitle?: string) => {
    if (serviceTitle) {
      setPreselectedService(serviceTitle);
    }
    setIsOpen(true);
  };

  const closeDrawer = () => setIsOpen(false);

  return (
    <InquiryContext.Provider value={{ isOpen, preselectedService, openDrawer, closeDrawer }}>
      {children}
    </InquiryContext.Provider>
  );
}

export function useInquiryDrawer(): InquiryContextValue {
  const ctx = useContext(InquiryContext);
  if (!ctx) {
    throw new Error('useInquiryDrawer must be used inside InquiryProvider');
  }
  return ctx;
}
