'use client'

import Link from 'next/link'
import { useAuth } from '@/context/AuthContext'
import { Button } from './ui/button'

export default function Navbar() {
    const { user, logout } = useAuth()

    return (
        <nav className="w-full flex justify-between items-center p-4 bg-black text-white">
            <Link href="/" className="text-xl font-bold">ShoeHype</Link>

            <div className="flex items-center gap-4">
                {user ? (
                    <>
                        <span className="text-sm">{user.email}</span>
                        <Button onClick={logout} className="bg-white text-black hover:bg-gray-200">Logout</Button>
                    </>
                ) : (
                    <>
                        <Link href="/login">Login</Link>
                        <Link href="/signup">Sign Up</Link>
                    </>
                )}
            </div>
        </nav>
    )
}
