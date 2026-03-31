// SignUpForm.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AiOutlineEye, AiOutlineEyeInvisible } from 'react-icons/ai';
import { toast } from 'react-toastify';

export default function SignUpForm({ setLogin }) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const navigate = useNavigate();

  function changeHandler(e) {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  }

  function submitHandler(e) {
    e.preventDefault();
    if(formData.confirmPassword!==formData.password){
      toast.error("Password is Not Match");
      return;
    }
    setLogin(true);
    // toast.success('Account created');
    setTimeout(() => navigate('/DashBoard'), 200);
  }

  return (
    <form onSubmit={submitHandler} className="space-y-4 max-w-md">
      <div className="flex gap-4">
        <label className="flex-1 block text-sm text-slate-300">
          First Name <sup className="text-rose-500">*</sup>
          <input
            name="firstName"
            value={formData.firstName}
            onChange={changeHandler}
            required
            placeholder="Enter first name"
            className="mt-2 w-full bg-slate-800 placeholder-slate-400 text-slate-100 px-4 py-3 rounded-lg border border-slate-700"
          />
        </label>
        <label className="flex-1 block text-sm text-slate-300">
          Last Name <sup className="text-rose-500">*</sup>
          <input
            name="lastName"
            value={formData.lastName}
            onChange={changeHandler}
            required
            placeholder="Enter last name"
            className="mt-2 w-full bg-slate-800 placeholder-slate-400 text-slate-100 px-4 py-3 rounded-lg border border-slate-700"
          />
        </label>
      </div>

      <label className="block text-sm text-slate-300">
        Email Address <sup className="text-rose-500">*</sup>
        <input
          name="email"
          value={formData.email}
          onChange={changeHandler}
          required
          type="email"
          placeholder="Enter email address"
          className="mt-2 w-full bg-slate-800 placeholder-slate-400 text-slate-100 px-4 py-3 rounded-lg border border-slate-700"
        />
      </label>

      <div className="flex gap-4">
        <label className="flex-1 block text-sm text-slate-300 relative">
          Create Password <sup className="text-rose-500">*</sup>
          <input
            name="password"
            type={showPassword ? 'text' : 'password'}
            value={formData.password}
            onChange={changeHandler}
            required
            placeholder="Enter password"
             className="mt-2 w-full bg-slate-800 placeholder-slate-400 text-slate-100 px-4 py-3 rounded-lg border border-slate-700 focus:outline-none focus:ring-2 focus:ring-sky-400"
          />
          <span
            onClick={() => setShowPassword(prev => !prev)}
            className="absolute right-3 top-[53px] -translate-y-1/2 text-slate-400"
          >
            {showPassword ? <AiOutlineEyeInvisible size={20}/> : <AiOutlineEye size={20}/>}
          </span>
        </label>

        <label className="flex-1 block text-sm text-slate-300 relative">
          Confirm Password <sup className="text-rose-500">*</sup>
          <input
            name="confirmPassword"
            type={showConfirmPassword ? 'text' : 'password'}
            value={formData.confirmPassword}
            onChange={changeHandler}
            required
            placeholder="Confirm password"
            className="mt-2 w-full bg-slate-800 placeholder-slate-400 text-slate-100 px-4 py-3 rounded-lg border border-slate-700 pr-10"
          />
          <span
            onClick={() => setShowConfirmPassword(prev => !prev)}
            className="absolute right-3 top-[45px] cursor-pointer text-slate-400"
          >
            {showConfirmPassword ? <AiOutlineEyeInvisible size={20}/> : <AiOutlineEye size={20}/>}
          </span>
        </label>
      </div>

      <button
        type="submit"
        className="w-full mt-3 bg-yellow-400 hover:bg-yellow-500 transition font-semibold text-black py-3 rounded-full"
      >
        Create Account
      </button>
    </form>
  );
}
