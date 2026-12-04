'use client';

import React, { createContext, useContext, useState } from 'react';
import ModalPopUp from '../components/ModalPopUp';

interface ModalContextValue {
  isHackathonModalOpen: boolean;
  openHackathonModal: () => void;
  closeHackathonModal: () => void;
}

const ModalContext = createContext<ModalContextValue | null>(null);

export function ModalProvider({ children }: { children: React.ReactNode }) {
  const [isHackathonModalOpen, setIsHackathonModalOpen] = useState(false);

  return (
    <ModalContext.Provider
      value={{
        isHackathonModalOpen,
        openHackathonModal: () => setIsHackathonModalOpen(true),
        closeHackathonModal: () => setIsHackathonModalOpen(false),
      }}
    >
      {children}
      <ModalPopUp
        isOpen={isHackathonModalOpen}
        onClose={() => setIsHackathonModalOpen(false)}
      />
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

