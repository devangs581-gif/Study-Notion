import React from 'react';
import SignUpForm from './SignUpForm';
import LoginForm from './LoginForm';
import frameimg from '../Asset/frame.png';

export default function Template(props) {
  const { title, desc1, desc2, formtype, image, setLogin } = props;

  return (
    <div className="min-h-screen bg-[#071225] flex items-center justify-center p-6">
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

        {/* LEFT: content + form */}
        <div className="px-4 md:px-0">
          <h1 className="text-2xl md:text-3xl font-extrabold text-white mb-3">{title}</h1>
          <p className="text-slate-300 mb-6 max-w-lg">
            {desc1} <span className="text-sky-400 italic">{desc2}</span>
          </p>

          {/* Form (Login / SignUp) */}
          <div>
            {formtype === 'SignUp' ? (
              <SignUpForm setLogin={setLogin} />
            ) : (
              <LoginForm setLogin={setLogin} />
            )}
          </div>

          {/* Divider + Google button */}
          <div className="flex items-center my-6 max-w-md">
            <div className="flex-1 h-px bg-slate-700" />
            <div className="mx-3 text-slate-400 text-sm">OR</div>
            <div className="flex-1 h-px bg-slate-700" />
          </div>

          <button className="w-full border border-slate-700 px-4 py-3 rounded-lg flex items-center justify-center gap-3 bg-transparent text-slate-300 max-w-md">
            <svg className="w-5 h-5" viewBox="0 0 533.5 544.3" xmlns="http://www.w3.org/2000/svg" aria-hidden>
              <path d="M533.5 278.4c0-17.8-1.6-35-4.6-51.6H272v97.8h146.9c-6.3 34.1-25 62.9-53.4 82.2v68.5h86.4c50.5-46.6 80.6-115 80.6-196.9z" fill="#4285F4"/>
              <path d="M272 544.3c72.6 0 133.6-23.9 178.2-64.8l-86.4-68.5c-24.1 16.2-55 25.8-91.8 25.8-70.6 0-130.4-47.6-151.8-111.6H30.1v69.7C74 484.4 167 544.3 272 544.3z" fill="#34A853"/>
              <path d="M120.2 330.2c-10.6-31.8-10.6-66.2 0-98l-89.9-69.7C8.2 188.9 0 229.4 0 272c0 42.6 8.2 83.1 30.3 109.5l89.9-69.3z" fill="#FBBC05"/>
              <path d="M272 107.1c39.4 0 75 13.6 102.9 40.3l77-77C404.9 24.6 344.6 0 272 0 167 0 74 59.9 30.1 147.8l89.9 69.7C141.6 154.7 201.4 107.1 272 107.1z" fill="#EA4335"/>
            </svg>
            <span>Sign Up With Google</span>
          </button>
        </div>

        {/* RIGHT: framed image */}
        <div className="flex items-center justify-center">
          <div className="relative w-[420px] h-[420px] md:w-[520px] md:h-[520px]">
            <img src={image} alt="illustration" className="w-[full] h-full object-cover rounded-md relative z-10 shadow-lg" />
            <img src={frameimg} alt="frame" className="absolute -inset-3 w-full h-full object-cover -z-10 " />
          </div>
        </div>

      </div>
    </div>
  );
}