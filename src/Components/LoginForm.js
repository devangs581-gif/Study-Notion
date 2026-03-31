// src/Components/LoginForm.jsx
import React, { useState } from 'react'
import { AiOutlineEye, AiOutlineEyeInvisible } from 'react-icons/ai'
import { useNavigate } from 'react-router-dom'
// import { toast } from 'react-toastify'
import { Link } from "react-router-dom";

export default function LoginForm({ setLogin }) {
  const [formData, setFormData] = useState({ email: '', password: '' })
  const [showPass, setShowPass] = useState(false)
  const navigate = useNavigate()

  function changeHandler(e) {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  function passHandler() {
    setShowPass(s => !s)
  }

  function submitHandler(e) {
    e.preventDefault()
    setLogin(true)
    // toast.success('Login Successfully')
    setTimeout(() => navigate('/DashBoard'), 250)
  }

  return (
    <form onSubmit={submitHandler} className="space-y-5 max-w-md">
      <label className="block text-slate-300">
        Email Address <sup className="text-rose-500">*</sup>
        <input
          name="email"
          type="email"
          required
          value={formData.email}
          onChange={changeHandler}
          placeholder="Enter email address"
          autoComplete="email"
          className="mt-2 w-full bg-slate-800 placeholder-slate-400 text-slate-100 px-4 py-3 rounded-lg border border-slate-700 focus:outline-none focus:ring-2 focus:ring-sky-400"
        />
      </label>

      <label className="block text-slate-300">
        <div className="flex justify-between items-center">
          <span>Password <sup className="text-rose-500">*</sup></span>
        </div>

        <div className="mt-2 relative">
          <input
            name="password"
            type={showPass ? 'text' : 'password'}
            required
            value={formData.password}
            onChange={changeHandler}
            placeholder="Enter Password"
            autoComplete="current-password"
            className="w-full bg-slate-800 placeholder-slate-400 text-slate-100 px-4 py-3 rounded-lg border border-slate-700 focus:outline-none focus:ring-2 focus:ring-sky-400"
          />

          <button
            type="button"
            onClick={passHandler}
            aria-label={showPass ? 'Hide password' : 'Show password'}
            aria-pressed={showPass}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
          >
            {showPass ? <AiOutlineEye size={20} /> : <AiOutlineEyeInvisible size={20} />}
          </button>
        </div>

        <div className="text-right mt-1">
          <Link 
  to="/forgot-password" 
  className="text-sky-400 text-sm hover:underline"
>
  Forgot Password
</Link>
        </div>
      </label>

      <button
        type="submit"
        className="w-full mt-1 bg-yellow-400 hover:bg-yellow-500 transition font-semibold text-black py-3 rounded-full"
      >
        Sign In
      </button>
    </form>
  )
}
