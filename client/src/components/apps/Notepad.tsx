import React, { useEffect, useState } from "react";
import { useCreateFile, useUpdateFile, useFiles } from "@/hooks/use-files";
import { type File } from "@shared/schema";

interface NotepadProps {
  fileId?: number;
}

export function Notepad({ fileId }: NotepadProps) {
  const { data: files } = useFiles();
  const createFile = useCreateFile();
  const updateFile = useUpdateFile();
  
  const [content, setContent] = useState("");
  const [status, setStatus] = useState("");

  const activeFile = files?.find(f => f.id === fileId);

  useEffect(() => {
    if (activeFile?.content) {
      setContent(activeFile.content);
    }
  }, [activeFile]);

  const handleSave = async () => {
    setStatus("Saving...");
    try {
      if (fileId) {
        await updateFile.mutateAsync({ id: fileId, content });
      } else {
        await createFile.mutateAsync({
          name: "Untitled.txt",
          content,
          type: "file",
          icon: "notepad"
        });
      }
      setStatus("Saved!");
      setTimeout(() => setStatus(""), 2000);
    } catch (e) {
      setStatus("Error saving");
    }
  };

  return (
    <div className="flex flex-col h-full font-mono text-sm">
      <textarea
        className="flex-1 w-full resize-none p-1 outline-none font-mono text-sm"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        autoFocus
      />
      <div className="h-6 bg-[#ece9d8] border-t border-[#d1cfc7] flex items-center px-2 text-xs gap-4 text-gray-600 select-none">
        <button onClick={handleSave} className="hover:text-black hover:underline">
          Save (Ctrl+S)
        </button>
        <span className="ml-auto">{status}</span>
        <span>Ln 1, Col 1</span>
      </div>
    </div>
  );
}
