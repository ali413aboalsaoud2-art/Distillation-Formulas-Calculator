
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Calculator from './components/Calculator';
import MaintenanceProcedures from './components/MaintenanceProcedures';
import { ThemeProvider } from './contexts/ThemeContext';

enum Tab {
  Calculator,
  Maintenance,
}

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.Calculator);

  const getTabClass = (tab: Tab) => {
    return activeTab === tab
      ? 'bg-primary text-primary-content'
      : 'bg-base-200 dark:bg-dark-base-200 hover:bg-base-300 dark:hover:bg-dark-base-300';
  };

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-base-100 dark:bg-dark-base-100 text-base-content dark:text-dark-base-content font-sans transition-colors duration-300">
        <Header />
        <main className="p-4 sm:p-6 md:p-8 max-w-7xl mx-auto">
          <div className="mb-6 sm:mb-8">
            <div className="flex justify-center border-b border-base-300 dark:border-dark-base-300">
              <nav className="flex space-x-2" aria-label="Tabs">
                <button
                  onClick={() => setActiveTab(Tab.Calculator)}
                  className={`px-4 py-2 text-sm sm:text-base font-medium rounded-t-lg transition-colors duration-200 ${getTabClass(Tab.Calculator)}`}
                >
                  Graph Calculator
                </button>
                <button
                  onClick={() => setActiveTab(Tab.Maintenance)}
                  className={`px-4 py-2 text-sm sm:text-base font-medium rounded-t-lg transition-colors duration-200 ${getTabClass(Tab.Maintenance)}`}
                >
                  Maintenance & Procedures
                </button>
              </nav>
            </div>
          </div>
          
          <div className="animate-fade-in">
            {activeTab === Tab.Calculator && <Calculator />}
            {activeTab === Tab.Maintenance && <MaintenanceProcedures />}
          </div>
        </main>
        <footer className="text-center p-4 text-xs text-base-content/60 dark:text-dark-base-content/60">
          <p>&copy; 2024 Distillation Chemistry Calculator. All rights reserved.</p>
        </footer>
      </div>
    </ThemeProvider>
  );
};

export default App;
