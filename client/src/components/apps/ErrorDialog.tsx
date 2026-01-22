import React from "react";
import { AlertTriangle } from "lucide-react";

export function ErrorDialog({ message, onClose }: { message: string, onClose: () => void }) {
  // Play sound on mount (simulated)
  React.useEffect(() => {
    // In a real app we'd play audio here
    console.log("Playing error sound");
  }, []);

  return (
    <div className="p-4 flex flex-col items-center bg-[#ece9d8] h-full justify-center">
      <div className="flex items-start gap-4 mb-6">
         <img src="https://img.icons8.com/color/48/error.png" alt="Error" className="w-8 h-8" />
         <div className="max-w-[200px] text-sm">
           <p className="mb-2">An error has occurred in application {message}.</p>
           <p>If you were in the middle of something, the information you were working on might be lost.</p>
         </div>
      </div>
      
      <div className="flex gap-2 mt-auto">
        <button 
          onClick={onClose}
          className="px-6 py-1 bg-gradient-to-b from-white to-[#dcd6cb] border border-[#003c74] rounded-[3px] shadow-[inset_-1px_-1px_1px_#dcd6cb] hover:shadow-[inset_1px_1px_1px_rgba(255,200,0,0.3)] active:bg-[#dcd6cb] text-sm"
        >
          Close
        </button>
        <button 
           className="px-6 py-1 bg-gradient-to-b from-white to-[#dcd6cb] border border-[#003c74] rounded-[3px] shadow-[inset_-1px_-1px_1px_#dcd6cb] hover:shadow-[inset_1px_1px_1px_rgba(255,200,0,0.3)] active:bg-[#dcd6cb] text-sm disabled:opacity-50"
           disabled
        >
          Debug
        </button>
      </div>
    </div>
  );
}
