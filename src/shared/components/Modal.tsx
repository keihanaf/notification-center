import type { ReactNode } from 'react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  actions?: ReactNode;
}

export const Modal = ({ isOpen, onClose, title, children, actions }: ModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="modal modal-open">
      <div className="modal-box glass-card">
        <h3 className="font-bold text-lg mb-4">{title}</h3>
        <div className="py-4">{children}</div>
        <div className="modal-action">
          {actions || (
            <button className="btn" onClick={onClose}>
              Close
            </button>
          )}
        </div>
      </div>
      <div className="modal-backdrop" onClick={onClose}></div>
    </div>
  );
};
