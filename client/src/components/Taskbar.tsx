import React, { useState, useEffect } from "react";
import { useWindowManager } from "./WindowManager";
import { format } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";
import { Power, LogOut } from "lucide-react";

export function Taskbar() {
  const { windows, activeWindowId, focusWindow, minimizeWindow, openWindow } = useWindowManager();
  const [isStartOpen, setIsStartOpen] = useState(false);
  const [isProgramsOpen, setIsProgramsOpen] = useState(false);
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleTaskClick = (id: string, isMinimized: boolean) => {
    if (activeWindowId === id && !isMinimized) {
      minimizeWindow(id);
    } else {
      focusWindow(id);
    }
  };

  const getTaskIcon = (type: string) => {
    switch (type) {
      case 'notepad': return "https://img.icons8.com/color/48/notepad.png";
      case 'game': return "https://img.icons8.com/color/48/bomb.png";
      case 'terminal': return "https://img.icons8.com/color/48/run-command.png";
      case 'control-panel': return "https://img.icons8.com/color/48/control-panel.png";
      case 'email': return "https://img.icons8.com/color/48/ms-outlook.png";
      case 'printers': return "https://img.icons8.com/color/48/printer-door-open.png";
      case 'browser': return "https://img.icons8.com/color/48/internet-explorer.png";
      default: return "https://img.icons8.com/color/48/opened-folder.png";
    }
  };

  return (
    <>
      {/* Start Menu Overlay */}
      <AnimatePresence>
        {isStartOpen && (
          <>
            <div 
              className="fixed inset-0 z-40" 
              onClick={() => setIsStartOpen(false)}
            />
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="fixed bottom-[32px] left-0 z-50 xp-start-menu w-[380px] h-[480px] flex flex-col font-sans"
            >
              <div className="xp-start-header h-14 flex items-center px-2 gap-3 shadow-md relative z-10 cursor-pointer" onClick={() => openWindow('control-panel', 'Control Panel')}>
                <div className="w-10 h-10 bg-white rounded-full border-2 border-white/40 overflow-hidden shadow-sm flex items-center justify-center">
                  <img src="https://img.icons8.com/fluency/48/user-male-circle.png" alt="User" id="start-profile-pic" />
                </div>
                <span className="text-white font-bold text-lg drop-shadow-md">Administrator</span>
              </div>
              
              <div className="flex flex-1 border-t border-[#ea8d3b]">
                <div className="w-1/2 xp-start-body-left p-2 flex flex-col gap-1">
                  <StartMenuItem 
                    icon="https://img.icons8.com/color/48/internet-explorer.png" 
                    label="Internet" 
                    sub="Internet Explorer"
                    bold
                    onClick={() => { openWindow('browser', 'Internet Explorer'); setIsStartOpen(false); }}
                  />
                  <StartMenuItem 
                    icon="https://img.icons8.com/color/48/ms-outlook.png" 
                    label="E-mail" 
                    sub="Outlook Express"
                    bold
                    onClick={() => { openWindow('email', 'Outlook Express'); setIsStartOpen(false); }}
                  />
                  
                  <div className="h-[1px] bg-gray-200 my-1 mx-2"></div>
                  
                  <StartMenuItem 
                    icon="https://img.icons8.com/color/48/notepad.png" 
                    label="Notepad"
                    onClick={() => { openWindow('notepad', 'Untitled - Notepad'); setIsStartOpen(false); }}
                  />
                  <StartMenuItem 
                    icon="https://img.icons8.com/color/48/minesweeper.png" 
                    label="Minesweeper"
                    onClick={() => { openWindow('game', 'Minesweeper'); setIsStartOpen(false); }}
                  />
                  
                  <div className="relative mt-auto">
                    <div 
                      className={`p-2 text-center text-xs text-gray-500 hover:bg-[#2f71cd] hover:text-white cursor-pointer rounded flex items-center justify-center gap-1 ${isProgramsOpen ? 'bg-[#2f71cd] text-white' : ''}`}
                      onMouseEnter={() => setIsProgramsOpen(true)}
                    >
                      All Programs <span className="text-[10px] ml-1">▶</span>
                    </div>
                    {isProgramsOpen && (
                      <div 
                        className="fixed bottom-[80px] left-[380px] z-[60] bg-[#f0f0f0] border-2 border-[#ea8d3b] shadow-xl w-[200px] p-1 flex flex-col gap-1"
                        onMouseLeave={() => setIsProgramsOpen(false)}
                      >
                        <StartMenuItemSmall icon="https://img.icons8.com/color/48/bomb.png" label="Games" hasArrow />
                        <StartMenuItemSmall icon="https://img.icons8.com/color/48/paint-palette.png" label="Accessories" hasArrow />
                        <StartMenuItemSmall icon="https://img.icons8.com/color/48/run-command.png" label="Command Prompt" onClick={() => { openWindow('terminal', 'Command Prompt'); setIsStartOpen(false); setIsProgramsOpen(false); }} />
                        <StartMenuItemSmall icon="https://img.icons8.com/color/48/internet-explorer.png" label="Internet Explorer" onClick={() => { openWindow('browser', 'Internet Explorer'); setIsStartOpen(false); setIsProgramsOpen(false); }} />
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="w-1/2 xp-start-body-right p-2 flex flex-col gap-1 text-[#00136b] text-sm">
                  <StartMenuItemSmall 
                    icon="https://img.icons8.com/color/48/folder-invoices.png" 
                    label="My Documents" 
                    bold
                    onClick={() => { openWindow('explorer', 'My Documents'); setIsStartOpen(false); }}
                  />
                  <StartMenuItemSmall 
                    icon="https://img.icons8.com/color/48/opened-folder.png" 
                    label="My Recent Documents" 
                    hasArrow
                  />
                  <StartMenuItemSmall 
                    icon="https://img.icons8.com/color/48/pictures-folder.png" 
                    label="My Pictures" 
                    bold
                  />
                  <StartMenuItemSmall 
                    icon="https://img.icons8.com/color/48/music-folder.png" 
                    label="My Music" 
                    bold
                  />
                  <StartMenuItemSmall 
                    icon="https://img.icons8.com/color/48/monitor.png" 
                    label="My Computer" 
                    bold
                    onClick={() => { openWindow('explorer', 'My Computer'); setIsStartOpen(false); }}
                  />
                  
                  <div className="h-[1px] bg-[#95bdee] my-1 mx-2"></div>

                  <StartMenuItemSmall 
                    icon="https://img.icons8.com/color/48/control-panel.png" 
                    label="Control Panel" 
                    onClick={() => { openWindow('control-panel', 'Control Panel'); setIsStartOpen(false); }}
                  />
                  <StartMenuItemSmall 
                    icon="https://img.icons8.com/color/48/printer-door-open.png" 
                    label="Printers and Faxes" 
                    onClick={() => { openWindow('printers', 'Printers and Faxes'); setIsStartOpen(false); }}
                  />
                  
                  <div className="h-[1px] bg-[#95bdee] my-1 mx-2"></div>

                  <StartMenuItemSmall 
                    icon="https://img.icons8.com/color/48/help.png" 
                    label="Help and Support" 
                  />
                  <StartMenuItemSmall 
                    icon="https://img.icons8.com/color/48/search--v1.png" 
                    label="Search" 
                  />
                  <StartMenuItemSmall 
                    icon="https://img.icons8.com/color/48/run-command.png" 
                    label="Run..." 
                    onClick={() => { openWindow('terminal', 'Command Prompt'); setIsStartOpen(false); }}
                  />
                </div>
              </div>

              <div className="h-10 bg-[#3f8cf3] border-t border-[#ea8d3b] flex justify-end items-center px-3 gap-3 rounded-b-[4px]">
                 <button className="flex items-center gap-1 text-white hover:brightness-110 text-sm">
                    <LogOut size={16} /> Log Off
                 </button>
                 <button className="flex items-center gap-1 text-white hover:brightness-110 text-sm ml-2">
                    <div className="bg-[#e95a28] p-0.5 rounded shadow-sm"><Power size={14} /></div> Turn Off Computer
                 </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Taskbar */}
      <div className="fixed bottom-0 left-0 right-0 h-[30px] xp-taskbar flex items-center z-50 select-none">
        {/* Start Button */}
        <div 
          onClick={() => setIsStartOpen(!isStartOpen)}
          className={`
            xp-start-button h-full px-2 flex items-center gap-1 cursor-pointer
            ${isStartOpen ? 'brightness-90 active' : ''}
          `}
        >
          <img 
            src="https://img.icons8.com/color/48/windows-logo.png" 
            alt="Windows" 
            className="w-5 h-5 drop-shadow-md"
          />
          <span className="text-white font-bold italic text-shadow-md pr-2 pt-0.5 text-lg" style={{ fontFamily: 'Tahoma' }}>start</span>
        </div>

        {/* Separator */}
        <div className="w-[2px] h-[80%] bg-[rgba(0,0,0,0.2)] ml-1 border-r border-[rgba(255,255,255,0.1)]"></div>

        {/* Quick Launch (Simulated) */}
        <div className="flex items-center px-2 gap-1">
          <img src="https://img.icons8.com/color/48/internet-explorer.png" className="w-4 h-4 cursor-pointer hover:brightness-110" />
          <img src="https://img.icons8.com/color/48/monitor.png" className="w-4 h-4 cursor-pointer hover:brightness-110" />
        </div>
        
        <div className="w-[2px] h-[80%] bg-[rgba(0,0,0,0.2)] mr-1 border-r border-[rgba(255,255,255,0.1)]"></div>

        {/* Running Tasks */}
        <div className="flex-1 flex gap-1 px-1 overflow-hidden">
          {windows.map((window) => (
            <button
              key={window.id}
              onClick={() => handleTaskClick(window.id, window.isMinimized)}
              className={`
                min-w-[150px] max-w-[200px] h-[24px] rounded-[2px] px-2 flex items-center gap-2 text-xs truncate
                transition-colors duration-75
                ${activeWindowId === window.id && !window.isMinimized
                  ? 'bg-[#1f50b8] text-white shadow-inner border border-[#173d8c]' 
                  : 'bg-[#3c81f3] text-white hover:bg-[#5394ff] shadow-sm border border-[#2b6fc2]'}
              `}
            >
              <img 
                src={getTaskIcon(window.type)} 
                className="w-4 h-4" 
                alt="Icon" 
              />
              <span className="truncate pt-0.5">{window.title}</span>
            </button>
          ))}
        </div>

        {/* System Tray */}
        <div className="h-full bg-[#0b77e9] px-3 flex items-center gap-2 border-l border-[#122e73] shadow-inner text-white text-xs font-sans">
          <img src="https://img.icons8.com/color/48/medium-volume.png" className="w-4 h-4" />
          <img src="https://img.icons8.com/color/48/usb-connected.png" className="w-4 h-4" />
          <span className="pl-1">{format(time, "h:mm aa")}</span>
        </div>
      </div>
    </>
  );
}

function StartMenuItem({ icon, label, sub, bold, onClick }: any) {
  return (
    <div 
      className="flex items-center gap-2 p-1 hover:bg-[#2f71cd] hover:text-white cursor-pointer rounded group"
      onClick={onClick}
    >
      <img src={icon} alt={label} className="w-8 h-8" />
      <div className="flex flex-col justify-center leading-tight">
        <span className={`${bold ? 'font-bold' : ''} text-gray-800 group-hover:text-white`}>{label}</span>
        {sub && <span className="text-[10px] text-gray-500 group-hover:text-gray-200">{sub}</span>}
      </div>
    </div>
  );
}

function StartMenuItemSmall({ icon, label, bold, hasArrow, onClick }: any) {
  return (
    <div 
      className="flex items-center gap-2 p-1 hover:bg-[#2f71cd] hover:text-white cursor-pointer rounded group"
      onClick={onClick}
    >
      <img src={icon} alt={label} className="w-5 h-5" />
      <span className={`flex-1 ${bold ? 'font-bold' : ''} pt-0.5`}>{label}</span>
      {hasArrow && <span className="text-[10px] opacity-50">▶</span>}
    </div>
  );
}
