import React, { useState } from 'react'
import Content from './Content';

const Login = () => {

    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    const myPassword = "Imsorrybabi";

    const handleLogin = (e) => {
        e.preventDefault();

        if (password === myPassword) {
            setIsLoggedIn(true);
            setError("");
        }else {
            setError("Incorrect Password");
        }
    };

    if (isLoggedIn) {
        return <Content />
    }

  return (
    <div className='flex items-center justify-center h-screen'>
      
      <form onSubmit={handleLogin} className='bg-[#B7DDAF] rounded-sm p-10'>

        <h1 className='text-white text-2xl font-bold text-center p-5'>Put the magic word</h1>

        <input type="password" className='w-full p-3 rounded-lg text-[#A8AAA5] outline-none mb-3 border border-amber-50
             placeholder:text-center placeholder:text-[#A8AAA5]' placeholder='PASSWORD'   value={password} onChange={(e) => setPassword(e.target.value)} />

        {error && (
            <p className='text-red-400 text-sm mb-3 text-center'> {error}</p>
        )}

        <button type='submit' className=' bg-[#77DD77] text-white p-3  rounded-lg mt-2 hover:cursor-pointer border block mx-auto  '>
        Let's Go
        </button>

      </form>
    </div>
  )
}

export default Login
