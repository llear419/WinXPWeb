import React, { useRef } from "react";
import Draggable from "react-draggable";
import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Square, Maximize2 } from "lucide-react";
import { useWindowManager, type WindowInstance } from "./WindowManager";
import { Notepad } from "./apps/Notepad";
import { Explorer } from "./apps/Explorer";
import { Browser } from "./apps/Browser";
import { ErrorDialog } from "./apps/ErrorDialog";
import Minesweeper from "./apps/Minesweeper";
import Terminal from "./apps/Terminal";
import ControlPanel from "./apps/ControlPanel";
import EmailApp from "./apps/EmailApp";
import PrintersFaxes from "./apps/PrintersFaxes";

interface XPWindowProps {
  window: WindowInstance;
}

export function XPWindow({ window }: XPWindowProps) {
  const { focusWindow, closeWindow, minimizeWindow, maximizeWindow, activeWindowId } = useWindowManager();
  const nodeRef = useRef(null); // Required for react-draggable to avoid strict mode warnings

  const isActive = activeWindowId === window.id;

  const renderContent = () => {
    switch (window.type) {
      case "notepad":
        return <Notepad fileId={window.fileId} />;
      case "explorer":
        return <Explorer />;
      case "browser":
        return <Browser />;
      case "error":
        return <ErrorDialog message={window.title} onClose={() => closeWindow(window.id)} />;
      case "game":
        return <Minesweeper />;
      case "terminal":
        return <Terminal />;
      case "control-panel":
        return <ControlPanel />;
      case "email":
        return <EmailApp />;
      case "printers":
        return <PrintersFaxes />;
      default:
        return <div className="p-4">Unknown Application</div>;
    }
  };

  const getIcon = () => {
    switch (window.type) {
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

  if (window.isMinimized) return null;

  return (
    <Draggable
      handle=".title-bar"
      nodeRef={nodeRef}
      onMouseDown={() => focusWindow(window.id)}
      disabled={window.isMaximized}
      defaultPosition={{ x: 50 + (window.zIndex % 10) * 20, y: 50 + (window.zIndex % 10) * 20 }}
    >
      <motion.div
        ref={nodeRef}
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ duration: 0.2 }}
        className={`absolute xp-window flex flex-col bg-[#ece9d8] ${
          window.isMaximized ? "inset-0 !transform-none !top-0 !left-0 w-full h-[calc(100vh-30px)] rounded-none" : "w-[600px] h-[400px]"
        }`}
        style={{ zIndex: window.zIndex }}
      >
        {/* Title Bar */}
        <div
          className={`title-bar xp-titlebar flex items-center justify-between px-2 py-1 h-[30px] select-none ${
            !isActive ? "inactive" : ""
          }`}
          onDoubleClick={() => maximizeWindow(window.id)}
        >
          <div className="flex items-center gap-2 text-white font-bold text-shadow-sm truncate">
            <img 
              src={getIcon()} 
              className="w-4 h-4" 
              alt="Icon" 
            />
            <span className="drop-shadow-md text-[13px] tracking-wide pt-0.5 font-sans">
              {window.title}
            </span>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={(e) => { e.stopPropagation(); minimizeWindow(window.id); }}
              className="w-[21px] h-[21px] rounded-[3px] bg-gradient-to-b from-white to-[#d8d0c4] border border-white/60 hover:brightness-110 active:brightness-90 flex items-center justify-center shadow-sm"
            >
               <div className="w-2 h-1 bg-white border border-[#0054e3]/50 rounded-[1px] mt-1 opacity-70"></div>
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); maximizeWindow(window.id); }}
              className="w-[21px] h-[21px] rounded-[3px] bg-gradient-to-b from-white to-[#d8d0c4] border border-white/60 hover:brightness-110 active:brightness-90 flex items-center justify-center shadow-sm"
            >
              <div className="w-2.5 h-2.5 border-[1.5px] border-[#0054e3]/70 rounded-[1px]"></div>
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); closeWindow(window.id); }}
              className="w-[21px] h-[21px] rounded-[3px] bg-gradient-to-b from-[#e99787] to-[#d64a38] border border-white/60 hover:brightness-110 active:brightness-90 flex items-center justify-center shadow-sm ml-0.5"
            >
              <X className="w-4 h-4 text-white drop-shadow-md" strokeWidth={3} />
            </button>
          </div>
        </div>

        {/* Menu Bar (Standard) */}
        <div className="flex items-center bg-[#ece9d8] border-b border-[#d1cfc7] px-1 py-0.5 text-sm">
          <button className="px-2 py-0.5 hover:bg-[#316ac5] hover:text-white rounded-sm">File</button>
          <button className="px-2 py-0.5 hover:bg-[#316ac5] hover:text-white rounded-sm">Edit</button>
          <button className="px-2 py-0.5 hover:bg-[#316ac5] hover:text-white rounded-sm">View</button>
          <button className="px-2 py-0.5 hover:bg-[#316ac5] hover:text-white rounded-sm">Help</button>
        </div>

        {/* Content Area */}
        <div className="flex-1 bg-white relative overflow-hidden">
          {renderContent()}
        </div>
      </motion.div>
    </Draggable>
  );
}
