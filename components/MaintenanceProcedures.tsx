
import React, { useState } from 'react';
import Card from './ui/Card';

interface AccordionItemProps {
  title: string;
  children: React.ReactNode;
}

const AccordionItem: React.FC<AccordionItemProps> = ({ title, children }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-base-300 dark:border-dark-base-300">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center p-4 text-left font-semibold text-lg hover:bg-base-100 dark:hover:bg-dark-base-100 transition-colors"
      >
        <span>{title}</span>
        <svg
          className={`w-5 h-5 transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
        </svg>
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-screen' : 'max-h-0'
        }`}
      >
        <div className="p-4 bg-base-100 dark:bg-dark-base-100 prose dark:prose-invert max-w-none">
          {children}
        </div>
      </div>
    </div>
  );
};


const MaintenanceProcedures: React.FC = () => {
  return (
    <Card>
      <h2 className="text-2xl font-bold mb-4 text-center">Water Distillation Device Maintenance</h2>
      <p className="text-center mb-6 text-base-content/80 dark:text-dark-base-content/80">
        Proper maintenance ensures the longevity and efficiency of your water distillation unit. Follow these procedures to keep your device in optimal condition.
      </p>
      <div className="rounded-lg overflow-hidden border border-base-300 dark:border-dark-base-300">
        <AccordionItem title="Daily Procedures">
          <ul>
            <li><strong>Check Water Levels:</strong> Ensure the boiling chamber has an adequate water supply before starting a cycle.</li>
            <li><strong>Inspect for Leaks:</strong> Briefly check around the unit for any signs of water leakage.</li>
            <li><strong>Empty Collection Container:</strong> After each cycle, empty the purified water from the collection container into a clean storage vessel.</li>
          </ul>
        </AccordionItem>
        <AccordionItem title="Weekly Cleaning">
          <p>Regular cleaning prevents mineral buildup (scale) which can reduce efficiency and affect the taste of the water.</p>
          <ol>
            <li><strong>Unplug the Unit:</strong> Always disconnect the distiller from the power source before cleaning.</li>
            <li><strong>Fill with Cleaning Solution:</strong> Fill the boiling chamber with hot water up to the fill line and add a distillation cleaning agent (typically citric acid based).</li>
            <li><strong>Soak:</strong> Let the solution sit for several hours, or overnight for heavy scaling. Do not turn the unit on.</li>
            <li><strong>Rinse Thoroughly:</strong> Discard the cleaning solution and rinse the boiling chamber multiple times with clean water to remove any residual cleaner.</li>
            <li><strong>Wipe Exterior:</strong> Use a soft, damp cloth to wipe down the exterior of the unit.</li>
          </ol>
        </AccordionItem>
        <AccordionItem title="Monthly Checks">
          <ul>
            <li><strong>Activated Carbon Filter:</strong> Check the post-filter (if equipped). These are typically made of activated carbon and should be replaced every 1-3 months depending on usage to remove volatile organic compounds (VOCs).</li>
            <li><strong>Inspect Gaskets and Seals:</strong> Check the lid gasket for any cracks or signs of wear. A proper seal is crucial for efficient distillation.</li>
            <li><strong>Check Power Cord:</strong> Inspect the power cord for any fraying or damage.</li>
          </ul>
        </AccordionItem>
        <AccordionItem title="Troubleshooting Tips">
          <h4>Unit not starting:</h4>
          <ul>
            <li>Ensure the unit is properly plugged into a working outlet.</li>
            <li>Check if the power cord is securely attached to the distiller.</li>
            <li>Some units have a reset button; check your user manual.</li>
          </ul>
          <h4>Low water output:</h4>
          <ul>
            <li>This is often a sign of heavy scale buildup in the boiling chamber. Perform a thorough cleaning.</li>
            <li>Check for a poor seal on the lid gasket, which could allow steam to escape.</li>
          </ul>
        </AccordionItem>
      </div>
    </Card>
  );
};

export default MaintenanceProcedures;
