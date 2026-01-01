import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
    return (
        <>
            <nav className='flex justify-between items-center px-6 py-4 border-b'>
                <h1 className='text-xl font-bold text-blue-500'>SocialApp</h1>
                <div className='space-x-6'>
                    <Link to="/">Home</Link>
                    <Link to="/explore">Explore</Link>
                    <Link to="/profile">Profile</Link>
                </div>
            </nav>
        </>
    )
}

export default Navbar