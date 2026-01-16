import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authAPI } from '../../services/api';

const Signup = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        address: '',
        password: '',
        confirmPassword: '',
        role: 'user'
    });

    const [errors, setErrors] = useState({});
    const [apiError, setApiError] = useState('');
    const [apiSuccess, setApiSuccess] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    
    const navigate = useNavigate();

     
    const validateName = (name) => {
        return name.length >= 20 && name.length <= 60;
    };

    const validatePassword = (password) => {
         
        const re = /^(?=.*[A-Z])(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,16}$/;
        return re.test(password);
    };

    const validateEmail = (email) => {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    };

    const validateAddress = (address) => {
        return address.length <= 400;
    };

    const validateForm = () => {
        const newErrors = {};
        
         
        if (!formData.name.trim()) {
            newErrors.name = 'Name is required';
        } else if (!validateName(formData.name)) {
            newErrors.name = 'Name must be between 20 and 60 characters';
        }

         
        if (!formData.email) {
            newErrors.email = 'Email is required';
        } else if (!validateEmail(formData.email)) {
            newErrors.email = 'Please enter a valid email address';
        }

         
        if (!formData.address.trim()) {
            newErrors.address = 'Address is required';
        } else if (!validateAddress(formData.address)) {
            newErrors.address = 'Address must not exceed 400 characters';
        }

         
        if (!formData.password) {
            newErrors.password = 'Password is required';
        } else if (!validatePassword(formData.password)) {
            newErrors.password = 'Password must be 8-16 characters with at least one uppercase letter and one special character (!@#$%^&*)';
        }

        
        if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match';
        }

        return newErrors;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
        
        if (errors[name]) {
            setErrors({
                ...errors,
                [name]: ''
            });
        }
        
         
        if (apiError) setApiError('');
        if (apiSuccess) setApiSuccess('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const formErrors = validateForm();
        
        if (Object.keys(formErrors).length === 0) {
            setIsSubmitting(true);
            setApiError('');
            setApiSuccess('');
            
            try {
                
                const { confirmPassword, ...userData } = formData;
                
                const response = await authAPI.register(userData);
                
                if (response.data.success) {
                    setApiSuccess(' Account created successfully! Redirecting to login...');
                    
                   
                    setFormData({
                        name: '',
                        email: '',
                        address: '',
                        password: '',
                        confirmPassword: '',
                        role: 'user'
                    });
                    
                    
                    setTimeout(() => {
                        navigate('/login');
                    }, 2000);
                }
            } catch (error) {
                const errorMessage = error.response?.data?.message || 'Registration failed. Please try again.';
                setApiError(errorMessage);
            } finally {
                setIsSubmitting(false);
            }
        } else {
            setErrors(formErrors);
        }
    };

    const roleOptions = [
        { value: 'user', label: 'Regular User' },
        { value: 'owner', label: 'Store Owner' }
    ];

    return (
        <div className="min-h-screen bg-apple-gray-50 flex items-center justify-center px-4 py-12">
            <div className="form-container w-full max-w-md">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-black mb-2">Create Account</h1>
                    <p className="text-gray-600">Join TrackRate To Rate Billion Stores</p>
                </div>

               
                {apiError && (
                    <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                        <p className="text-red-700 text-sm">{apiError}</p>
                    </div>
                )}
                
                {apiSuccess && (
                    <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                        <p className="text-green-700 text-sm">{apiSuccess}</p>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Full Name (20-60 characters) *
                        </label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            className={`input-field ${errors.name ? 'border-red-500 focus:ring-red-500' : ''}`}
                            placeholder="Enter your full name (20-60 characters)"
                            disabled={isSubmitting || apiSuccess}
                            minLength="20"
                            maxLength="60"
                        />
                        <p className="mt-1 text-xs text-gray-500">
                            {formData.name.length}/60 characters
                        </p>
                        {errors.name && (
                            <p className="mt-2 text-sm text-red-600">{errors.name}</p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Email Address *
                        </label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className={`input-field ${errors.email ? 'border-red-500 focus:ring-red-500' : ''}`}
                            placeholder="you@example.com"
                            disabled={isSubmitting || apiSuccess}
                        />
                        {errors.email && (
                            <p className="mt-2 text-sm text-red-600">{errors.email}</p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Address (Max 400 characters) *
                        </label>
                        <textarea
                            name="address"
                            value={formData.address}
                            onChange={handleChange}
                            rows="3"
                            className={`input-field ${errors.address ? 'border-red-500 focus:ring-red-500' : ''} min-h-[80px]`}
                            placeholder="Enter your complete address"
                            disabled={isSubmitting || apiSuccess}
                            maxLength="400"
                        />
                        <p className="mt-1 text-xs text-gray-500">
                            {formData.address.length}/400 characters
                        </p>
                        {errors.address && (
                            <p className="mt-2 text-sm text-red-600">{errors.address}</p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-3">
                            Select Your Role *
                        </label>
                        <div className="flex gap-4">
                            {roleOptions.map((role) => (
                                <div key={role.value} className="flex items-center">
                                    <input
                                        type="radio"
                                        id={role.value}
                                        name="role"
                                        value={role.value}
                                        checked={formData.role === role.value}
                                        onChange={handleChange}
                                        className="h-4 w-4 text-black focus:ring-black border-gray-300"
                                        disabled={isSubmitting || apiSuccess}
                                    />
                                    <label
                                        htmlFor={role.value}
                                        className="ml-2 block text-sm text-gray-700"
                                    >
                                        {role.label}
                                    </label>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Password (8-16 characters, uppercase & special char) *
                        </label>
                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            className={`input-field ${errors.password ? 'border-red-500 focus:ring-red-500' : ''}`}
                            placeholder="Enter password (e.g., Password@123)"
                            disabled={isSubmitting || apiSuccess}
                            minLength="8"
                            maxLength="16"
                        />
                        {errors.password && (
                            <p className="mt-2 text-sm text-red-600">{errors.password}</p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Confirm Password *
                        </label>
                        <input
                            type="password"
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            className={`input-field ${errors.confirmPassword ? 'border-red-500 focus:ring-red-500' : ''}`}
                            placeholder="Re-enter your password"
                            disabled={isSubmitting || apiSuccess}
                        />
                        {errors.confirmPassword && (
                            <p className="mt-2 text-sm text-red-600">{errors.confirmPassword}</p>
                        )}
                    </div>

                    <button
                        type="submit"
                        disabled={isSubmitting || apiSuccess}
                        className="btn-primary w-full flex items-center justify-center py-3"
                    >
                        {isSubmitting ? (
                            <>
                                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Creating Account...
                            </>
                        ) : (
                            'Create Account'
                        )}
                    </button>

                    <div className="text-center pt-4 border-t border-gray-200">
                        <p className="text-gray-600 text-sm">
                            Already have an account?{' '}
                            <Link 
                                to="/login" 
                                className="font-medium text-black hover:underline hover:text-gray-800 transition-colors"
                            >
                                Sign in here
                            </Link>
                        </p>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Signup;