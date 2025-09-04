import React from 'react'
import { FaArrowLeft, FaCheckCircle, FaEyeSlash } from 'react-icons/fa';
import { FaEye } from 'react-icons/fa6';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const url = 'http://localhost:4000'
const AwesomeToast = ({message,icon}) => (
    <div className='animate-slide-in fixed bottom-6 right-6 flex items-center bg-gradient-to-br from-amber-500 to-amber-600
    px-6 py-4 rounded-lg shadow-lg border-2 border-amber-300/20'>
        <span className='text-2xl mr-3 text-[#2d1b0e]'>{icon}</span>
        <span className='font-semibold text-[#2d1b0e]'>{message}</span>
    </div>
)
const SignUp = () => {
      const [showToast, setShowToast] = React.useState({visible:false,message:'',icon:null});
      const [showPassword, setShowPassword] = React.useState(false);
      const [formData, setFormData] = React.useState({username: '',email:"",password:""});
      const navigate = useNavigate();
    //   FOR Toast
    React.useEffect(()=>{
        if(showToast.visible && showToast.message === "Sign up Successful!"){
            const timer = setTimeout(()=>{
                setShowToast({visible:false,message:'',icon:null});
                navigate('/login');
            },2000)
            return () => clearTimeout(timer);
        }
    },[showToast,navigate])
    const toggleShowPassword = () => setShowPassword(prev => !prev); 
    const handleChange = e => setFormData({...formData,[e.target.name]: e.target.value})
    const handleSubmit = async e =>{
        e.preventDefault();
        console.log('Sign up fired',formData);
        try {
            const res = await axios.post(`${url}/api/user/register`,formData)
            console.log('Register resoponse',res.data);
            if(res.data.success && res.data.token){ 
                localStorage.setItem('authToken',res.data.token)
                setShowToast({
                    visible:true,
                    message:'Sign up Successful!',
                    icon:<FaCheckCircle/>
                })
                return;
            }
            throw new Error(res.data.message || 'Registration failed');
            
        } catch (err) {
            console.error('Registration error:',err);
            const msg = err.response?.data?.message || err.message || 'Registration failed';
            setShowToast({visible:false,message:msg,icon:<FaCheckCircle/>})
            
        }
        
    }
  return (
    <div className='min-h-screen flex items-center justify-center bg-[#1a120b] p-4'>
        {showToast.visible && <AwesomeToast message='Sign Up Successfully' icon={<FaCheckCircle/>}/>}
        <div className=' w-full max-w-md bg-gradient-to-br from-[#2d1b0e] to-[#4a372a] p-8 rounded-xl shadow-lg border-4
        border-amber-700/30 transform transition-all duration-300 hover:shadow-2xl'>
            <h1 className='text-3xl font-bold text-center bg-gradient-to-r from-amber-400 to-amber-600 
            bg-clip-text text-transparent mb-6 hover:scale-105 transition-transform'>
                Create Account 
            </h1>
            <form onSubmit={handleSubmit} className='space-y-4'>
                <input type="text" name="username" placeholder='Username' value={formData.username} onChange={handleChange} className='w-full
                px-4 py-3 rounded-lg bg-[#2d1b0e] text-amber-100 placeholder-amber-400 focus:outline-none
                focus:ring-2 focus:ring-amber-600 transition-all duration-200 hover:scale-[1.02] ' required />
                <input type="email" name="email" placeholder='Email' value={formData.email} onChange={handleChange} className='w-full
                px-4 py-3 rounded-lg bg-[#2d1b0e] text-amber-100 placeholder-amber-400 focus:outline-none
                focus:ring-2 focus:ring-amber-600 transition-all duration-200 hover:scale-[1.02] ' required />

                <div className='relative'>
                <input type={showPassword?"text":"password"} name="password" placeholder='Password' value={formData.password} onChange={handleChange} className='w-full
                px-4 py-3 rounded-lg bg-[#2d1b0e] text-amber-100 placeholder-amber-400 focus:outline-none
                focus:ring-2 focus:ring-amber-600 transition-all duration-200 hover:scale-[1.02] ' required />
                <button className='absolute inset-y-0 right-4 flex items-center text-amber-400 hover:text-amber-600 transition-all transform hover:scale-125' type='button' onClick={toggleShowPassword}>
                    {showPassword ? <FaEyeSlash/> : <FaEye/>}
                </button>
                </div>
                <button type='submit' className=' w-full py-3 bg-gradient-to-r from-amber-400 to-amber-600 text-[#2d1b0e] font-bold rounded-lg
                hover:scale-105 transition-transform duration-300 hover:shadow-lg'>
                    Sign Up
                </button>
            </form>
            <div className='mt-6 text-center'>
                <Link to="/login" className='group inline-flex items-center text-amber-400 hover:text-amber-600 transition-all duration-300'>
                <FaArrowLeft className='mr-2 transform -translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300'/>
                <span className='transform group-hover:translate-x-2 transition-all duration-300'>
                    Back To Login
                </span>
                </Link>
            </div>
        </div>
      
    </div>
  )
}

export default SignUp
