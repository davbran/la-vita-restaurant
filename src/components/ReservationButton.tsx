import React, { useState } from 'react';
import Modal from './Modal';

interface ReservationButtonProps {
  className?: string;
}

const ReservationButton: React.FC<ReservationButtonProps> = ({ className }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsModalOpen(true)}
        className={`bg-coral hover:bg-primary-600 text-white px-8 py-3 rounded-full transition-colors duration-300 ${className}`}
      >
        Book a Table
      </button>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <iframe 
          src="https://app.tableo.com/r/b-r35~F" 
          width="100%" 
          height="100%" 
          className="border-none min-h-[700px]"
          referrerPolicy="unsafe-url"
        />
      </Modal>
    </>
  );
};

export default ReservationButton;