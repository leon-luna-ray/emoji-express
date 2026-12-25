import React, { useState, type ChangeEvent, type SubmitEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getErrorMessage, loginUser } from '@/lib/api';
import { useAuth } from '@/contexts/AuthContext';

const Login = () => {
    const navigate = useNavigate();
    const { logIn } = useAuth();

    // State
    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });

    // Methods
    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };
    const handleSubmit = async (e: SubmitEvent) => {
        e.preventDefault();

        try {
            const response = await loginUser(formData);
            logIn(response.data.user);

            navigate('/dashboard');
        } catch (error) {
            alert(getErrorMessage(error) || 'Login failed');
        }
    };


    return (
        <div className='w-full max-w-[1024px] mx-auto flex justify-center items-center bg-electric-blue border-thick'>
            <div className="w-full md:w-[40%] text-black flex-col-1 widget-padding">
                <div className="text-center flex-col-05">
                    <p className='font-primary'>EmojiEpxress</p>
                    <h1 className='text-center'>Login</h1>
                </div>
                <form onSubmit={handleSubmit} className='flex-col-1 items-center'>
                    <div className='w-full'>
                        <label htmlFor="email" className="block label-text-3">Email</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className="mt-1 p-2 w-full border-regular bg-white"
                            required
                        />
                    </div>
                    <div className='w-full'>
                        <label htmlFor="password" className="block label-text-3">Password</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            className="mt-1 p-2 w-full border-regular bg-white"
                            required
                        />
                    </div>
                    <div className="py-[2rem]">

                    <button type="submit" className="btn green mt-[24rem] w-full md:w-[6rem]">
                        Login
                    </button>
                    </div>
                </form>
                <div className='text-[0.875rem] font-[300] text-center pt-[1rem] flex-col-03'>
                    <span>Don't have an account?</span>
                    <Link to='/signup' className='text-red-600 underline underline-offset-2'>Click here to sign up</Link>
                </div>
            </div>
        </div>
    )
}

export default Login;