import React from 'react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative bg-white rounded-lg w-[90vw] h-[90vh] max-w-4xl">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute -top-4 -right-4 bg-coral text-white rounded-full w-8 h-8 flex items-center justify-center hover:bg-primary-600 transition-colors z-10"
        >
          ×
        </button>
        
        {/* Content */}
        <div className="h-full w-full">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal; 