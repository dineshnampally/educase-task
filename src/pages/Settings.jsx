import React, { useState, useEffect } from 'react';
import { Camera } from 'lucide-react';

export default function Settings() {
  const [user, setUser] = useState({ name: 'User Name', email: 'email@example.com' });

  useEffect(() => {
    const storedUser = localStorage.getItem('popx_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  return (
    <div className="flex flex-col h-full min-h-screen bg-[#F7F8F9]">
      <div className="bg-white py-4 px-5 shadow-sm mb-4 border-b border-[#CBCBCB]">
        <h1 className="text-[17px] font-semibold text-[#1D2226]">
          Account Settings
        </h1>
      </div>

      <div className="px-5">
        <div className="flex gap-4 items-center mb-6 pt-2">
          <div className="relative">
            <div className="w-[72px] h-[72px] rounded-full overflow-hidden bg-gray-200 border border-gray-100">
              <img 
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=256&q=80" 
                alt="Profile" 
                className="w-full h-full object-cover"
              />
            </div>
            <button className="absolute bottom-0 right-0 w-6 h-6 bg-[#6C25FF] rounded-full flex items-center justify-center text-white border border-white">
              <Camera size={12} strokeWidth={2.5} />
            </button>
          </div>

          <div className="flex flex-col justify-center">
            <h2 className="text-[16px] font-bold text-[#1D2226] leading-tight mb-1">{user.name || 'User Name'}</h2>
            <p className="text-[14px] text-[#6b6b6b] leading-tight">{user.email || 'email@example.com'}</p>
          </div>
        </div>

        <p className="text-[15px] text-[#2d2f31] leading-[1.4] mb-6">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
        </p>
      </div>

      <div className="w-full border-t border-dashed border-[#CBCBCB] mb-20"></div>
      <div className="flex-grow"></div>
      <div className="w-full border-t border-dashed border-[#CBCBCB] mt-auto"></div>
    </div>
  );
}
