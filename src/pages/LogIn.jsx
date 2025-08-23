import React, { useState } from 'react';
import API from '../utils/config'
import { toast } from 'react-toastify'
import { Link } from 'react-router-dom'

const LogIn = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  async function handleLogin(event) {
    event.preventDefault();
	console.log(email);
	
    try {
      const response = await API.post('Account/login', {
        userName:email,
        password:password,
      });
		localStorage.setItem('userName', email);
		if (response.status === 200) {
							 toast.success('WELLCOME BRO')

			localStorage.setItem('accessToken', response.data.data);
			
			window.location.href = '/';
		}
      // Handle successful login (e.g., store token, redirect)
    } catch (error) {
       toast.error(error)
      // Handle login error
    }
  }
  return (
    <div className="min-h-screen  flex items-center justify-center px-4">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <h2 className="mt-6 text-3xl font-bold dark:text-white text-gray-900">Log in to Exclusive</h2>
          <p className="mt-2 text-sm text-gray-600">Enter your details below</p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleLogin}>
          {/* Email Input */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
              Email or phone number
            </label>
            <input
              id="email"
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-red-500 focus:border-red-500 sm:text-sm"
              placeholder="rimel111@gmail.com"
            />
          </div>

          {/* Password Input */}
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-red-500 focus:border-red-500 sm:text-sm"
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-gray-700"
              >
                {showPassword ? (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.828 10.828a4 4 0 105.656 5.656M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7S3.732 16.057 2.458 12z" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Forgot Password */}
          <div className="text-center">
            <a href="#" className="text-red-500 text-sm hover:underline">
              Forget Password?
            </a>
          </div>

          {/* Login Button */}
          <div>
            <button
              type="submit"
              className="w-full bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-md transition duration-200"
            >
              Log in
            </button>
          </div>
        </form>
        <div className="">
          <span>Bro you don't have an account </span>
          <span> please <Link to='/signup' className='text-[#db4444]'>Sign Up</Link></span>
        </div>
      </div>
    </div>
  );
};

export default LogIn;