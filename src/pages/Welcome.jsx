import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full min-h-screen px-4 pb-8 bg-[#F7F8F9]">
      <div className="flex-grow"></div>
      
      <div className="mb-8">
        <h1 className="text-[28px] font-bold text-[#1D2226] mb-3 leading-tight tracking-tight">
          Welcome to PopX
        </h1>
        <p className="text-[16px] text-[#6b6b6b] leading-snug w-[85%] pr-4">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
        </p>
      </div>

      <div className="flex flex-col gap-3">
        <button 
          onClick={() => navigate('/signup')}
          className="w-full py-3.5 bg-[#6C25FF] text-white rounded-md font-semibold text-[15px] transition-opacity hover:opacity-90"
        >
          Create Account
        </button>
        <button 
          onClick={() => navigate('/signin')}
          className="w-full py-3.5 bg-[#cebafe] text-[#2d2f31] rounded-md font-semibold text-[15px] transition-opacity hover:opacity-90"
        >
          Already Registered? Login
        </button>
      </div>
    </div>
  );
}
