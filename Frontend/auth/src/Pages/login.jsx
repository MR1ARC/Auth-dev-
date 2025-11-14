import React from 'react'
import { useState } from 'react';






function Login() {

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const username = formData.get('username');
        const password = formData.get('password');
         setUsername('');
        setPassword('');
        const response = await fetch('http://localhost:3000/', {
            body: JSON.stringify({ username, password }),
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
           
            
        });

        console.log(username,password);

        // console.log("Username:", username);
        // console.log("Password:", password);
       
       


    }



  return (
    <div className='h-screen bg-[#212121] text-white flex flex-col justify-center items-center '>
        <div className='p-12 shadow-2xl w-max shadow-amber-500/50 rounded-lg bg-gray-800 '>
            <form 
                action="" 
                className='flex flex-col gap-4 w-max mx-auto ' 
                onSubmit = {handleSubmit}
                
            >
                <div>
                    <div>
                        <label htmlFor="">Username</label>
                    </div>
                    <div>
                        <input type="text" className='border rounded-md p-1 ' name='username' onChange={(e)=>(setUsername(e.target.value))} value={username}/>
                    </div>

                </div>

                <div>
                    <div> 
                        <label htmlFor="">Password</label>
                    </div>
                    <div>
                        <input type="password" className='border rounded-md p-1' name='password' onChange={(e)=>(setPassword(e.target.value))} value={password}/>
                    </div>
                </div>


                <div className='border w-max pt-2 pb-2 pl-4 pr-4 rounded-md hover:cursor-pointer hover:bg-blue-400 bg-blue-500 text-white '>
                    <button type="submit">Login</button>
                </div>

                <div>
                    <a href="" className='  '>Don't have an account? <span className='text-blue-400 cursor-pointer hover:text-blue-300'>Sign up?</span> </a>  
                </div>


            </form>
        </div>
        
      
    </div>
  )
}

export default Login
