import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const InputField = ({ label, name, value, onChange, type = 'text', placeholder, required = false }) => (
  <div className="relative">
    <fieldset className="border border-[#CBCBCB] rounded-md px-3 pb-2 pt-1 focus-within:border-[#6c25ff] transition-colors">
      <legend className="text-[12px] font-semibold text-[#6c25ff] px-1 ml-1">
        {label}{required && <span className="text-red-500">*</span>}
      </legend>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full bg-transparent outline-none text-[14px] font-medium placeholder-[#cbcbcb]"
      />
    </fieldset>
  </div>
);

export default function Signup() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    password: '',
    company: '',
    isAgency: 'yes'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSignup = (e) => {
    e.preventDefault();
    localStorage.setItem('popx_user', JSON.stringify({
      name: formData.fullName,
      email: formData.email
    }));
    navigate('/settings');
  };

  return (
    <div className="flex flex-col h-full min-h-screen bg-[#F7F8F9]">
      <div className="px-5 pt-6 flex-grow flex flex-col">
        <h1 className="text-[26px] font-bold text-[#1D2226] mb-5 leading-tight tracking-tight w-[70%]">
          Create your PopX account
        </h1>

        <form onSubmit={handleSignup} className="flex flex-col gap-3">
          <InputField label="Full Name" name="fullName" value={formData.fullName} onChange={handleChange} placeholder="e.g. Marry Doe" required />
          <InputField label="Phone number" name="phone" value={formData.phone} onChange={handleChange} type="tel" placeholder="e.g. 1234567890" required />
          <InputField label="Email address" name="email" value={formData.email} onChange={handleChange} type="email" placeholder="e.g. marry@example.com" required />
          <InputField label="Password" name="password" value={formData.password} onChange={handleChange} type="password" placeholder="Enter password" required />
          <InputField label="Company name" name="company" value={formData.company} onChange={handleChange} placeholder="e.g. PopX" />

          <div className="mt-1">
            <p className="text-[13px] text-[#1D2226] font-medium mb-2">
              Are you an Agency?<span className="text-red-500">*</span>
            </p>
            <div className="flex items-center gap-6">
              <label className="flex items-center gap-2 cursor-pointer">
                <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${formData.isAgency === 'yes' ? 'border-[#6c25ff]' : 'border-[#CBCBCB]'}`}>
                  {formData.isAgency === 'yes' && <div className="w-2 h-2 rounded-full bg-[#6c25ff]"></div>}
                </div>
                <input
                  type="radio"
                  name="isAgency"
                  value="yes"
                  checked={formData.isAgency === 'yes'}
                  onChange={handleChange}
                  className="hidden"
                />
                <span className="text-[14px] font-medium text-[#1A1A1A]">Yes</span>
              </label>
              
              <label className="flex items-center gap-2 cursor-pointer">
                <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${formData.isAgency === 'no' ? 'border-[#6c25ff]' : 'border-[#CBCBCB]'}`}>
                  {formData.isAgency === 'no' && <div className="w-2 h-2 rounded-full bg-[#6c25ff]"></div>}
                </div>
                <input
                  type="radio"
                  name="isAgency"
                  value="no"
                  checked={formData.isAgency === 'no'}
                  onChange={handleChange}
                  className="hidden"
                />
                <span className="text-[14px] font-medium text-[#1A1A1A]">No</span>
              </label>
            </div>
          </div>
        </form>
      </div>

      <div className="px-5 pb-6 pt-4 mt-auto">
        <button
          onClick={handleSignup}
          className="w-full py-3 bg-[#6C25FF] text-white rounded-md font-semibold text-[15px] transition-opacity hover:opacity-90"
        >
          Create Account
        </button>
      </div>
    </div>
  );
}
