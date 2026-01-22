import React, { useState, useEffect, useRef } from 'react';

const Terminal: React.FC = () => {
  const [history, setHistory] = useState<string[]>(['Microsoft Windows XP [Version 5.1.2600]', '(C) Copyright 1985-2001 Microsoft Corp.', '']);
  const [input, setInput] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) {
      setHistory(prev => [...prev, `C:\\Documents and Settings\\Administrator>`]);
      setInput('');
      return;
    }

    const cmd = input.trim().toLowerCase();
    const newHistory = [...history, `C:\\Documents and Settings\\Administrator>${input}`];

    switch (cmd) {
      case 'help':
        newHistory.push('HELP - Provides help information for Windows XP commands.');
        newHistory.push('DIR - Displays a list of files and subdirectories in a directory.');
        newHistory.push('CLS - Clears the screen.');
        newHistory.push('VER - Displays the Windows version.');
        newHistory.push('ECHO - Displays messages.');
        break;
      case 'cls':
        setHistory(['']);
        setInput('');
        return;
      case 'ver':
        newHistory.push('Microsoft Windows XP [Version 5.1.2600]');
        break;
      case 'dir':
        newHistory.push(' Volume in drive C has no label.');
        newHistory.push(' Volume Serial Number is 1234-5678');
        newHistory.push('');
        newHistory.push(' Directory of C:\\Documents and Settings\\Administrator');
        newHistory.push('');
        newHistory.push('01/22/2026  08:00 PM    <DIR>          .');
        newHistory.push('01/22/2026  08:00 PM    <DIR>          ..');
        newHistory.push('01/22/2026  08:00 PM                25 welcome.txt');
        newHistory.push('               1 File(s)             25 bytes');
        newHistory.push('               2 Dir(s)  10,000,000,000 bytes free');
        break;
      default:
        if (cmd.startsWith('echo ')) {
          newHistory.push(input.substring(5));
        } else {
          newHistory.push(`'${cmd}' is not recognized as an internal or external command,`);
          newHistory.push('operable program or batch file.');
        }
    }

    newHistory.push('');
    setHistory(newHistory);
    setInput('');
  };

  return (
    <div className="h-full bg-black text-[#c0c0c0] font-mono p-2 overflow-y-auto text-sm leading-tight cursor-text" onClick={() => document.getElementById('cmd-input')?.focus()}>
      {history.map((line, i) => (
        <div key={i} className="min-h-[1.2em] whitespace-pre-wrap">{line}</div>
      ))}
      <form onSubmit={handleCommand} className="flex">
        <span className="shrink-0">C:\Documents and Settings\Administrator&gt;</span>
        <input
          id="cmd-input"
          type="text"
          autoFocus
          className="bg-transparent border-none outline-none text-[#c0c0c0] font-mono flex-1 ml-1"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
      </form>
      <div ref={bottomRef} />
    </div>
  );
};

export default Terminal;
