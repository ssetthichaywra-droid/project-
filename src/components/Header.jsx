import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const menuItems = [
        { name: 'หน้าแรก', link: '/' },
        { name: 'ร้านแนะนำ', link: '/featured-vendors' },
        { name: 'ค้นหาเมนู', link: '/search' },
        { name: 'เกี่ยวกับเรา', link: '/about' }
    ];

    return (
        <header className='bg-orange-600 text-white p-4 shadow-md'>
            <div className='container mx-auto py-2'>
                <div className='flex items-center justify-between'>
                    <div className='flex items-center'>
                        {/* แก้ไข path ให้ชี้ไปยังไฟล์โลโก้ในโฟลเดอร์ public */}
                        <img src="/logo.png" alt="Food Logo" className='inline-block mr-2 w-10' />
                        <h1 className='text-2xl font-bold'>ข้างทางอร่อย</h1>
                    </div>

                    {/* Hamburger Icon */}
                    <button className='block lg:hidden cursor-pointer' onClick={() => setIsMenuOpen(!isMenuOpen)}>
                        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}></path>
                        </svg>
                    </button>

                    {/* Desktop Navigation Menu */}
                    <nav className='hidden lg:flex items-center space-x-8'>
                        {menuItems.map((item) => (
                            <Link
                                key={item.name}
                                to={item.link}
                                className='text-lg hover:text-orange-200 transition-all duration-300 font-semibold'
                            >
                                {item.name}
                            </Link>
                        ))}
                    </nav>

                    {/* Mobile Navigation Menu */}
                    <div className={`fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden ${isMenuOpen ? 'block' : 'hidden'}`} onClick={() => setIsMenuOpen(false)}></div>
                    <nav className={`fixed top-0 left-0 w-2/3 h-full bg-orange-600 text-white z-50 transform transition-transform duration-300 ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'} lg:hidden`}>
                        <div className="p-6">
                            <button className="absolute top-4 right-4" onClick={() => setIsMenuOpen(false)}>
                                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                                </svg>
                            </button>
                            <div className='mt-8'>
                                {menuItems.map((item) => (
                                    <Link
                                        key={item.name}
                                        to={item.link}
                                        className='block text-xl py-3 hover:bg-orange-700 transition-all duration-300 rounded-md px-2'
                                        onClick={() => setIsMenuOpen(false)}
                                    >
                                        {item.name}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </nav>
                </div>
            </div>
        </header>
    );
};

export default Header;