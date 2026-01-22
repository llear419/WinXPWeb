import React from 'react';

const PrintersFaxes: React.FC = () => {
  return (
    <div className="h-full bg-white p-4 font-sans text-sm">
      <div className="flex gap-4 mb-8">
        <img src="https://img.icons8.com/color/48/printer-door-open.png" className="w-12 h-12" alt="Printers" />
        <div>
          <h1 className="text-xl font-bold text-[#003399]">Printers and Faxes</h1>
        </div>
      </div>
      
      <div className="grid grid-cols-4 gap-4">
        <div className="flex flex-col items-center gap-1 cursor-pointer p-2 hover:bg-blue-50 rounded">
          <img src="https://img.icons8.com/color/48/printer.png" className="w-10 h-10" />
          <span className="text-xs text-center">Add Printer</span>
        </div>
        <div className="flex flex-col items-center gap-1 cursor-pointer p-2 hover:bg-blue-50 rounded">
          <img src="https://img.icons8.com/color/48/printer.png" className="w-10 h-10 opacity-60" />
          <span className="text-xs text-center">HP LaserJet 4P</span>
          <span className="text-[10px] text-gray-500">Offline</span>
        </div>
        <div className="flex flex-col items-center gap-1 cursor-pointer p-2 hover:bg-blue-50 rounded">
          <img src="https://img.icons8.com/color/48/fax.png" className="w-10 h-10" />
          <span className="text-xs text-center">Microsoft Office Document Image Writer</span>
          <span className="text-[10px] text-gray-500">Ready</span>
        </div>
      </div>
    </div>
  );
};

export default PrintersFaxes;
