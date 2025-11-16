import { useState } from "react";
import { Menu, X } from 'lucide-react';


export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = ['Home', 'About', 'Services', 'Portfolio', 'Contact'];

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold mb-4">4. Navigation Bar</h2>
      <nav className="bg-white shadow-lg rounded-lg">
        <div className="px-4 md:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-2xl font-bold text-blue-600">Logo</div>
            
            <div className="hidden lg:flex space-x-8">
              {menuItems.map((item) => (
                <a
                  key={item}
                  href="#"
                  className="text-gray-700 hover:text-blue-600 transition-colors font-medium"
                >
                  {item}
                </a>
              ))}
            </div>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="lg:hidden border-t border-gray-200 animate-slideDown">
            {menuItems.map((item) => (
              <a
                key={item}
                href="#"
                className="block px-4 py-3 text-gray-700 hover:bg-gray-100 transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
        )}
      </nav>
    </div>
  );
};
