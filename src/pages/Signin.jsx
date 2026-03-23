import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Signin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const isFormValid = email.length > 0 && password.length > 0;

  const handleLogin = (e) => {
    e.preventDefault();
    if (isFormValid) {
      const existingUser = JSON.parse(localStorage.getItem('popx_user') || '{}');
      localStorage.setItem('popx_user', JSON.stringify({
        name: existingUser.name || 'User',
        email: email
      }));
      navigate('/settings');
    }
  };

  return (
    <div className="flex flex-col h-full min-h-screen bg-[#F7F8F9]">
      <div className="px-5 pt-10 pb-8 flex-grow">
        <h1 className="text-[28px] font-bold text-[#1D2226] mb-3 leading-tight tracking-tight pr-8">
          Signin to your PopX account
        </h1>
        <p className="text-[16px] text-[#6b6b6b] leading-snug w-[75%] mb-10">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
        </p>

        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <div className="relative mt-2">
            <fieldset className="border border-[#CBCBCB] rounded-md px-3 pb-3 pt-3 focus-within:border-[#6c25ff] transition-colors">
              <legend className="text-[13px] font-semibold text-[#6c25ff] px-1 ml-1">Email Address</legend>
              <input
                type="email"
                placeholder="Enter email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent outline-none text-[15px] placeholder-[#CBCBCB] font-medium"
              />
            </fieldset>
          </div>

          <div className="relative">
            <fieldset className="border border-[#CBCBCB] rounded-md px-3 pb-3 pt-3 focus-within:border-[#6c25ff] transition-colors">
              <legend className="text-[13px] font-semibold text-[#6c25ff] px-1 ml-1">Password</legend>
              <input
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-transparent outline-none text-[15px] placeholder-[#CBCBCB] font-medium"
              />
            </fieldset>
          </div>
        </form>
      </div>

      <div className="px-5 pb-8 pt-4">
        <button
          onClick={handleLogin}
          disabled={!isFormValid}
          className={`w-full py-3.5 rounded-md font-semibold text-[15px] transition-colors ${
            isFormValid 
              ? 'bg-[#6C25FF] text-white hover:opacity-90' 
              : 'bg-[#CBCBCB] text-white cursor-not-allowed'
          }`}
        >
          Login
        </button>
      </div>
    </div>
  );
}
