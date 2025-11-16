import { useState } from "react";
import { Menu, X } from 'lucide-react';

export const NavbarSidebar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = ['Home', 'About', 'Services', 'Portfolio', 'Blog', 'Contact'];

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-8">
 
      <nav className="bg-white shadow-lg rounded-lg relative">

        {!isOpen && (
              <div className="px-4 md:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-2xl font-bold text-purple-600">Brand</div>
            
            <div className="hidden md:flex space-x-8">
              {menuItems.map((item) => (
                <a
                  key={item}
                  href="#"
                  className="text-gray-700 hover:text-purple-600 transition-colors font-medium"
                >
                  {item}
                </a>
              ))}
            </div>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors z-50"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>


        )}
      

        {isOpen && (
          <>
            <div
              className="fixed inset-0 bg-black/50 z-40 md:hidden"
              onClick={() => setIsOpen(false)}
            />
            <div className="fixed top-0 right-0 h-full w-64 bg-white shadow-2xl z-50 md:hidden animate-slideInRight">
              <div className="p-6">
                <div className="flex justify-between items-center mb-8">
                  <div className="text-2xl font-bold text-purple-600">Brand</div>
                  <button onClick={() => setIsOpen(false)} className="p-2">
                    <X className="w-6 h-6" />
                  </button>
                </div>
                {menuItems.map((item) => (
                  <a
                    key={item}
                    href="#"
                    className="block py-3 text-gray-700 hover:text-purple-600 transition-colors font-medium border-b border-gray-100"
                  >
                    {item}
                  </a>
                ))}
              </div>
            </div>
          </>
        )}
      </nav>
    </div>
  );
};
