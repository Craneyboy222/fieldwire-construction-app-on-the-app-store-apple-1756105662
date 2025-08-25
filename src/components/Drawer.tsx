import React, { useState } from 'react';
import { Transition } from '@headlessui/react';

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

const Drawer: React.FC<DrawerProps> = ({ isOpen, onClose, children }) => {
  return (
    <Transition show={isOpen} className="fixed inset-0 z-50 overflow-hidden">
      <div className="fixed inset-0 bg-black opacity-50" onClick={onClose} />
      <div className="fixed inset-y-0 right-0 max-w-full flex">
        <Transition.Child
          enter="transform transition ease-in-out duration-300 sm:duration-500"
          enterFrom="translate-x-full"
          enterTo="translate-x-0"
          leave="transform transition ease-in-out duration-300 sm:duration-500"
          leaveFrom="translate-x-0"
          leaveTo="translate-x-full"
        >
          <div className="w-screen max-w-md">
            <div className="h-full flex flex-col py-6 bg-white shadow-xl overflow-y-auto">
              <button
                aria-label="Close drawer"
                className="focus:outline-none"
                onClick={onClose}
              >
                Close
              </button>
              {children}
            </div>
          </div>
        </Transition.Child>
      </div>
    </Transition>
  );
};

export default Drawer;
