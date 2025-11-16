import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

export const Accordion = ({ 
  items = [
    { title: 'What is React?', content: 'React is a JavaScript library for building user interfaces, maintained by Meta and a community of developers.' },
    { title: 'Why use Tailwind CSS?', content: 'Tailwind CSS is a utility-first CSS framework that provides low-level utility classes to build custom designs without leaving your HTML.' },
    { title: 'How to make components reusable?', content: 'Create modular, configurable components with props, use composition patterns, and maintain clear documentation for easy integration.' }
  ]
}) => {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className="w-full max-w-3xl mx-auto space-y-3">
      {items.map((item, idx) => (
        <div
          key={idx}
          className="bg-white rounded-xl shadow-md overflow-hidden transition-all hover:shadow-lg"
        >
          <button
            onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
            className="w-full px-4 md:px-6 py-4 md:py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
          >
            <span className="font-semibold text-gray-800 text-sm md:text-base pr-4">
              {item.title}
            </span>
            <ChevronDown
              className={`w-5 h-5 text-gray-500 transition-transform flex-shrink-0 ${
                openIndex === idx ? 'rotate-180' : ''
              }`}
            />
          </button>
          
          <div
            className={`transition-all duration-300 ease-in-out ${
              openIndex === idx ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
            } overflow-hidden`}
          >
            <div className="px-4 md:px-6 pb-4 md:pb-5 text-gray-600 text-sm md:text-base">
              {item.content}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
