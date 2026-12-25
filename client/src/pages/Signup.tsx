import React, { useRef, useState, type ChangeEvent, type SubmitEvent } from 'react';
import { useNavigate, Link } from "react-router-dom";
import { createNewUser, getErrorMessage } from '@/lib/api'
import { usePageTitle } from '@/hooks/usePageTitle';
import AuthCard from '@/components/AuthCard';

const Signup = () => {
    const navigate = useNavigate();
    usePageTitle('Signup');
    const passwordInput = useRef<HTMLInputElement>(null);

    // State
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        confirmPassword: '',
    });
    const [errorMessage, setErrorMessage] = useState('');
    const [isMismatch, setMismatch] = useState(false);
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
        setMismatch(false);

        if (formData.password !== formData.confirmPassword) {
            setErrorMessage('Passwords do not match');
            setMismatch(true);
            passwordInput.current?.focus();
            setFormData({
                ...formData,
                password: '',
                confirmPassword: '',
            });
            return;
        }

        setSubmitting(true);
        try {
            await createNewUser(formData);
            navigate('/login', { state: { message: 'Your account is ready. Log in to get started.' } });
        } catch (error) {
            setErrorMessage(getErrorMessage(error) || 'Signup failed. Could not reach the server, please try again.');
            setSubmitting(false);
        }
    };

    const mismatchProps = isMismatch ? { 'aria-invalid': true, 'aria-describedby': 'form-error' } : {};

    return (
        <AuthCard
            title='Signup'
            color='bg-chartreuse'
            intro='Create an account to keep track of your moods.'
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
                    <label htmlFor="password" className="block label-text-3">Password (8+ characters)</label>
                    <input
                        type="password"
                        id="password"
                        name="password"
                        ref={passwordInput}
                        {...mismatchProps}
                        autoComplete="new-password"
                        minLength={8}
                        value={formData.password}
                        onChange={handleChange}
                        className="mt-1 p-2 w-full border-regular bg-white"
                        required
                    />
                </div>
                <div>
                    <label htmlFor="confirmPassword" className="block label-text-3">Confirm password</label>
                    <input
                        type="password"
                        id="confirmPassword"
                        name="confirmPassword"
                        {...mismatchProps}
                        autoComplete="new-password"
                        minLength={8}
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        className="mt-1 p-2 w-full border-regular bg-white"
                        required
                    />
                </div>
                <button type="submit" disabled={isSubmitting} className="btn green w-full mt-[0.5rem]">
                    {isSubmitting ? 'Signing up...' : 'Signup'}
                </button>
            </form>
            <p className='text-center'>
                Already have an account? <Link to='/login' className='font-bold'>Log in</Link>
            </p>
        </AuthCard>
    );
};

export default Signup;
