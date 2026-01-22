import React, { useState } from "react";
import { useFiles, useDeleteFile, useCreateFile } from "@/hooks/use-files";
import { useWindowManager } from "../WindowManager";
import { Loader2, Trash2, Plus, FolderPlus } from "lucide-react";

export function Explorer() {
  const { data: files, isLoading } = useFiles();
  const { openWindow } = useWindowManager();
  const deleteFile = useDeleteFile();
  const createFile = useCreateFile();
  const [isCreating, setIsCreating] = useState(false);

  if (isLoading) {
    return (
      <div className="h-full flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-gray-400" />
      </div>
    );
  }

  const userFiles = files?.filter(f => f.type === 'file' || f.type === 'folder') || [];

  const handleCreateFile = () => {
    const fileName = prompt("Enter file name:");
    if (fileName) {
      createFile.mutate({
        name: fileName,
        type: "file",
        icon: "notepad",
        content: "",
        positionX: 0,
        positionY: 0
      });
    }
  };

  const handleCreateFolder = () => {
    const folderName = prompt("Enter folder name:");
    if (folderName) {
      createFile.mutate({
        name: folderName,
        type: "folder",
        icon: "folder",
        positionX: 0,
        positionY: 0
      });
    }
  };

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Address Bar */}
      <div className="h-8 bg-[#ece9d8] flex items-center px-2 gap-2 border-b border-[#d1cfc7]">
        <span className="text-gray-500 text-xs">Address</span>
        <div className="flex-1 bg-white border border-[#7f9db9] h-5 flex items-center px-1 text-xs shadow-inner">
          C:\Documents and Settings\Administrator\My Documents
        </div>
        <button className="px-2 h-5 bg-[#3c8f26] text-white text-xs rounded-sm border border-[#2b681b] flex items-center">
          Go
        </button>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <div className="w-48 bg-[#658ec6] p-3 text-white hidden md:block overflow-y-auto">
          <div className="mb-4">
             <h3 className="font-bold text-sm mb-1 flex items-center gap-1">
               <img src="https://img.icons8.com/color/48/folder-invoices.png" className="w-4 h-4" />
               File and Folder Tasks
             </h3>
             <ul className="text-xs pl-5 space-y-1 text-[#d3e5fa] cursor-pointer">
               <li className="hover:underline hover:text-white flex items-center gap-1" onClick={handleCreateFolder}>
                 <FolderPlus size={12} /> Make a new folder
               </li>
               <li className="hover:underline hover:text-white flex items-center gap-1" onClick={handleCreateFile}>
                 <Plus size={12} /> Create a new file
               </li>
               <li className="hover:underline hover:text-white">Publish this folder to the Web</li>
               <li className="hover:underline hover:text-white">Share this folder</li>
             </ul>
          </div>
          
          <div className="mb-4">
             <h3 className="font-bold text-sm mb-1 flex items-center gap-1">
               <img src="https://img.icons8.com/color/48/opened-folder.png" className="w-4 h-4" />
               Other Places
             </h3>
             <ul className="text-xs pl-5 space-y-1 text-[#d3e5fa] cursor-pointer">
               <li className="hover:underline hover:text-white" onClick={() => openWindow('explorer', 'My Computer')}>My Computer</li>
               <li className="hover:underline hover:text-white">My Network Places</li>
             </ul>
          </div>
        </div>

        {/* File List */}
        <div className="flex-1 p-4 bg-white overflow-y-auto">
          {userFiles.length === 0 ? (
            <div className="text-center text-gray-400 mt-10">Folder is empty</div>
          ) : (
            <div className="grid grid-cols-[repeat(auto-fill,minmax(80px,1fr))] gap-4">
              {userFiles.map((file) => (
                <div 
                  key={file.id}
                  className="group relative flex flex-col items-center gap-1 cursor-pointer p-2 hover:bg-blue-50 border border-transparent hover:border-blue-100 rounded"
                  onDoubleClick={() => {
                    if (file.type === 'folder') {
                      openWindow('explorer', file.name);
                    } else {
                      openWindow('notepad', file.name, file.id);
                    }
                  }}
                >
                  <img 
                    src={file.type === 'folder' ? "https://img.icons8.com/color/48/opened-folder.png" : "https://img.icons8.com/color/48/txt.png"} 
                    alt="File" 
                    className="w-10 h-10" 
                  />
                  <span className="text-xs text-center line-clamp-2 w-full break-words group-hover:text-blue-600">
                    {file.name}
                  </span>
                  
                  {/* Hidden delete button that appears on hover */}
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      if(confirm('Are you sure you want to delete this file?')) {
                        deleteFile.mutate(file.id);
                      }
                    }}
                    className="absolute top-0 right-0 p-1 opacity-0 group-hover:opacity-100 text-red-500 bg-white rounded-full shadow-sm z-10"
                    title="Delete"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      
      {/* Status Bar */}
      <div className="h-6 bg-[#ece9d8] border-t border-[#d1cfc7] flex items-center px-2 text-xs gap-4 text-gray-600 select-none">
        <span>{userFiles.length} objects</span>
      </div>
    </div>
  );
}
