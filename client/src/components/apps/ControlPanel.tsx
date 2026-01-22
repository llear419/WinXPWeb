import React, { useState } from 'react';
import { useWindowManager } from '../WindowManager';

const ControlPanel: React.FC = () => {
  const [wallpaperUrl, setWallpaperUrl] = useState('');
  const [profilePic, setProfilePic] = useState('https://img.icons8.com/fluency/48/user-male-circle.png');

  const updateWallpaper = () => {
    if (wallpaperUrl) {
      const wallpaperEl = document.querySelector('.bg-cover') as HTMLElement;
      if (wallpaperEl) {
        wallpaperEl.style.backgroundImage = `url("${wallpaperUrl}")`;
      }
    }
  };

  const updateProfile = () => {
    const newPic = prompt("Enter Image URL for Profile Picture:");
    if (newPic) setProfilePic(newPic);
  };

  return (
    <div className="h-full bg-[#f1f1f1] p-4 font-sans text-sm overflow-y-auto">
      <div className="flex gap-4 mb-8">
        <div className="w-16 h-16 bg-white border border-gray-300 p-1">
          <img src="https://img.icons8.com/color/48/control-panel.png" className="w-full h-full" alt="Icon" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-[#003399]">Control Panel</h1>
          <p className="text-gray-600">Pick a category to adjust your computer settings.</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="flex items-start gap-3 p-2 hover:bg-[#e6effb] cursor-pointer rounded border border-transparent hover:border-[#b4c9e4]">
          <img src="https://img.icons8.com/color/48/paint-palette.png" className="w-8 h-8" />
          <div>
            <h3 className="font-bold text-[#003399]">Appearance and Themes</h3>
            <div className="mt-2 space-y-2">
              <input 
                type="text" 
                placeholder="Paste Image URL for Wallpaper" 
                className="w-full px-2 py-1 border border-gray-400 text-xs"
                value={wallpaperUrl}
                onChange={(e) => setWallpaperUrl(e.target.value)}
              />
              <button 
                onClick={updateWallpaper}
                className="px-4 py-1 bg-gray-200 border border-gray-400 text-xs hover:bg-gray-300 active:bg-gray-400"
              >
                Apply Wallpaper
              </button>
            </div>
          </div>
        </div>

        <div className="flex items-start gap-3 p-2 hover:bg-[#e6effb] cursor-pointer rounded border border-transparent hover:border-[#b4c9e4]" onClick={updateProfile}>
          <img src="https://img.icons8.com/color/48/user-male-circle.png" className="w-8 h-8" />
          <div>
            <h3 className="font-bold text-[#003399]">User Accounts</h3>
            <p className="text-xs text-gray-500">Change your profile picture and password.</p>
            <div className="mt-2 flex items-center gap-2">
              <img src={profilePic} className="w-8 h-8 rounded-full border border-gray-300" />
              <span className="text-xs text-blue-700 underline">Change picture</span>
            </div>
          </div>
        </div>

        <div className="flex items-start gap-3 p-2 hover:bg-[#e6effb] cursor-pointer rounded border border-transparent hover:border-[#b4c9e4]">
          <img src="https://img.icons8.com/color/48/printer-door-open.png" className="w-8 h-8" />
          <div>
            <h3 className="font-bold text-[#003399]">Printers and Other Hardware</h3>
            <p className="text-xs text-gray-500">View and manage printers and hardware devices.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ControlPanel;
