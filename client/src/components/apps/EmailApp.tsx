import React, { useState } from 'react';

const EmailApp: React.FC = () => {
  const [emails] = useState([
    { id: 1, from: 'Bill Gates', subject: 'Welcome to XP!', date: 'Jan 22', body: 'Glad you like the new OS.' },
    { id: 2, from: 'Replit Agent', subject: 'Updates Complete', date: 'Jan 22', body: 'The mock terminal and control panel are now functional.' },
  ]);
  const [selected, setSelected] = useState<any>(emails[0]);

  return (
    <div className="h-full flex flex-col font-sans text-sm">
      <div className="h-8 bg-[#f0f0f0] border-b border-gray-300 flex items-center px-2 gap-4">
        <button className="hover:text-blue-700">New Message</button>
        <button className="hover:text-blue-700">Reply</button>
        <button className="hover:text-blue-700">Forward</button>
      </div>
      <div className="flex flex-1 overflow-hidden">
        <div className="w-48 border-r border-gray-300 bg-[#f7f7f7] p-2">
          <div className="font-bold mb-2">Local Folders</div>
          <div className="pl-4 space-y-1">
            <div className="text-blue-700 font-bold bg-blue-100 px-1">Inbox (2)</div>
            <div>Outbox</div>
            <div>Sent Items</div>
            <div>Deleted Items</div>
          </div>
        </div>
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="h-1/2 overflow-y-auto border-b border-gray-300">
            <table className="w-full text-left border-collapse">
              <thead className="sticky top-0 bg-[#f0f0f0] border-b border-gray-300">
                <tr>
                  <th className="px-2 py-1 font-normal border-r border-gray-300">!</th>
                  <th className="px-2 py-1 font-normal border-r border-gray-300">From</th>
                  <th className="px-2 py-1 font-normal border-r border-gray-300">Subject</th>
                  <th className="px-2 py-1 font-normal">Received</th>
                </tr>
              </thead>
              <tbody>
                {emails.map(email => (
                  <tr 
                    key={email.id} 
                    className={`cursor-pointer hover:bg-blue-50 ${selected?.id === email.id ? 'bg-blue-600 text-white' : ''}`}
                    onClick={() => setSelected(email)}
                  >
                    <td className="px-2 py-0.5 border-r border-gray-300">📧</td>
                    <td className="px-2 py-0.5 border-r border-gray-300">{email.from}</td>
                    <td className="px-2 py-0.5 border-r border-gray-300">{email.subject}</td>
                    <td className="px-2 py-0.5">{email.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex-1 p-4 overflow-y-auto bg-white">
            {selected && (
              <div>
                <div className="mb-4">
                  <div className="font-bold text-lg">{selected.subject}</div>
                  <div className="text-gray-500">From: {selected.from}</div>
                </div>
                <div className="whitespace-pre-wrap">{selected.body}</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmailApp;
