import React, { useRef } from "react";
import Draggable from "react-draggable";

interface DesktopIconProps {
  label: string;
  icon: string;
  onDoubleClick: () => void;
  x?: number;
  y?: number;
}

export function DesktopIcon({ label, icon, onDoubleClick, x = 0, y = 0 }: DesktopIconProps) {
  const nodeRef = useRef(null);

  return (
    <Draggable
      nodeRef={nodeRef}
      defaultPosition={{ x, y }}
      grid={[10, 10]}
      bounds="parent"
    >
      <div
        ref={nodeRef}
        onDoubleClick={onDoubleClick}
        className="absolute flex flex-col items-center gap-1 w-[80px] cursor-pointer group p-1 border border-transparent hover:bg-blue-500/20 active:bg-blue-500/40 rounded-sm active:border-blue-500/50"
      >
        <img src={icon} alt={label} className="w-10 h-10 drop-shadow-md" />
        <span className="text-white text-xs text-center drop-shadow-[0_1px_1px_rgba(0,0,0,1)] line-clamp-2 px-1 py-0.5 rounded-sm group-hover:bg-blue-600/50 leading-tight select-none font-sans">
          {label}
        </span>
      </div>
    </Draggable>
  );
}
