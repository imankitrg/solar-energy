'use client';
import { useState } from 'react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="bg-white border-b border-gray-100 sticky top-0 z-50 transition-all duration-300">
            <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
                
                {/* Logo - Name as requested */}
                <div className="flex items-center">
                    <a href="#" className="text-xl md:text-2xl font-black text-gray-900 tracking-tight hover:text-[#0b64e0] transition-colors duration-200">
                        NG Consortium pvt ltd
                    </a>
                </div>

                {/* Desktop Menu - centered styled links */}
                <div className="hidden md:flex items-center space-x-12">
                    <a href="#" className="text-[12px] font-extrabold text-gray-900 hover:text-[#0b64e0] uppercase tracking-widest transition duration-200">
                        Home
                    </a>
                    <a href="#" className="text-[12px] font-extrabold text-gray-500 hover:text-[#0b64e0] uppercase tracking-widest transition duration-200">
                        About
                    </a>
                    <a href="#" className="text-[12px] font-extrabold text-gray-500 hover:text-[#0b64e0] uppercase tracking-widest transition duration-200">
                        Services
                    </a>
                </div>

                {/* CTA Button - premium rounded pill */}
                <div className="hidden md:block">
                    <a 
                        href="#contact" 
                        className="bg-[#111111] text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-[#0b64e0] transition-all duration-300 shadow-sm hover:shadow-md inline-block"
                    >
                        Contact us
                    </a>
                </div>

                {/* Mobile Menu Button */}
                <div className="md:hidden">
                    <button 
                        onClick={() => setIsOpen(!isOpen)}
                        className="text-gray-900 p-2 focus:outline-none hover:text-[#0b64e0] transition"
                        aria-label="Toggle menu"
                    >
                        {isOpen ? (
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/>
                            </svg>
                        ) : (
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"/>
                            </svg>
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Dropdown */}
            {isOpen && (
                <div className="md:hidden bg-white border-t border-gray-100 shadow-lg absolute w-full left-0 transition-all duration-300 ease-in-out">
                    <div className="px-6 py-6 flex flex-col space-y-4">
                        <a 
                            href="#" 
                            onClick={() => setIsOpen(false)}
                            className="text-sm font-bold text-gray-900 hover:text-[#0b64e0] uppercase tracking-wider transition py-2 border-b border-gray-50"
                        >
                            Home
                        </a>
                        <a 
                            href="#" 
                            onClick={() => setIsOpen(false)}
                            className="text-sm font-bold text-gray-555 hover:text-[#0b64e0] uppercase tracking-wider transition py-2 border-b border-gray-50"
                        >
                            About
                        </a>
                        <a 
                            href="#" 
                            onClick={() => setIsOpen(false)}
                            className="text-sm font-bold text-gray-555 hover:text-[#0b64e0] uppercase tracking-wider transition py-2 border-b border-gray-50"
                        >
                            Services
                        </a>
                        <a 
                            href="#contact" 
                            onClick={() => setIsOpen(false)}
                            className="bg-[#111111] text-white px-6 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-[#0b64e0] transition text-center inline-block"
                        >
                            Contact us
                        </a>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
