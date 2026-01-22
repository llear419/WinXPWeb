import React, { useEffect, useState } from "react";
import { WindowProvider, useWindowManager } from "@/components/WindowManager";
import { Taskbar } from "@/components/Taskbar";
import { XPWindow } from "@/components/XPWindow";
import { DesktopIcon } from "@/components/DesktopIcon";
import { AnimatePresence } from "framer-motion";

// Inner component to access context
function DesktopEnvironment() {
  const { windows, openWindow } = useWindowManager();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="w-screen h-screen overflow-hidden relative select-none crt-effect">
      {/* Wallpaper - Bliss */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0"
        style={{ 
          backgroundImage: `url("/assets/bliss.jpg")` 
        }}
      />
      
      {/* Desktop Icons */}
      <div className="absolute inset-0 z-0 p-2">
        <DesktopIcon 
          label="My Computer" 
          icon="https://img.icons8.com/color/48/monitor.png" 
          onDoubleClick={() => openWindow('explorer', 'My Computer')}
          x={10} y={10}
        />
        <DesktopIcon 
          label="Recycle Bin" 
          icon="https://img.icons8.com/color/48/trash.png" 
          onDoubleClick={() => openWindow('error', 'Recycle Bin.exe')}
          x={10} y={100}
        />
        <DesktopIcon 
          label="My Documents" 
          icon="https://img.icons8.com/color/48/folder-invoices.png" 
          onDoubleClick={() => openWindow('explorer', 'My Documents')}
          x={10} y={190}
        />
        <DesktopIcon 
          label="Internet Explorer" 
          icon="https://img.icons8.com/color/48/internet-explorer.png" 
          onDoubleClick={() => openWindow('browser', 'Internet Explorer')}
          x={10} y={280}
        />
        <DesktopIcon 
          label="Minesweeper" 
          icon="https://img.icons8.com/color/48/bomb.png" 
          onDoubleClick={() => openWindow('game', 'Minesweeper')}
          x={110} y={10}
        />
        <DesktopIcon 
          label="New Text Document" 
          icon="https://img.icons8.com/color/48/txt.png" 
          onDoubleClick={() => openWindow('notepad', 'Untitled.txt')}
          x={110} y={100}
        />
      </div>

      {/* Windows Layer */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        <AnimatePresence>
          {windows.map((window) => (
            <div key={window.id} className="pointer-events-auto">
              <XPWindow window={window} />
            </div>
          ))}
        </AnimatePresence>
      </div>

      {/* Taskbar */}
      <Taskbar />

      {/* Boot Screen Overlay (Simulated) */}
      {!mounted && (
        <div className="fixed inset-0 bg-black z-[9999] flex items-center justify-center">
           <div className="flex flex-col items-center gap-4">
             <img src="https://img.icons8.com/color/96/windows-logo.png" alt="Windows" />
             <div className="w-48 h-4 border-2 border-gray-600 rounded p-0.5">
               <div className="h-full bg-blue-500 w-full animate-pulse"></div>
             </div>
           </div>
        </div>
      )}
    </div>
  );
}

export default function Home() {
  return (
    <WindowProvider>
      <DesktopEnvironment />
    </WindowProvider>
  );
}
