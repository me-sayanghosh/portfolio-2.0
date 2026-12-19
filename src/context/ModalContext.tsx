'use client';

import React, { createContext, useContext, useState } from 'react';
import ModalPopUp from '../components/ModalPopUp';

interface ModalContextValue {
  openHackathonModal: () => void;
}

const ModalContext = createContext<ModalContextValue | null>(null);

export function ModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <ModalContext.Provider value={{ openHackathonModal: () => setIsOpen(true) }}>
      {children}
      <ModalPopUp isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </ModalContext.Provider>
  );
}

export function useModal() {
  const ctx = useContext(ModalContext);
  if (!ctx) {
    throw new Error('useModal must be used within ModalProvider');
  }
  return ctx;
}

