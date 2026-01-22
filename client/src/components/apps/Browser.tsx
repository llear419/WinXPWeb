import React, { useState } from "react";
import { ArrowLeft, ArrowRight, RefreshCw, Home, Search } from "lucide-react";

export function Browser() {
  const [url, setUrl] = useState("https://www.google.com/search?igu=1");
  const [inputValue, setInputValue] = useState("https://www.google.com");

  const handleGo = () => {
    let target = inputValue;
    if (!target.startsWith("http")) {
      target = "https://" + target;
    }
    setUrl(target);
  };

  return (
    <div className="flex flex-col h-full bg-[#f1f1f1]">
      {/* Toolbar */}
      <div className="bg-[#ece9d8] border-b border-[#d0d0bf] p-1 flex items-center gap-2 shadow-sm">
         <button className="p-1 rounded-full hover:bg-black/5 disabled:opacity-50" disabled>
           <div className="w-6 h-6 bg-[#3c8f26] rounded-full flex items-center justify-center border border-[#2b681b]">
             <ArrowLeft size={14} className="text-white" />
           </div>
         </button>
         <button className="p-1 rounded-full hover:bg-black/5 disabled:opacity-50" disabled>
            <div className="w-6 h-6 bg-[#3c8f26] rounded-full flex items-center justify-center border border-[#2b681b]">
             <ArrowRight size={14} className="text-white" />
           </div>
         </button>
         <button className="p-1 hover:bg-black/5"><RefreshCw size={16} className="text-[#555]" /></button>
         <button className="p-1 hover:bg-black/5"><Home size={16} className="text-[#555]" /></button>
         
         <div className="w-[1px] h-6 bg-gray-400 mx-1"></div>
         
         <span className="text-xs text-gray-600">Address</span>
         <div className="flex-1 flex items-center">
            <input 
              className="w-full text-xs p-1 border border-[#7f9db9] shadow-inner h-6 outline-none"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleGo()}
            />
            <button 
              onClick={handleGo}
              className="ml-1 px-2 h-6 bg-[#3c8f26] text-white text-xs rounded-sm border border-[#2b681b] flex items-center gap-1"
            >
              Go <ArrowRight size={10} />
            </button>
         </div>
      </div>

      {/* Content */}
      <div className="flex-1 relative bg-white">
        <iframe 
          src={url} 
          className="w-full h-full border-none"
          title="Browser"
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
        />
      </div>
    </div>
  );
}
