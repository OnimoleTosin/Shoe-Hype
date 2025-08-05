
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { FiEye, FiEyeOff } from 'react-icons/fi';
import Auth from "../../assets/Auth.jpg"
import Facebook from "../../assets/facebook.jpg"
import Google from "../../assets/google.png"
import Logo from "../../assets/logo.png"


export default function AuthPage() {
    const router = useRouter();
    const [isLogin, setIsLogin] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [error, setError] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    useEffect(() => {
        const user = localStorage.getItem('currentUser');
        if (user) router.push('/');
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        const users = JSON.parse(localStorage.getItem('users')) || [];

        if (isLogin) {
            const user = users.find(u => u.email === email && u.password === password);
            if (user) {
                localStorage.setItem('currentUser', JSON.stringify(user));
                router.push('/');
            } else {
                setError('Invalid email or password');
            }
        } else {
            const exists = users.find(u => u.email === email);
            if (exists) {
                setError('User already exists');
                return;
            }

            const newUser = { firstName, lastName, email, password };
            users.push(newUser);
            localStorage.setItem('users', JSON.stringify(users));
            localStorage.setItem('currentUser', JSON.stringify(newUser));
            router.push('/OTP');
        }
    };

    return (
        <div className="flex min-h-screen">
            <div className="hidden md:block w-1/2 relative">
                <Image
                    src={Auth}
                    alt="Group of people"
                    fill
                    className="object-cover"
                />
            </div>

            {/* Right form area */}
            <div className="w-full md:w-1/2 flex items-center justify-center bg-[#f6f8fb] px-4">
                <div className="bg-[#f6f8fb] flex flex-col w-full max-w-md relative space-y-6 rounded-lg">

                    {/* Spinner logo with shoe image */}
                    <div className="flex justify-center items-center space-x-2">
                        <Image
                            src={Logo}
                            alt="Shoe Spinner"
                            className="w-[48px] h-[48px] object-contain"
                        />
                        <div className="h-[12px] w-[108px] bg-black rounded-[8px]" />
                    </div>


                    {/* Switch button top-right */}
                    <div className="absolute top-4 right-4 text-sm">
                        <button
                            onClick={() => setIsLogin(!isLogin)}
                            className="text-sm cursor-pointer text-[#3566A0] hover:text-black-600 transition-transform duration-300 hover:scale-102"
                        >
                            {isLogin ? 'Sign up' : 'Sign in'}
                        </button>
                    </div>

                    <h2 className="text-2xl font-semibold text-gray-800">
                        {isLogin ? 'Sign in' : 'Sign up'}
                    </h2>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        {!isLogin && (
                            <>
                                <div>
                                    <label className="block font-medium text-black">First Name</label>
                                    <input
                                        type="text"
                                        placeholder="First Name"
                                        className="w-full px-4 py-3 border rounded-md text-black border-black bg-white"
                                        value={firstName}
                                        onChange={(e) => setFirstName(e.target.value)}
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block font-medium text-black">Last Name</label>
                                    <input
                                        type="text"
                                        placeholder="Last Name"
                                        className="w-full px-4 py-3 border rounded-md text-black border-black bg-white"
                                        value={lastName}
                                        onChange={(e) => setLastName(e.target.value)}
                                        required
                                    />
                                </div>
                            </>
                        )}

                        <div>
                            <label className="block font-medium text-black">Email</label>
                            <input
                                type="email"
                                placeholder="Email"
                                className="w-full px-4 py-3 border rounded-md text-black border-black bg-white"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div className="relative">
                            <label className="block font-medium text-black">Password</label>
                            <input
                                type={showPassword ? 'text' : 'password'}
                                placeholder="Password"
                                className="w-full px-4 py-3 border rounded-md text-black border-black bg-white pr-10"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                            <div
                                className="absolute top-[38px] right-3 cursor-pointer text-gray-600"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? <FiEyeOff size={20} /> : <FiEye size={20} />}
                            </div>
                        </div>

                        {isLogin && (
                            <div className="flex items-center justify-between text-sm">
                                <label className="flex items-center gap-2 text-black">
                                    <input
                                        type="checkbox"
                                        className="w-4 h-4 rounded-full border border-black accent-blue-600"
                                    />
                                    Remember
                                </label>
                                <a href="#" className="text-blue-600">Forgot Password?</a>
                            </div>
                        )}

                        {error && <p className="flex text-red-600 text-sm"> {error}</p>}

                        <button
                            type="submit"
                            className="w-full bg-[#000000] cursor-pointer text-white font-semibold py-2 rounded-md hover:bg-[#ffffff] transition-transform duration-300 hover:scale-102 hover:text-black hover:border-2 hover:border-black"
                        >
                            {isLogin ? 'Sign In' : 'Sign Up'}
                        </button>
                    </form>

                    <div className="flex items-center">
                        <hr className="flex-grow border-black" />
                        <span className="mx-3 text-sm text-black">or</span>
                        <hr className="flex-grow border-black" />
                    </div>

                    <div className="flex flex-col md:flex-row gap-4">
                        <button className="bg-white flex items-center justify-center w-full border py-2 rounded-md text-black gap-2 transition-transform duration-300 hover:scale-102">
                            <Image src={Google} alt="Google" width={20} height={20} />
                            Continue with Google
                        </button>
                        <button className="bg-white flex items-center justify-center w-full h-11 border py-2 rounded-md gap-2 text-black transition-transform duration-300 hover:scale-102">
                            <Image src={Facebook} alt="Facebook" width={20} height={20} />
                            Continue with Facebook
                        </button>
                    </div>

                    <p className="text-xs text-center text-black">
                        By signing up, you agree to Terms of Service
                    </p>
                </div>
            </div>
        </div>
    );
}
