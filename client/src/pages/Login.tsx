import React, { useState, type ChangeEvent, type SubmitEvent } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { getErrorMessage, loginUser } from '@/lib/api';
import { useAuth } from '@/contexts/AuthContext';
import { usePageTitle } from '@/hooks/usePageTitle';
import AuthCard from '@/components/AuthCard';

const Login = () => {
    const navigate = useNavigate();
    usePageTitle('Login');
    const { logIn } = useAuth();
    // Passed along by the signup page
    const signupMessage: string | undefined = useLocation().state?.message;
    // Added when a login runs out, see lib/api
    const isExpired = useSearchParams()[0].has('expired');
    const defaultIntro = isExpired
        ? 'Your login has expired. Please log in again.'
        : 'Welcome back. How are you feeling today?';

    // State
    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });
    const [errorMessage, setErrorMessage] = useState('');
    const [isSubmitting, setSubmitting] = useState(false);

    // Methods
    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };
    const handleSubmit = async (e: SubmitEvent) => {
        e.preventDefault();
        setErrorMessage('');
        setSubmitting(true);

        try {
            const response = await loginUser(formData);
            logIn(response.data.user);

            navigate('/dashboard');
        } catch (error) {
            setErrorMessage(getErrorMessage(error) || 'Login failed. Please try again.');
            setSubmitting(false);
        }
    };

    return (
        <AuthCard
            title='Login'
            color='bg-electric-blue'
            intro={signupMessage || defaultIntro}
            errorMessage={errorMessage}
        >
            <form onSubmit={handleSubmit} className='flex-col-1'>
                <div>
                    <label htmlFor="email" className="block label-text-3">Email</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        autoComplete="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="mt-1 p-2 w-full border-regular bg-white"
                        required
                    />
                </div>
                <div>
                    <label htmlFor="password" className="block label-text-3">Password</label>
                    <input
                        type="password"
                        id="password"
                        name="password"
                        autoComplete="current-password"
                        value={formData.password}
                        onChange={handleChange}
                        className="mt-1 p-2 w-full border-regular bg-white"
                        required
                    />
                </div>
                <button type="submit" disabled={isSubmitting} className="btn green w-full mt-[0.5rem]">
                    {isSubmitting ? 'Logging in...' : 'Login'}
                </button>
            </form>
            <p className='text-center'>
                Don't have an account? <Link to='/signup' className='font-bold'>Sign up</Link>
            </p>
        </AuthCard>
    )
}

export default Login;
