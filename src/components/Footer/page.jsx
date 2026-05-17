'use client';
import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-white border-t border-gray-150 py-8 px-6 md:px-16 lg:px-24">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
                
                {/* Left - Branding Logo Name */}
                <div className="flex items-center">
                    <span className="text-base md:text-lg font-black text-gray-900 tracking-tight select-none">
                        NG Consortium pvt ltd
                    </span>
                </div>

                {/* Center - Spaced Clean Uppercase Links */}
                <div className="flex flex-wrap justify-center gap-x-8 gap-y-3">
                    <a 
                        href="#about" 
                        className="text-[11px] font-black text-gray-900 hover:text-[#0b64e0] uppercase tracking-[0.2em] transition duration-200"
                    >
                        About
                    </a>
                    <a 
                        href="#services" 
                        className="text-[11px] font-black text-gray-900 hover:text-[#0b64e0] uppercase tracking-[0.2em] transition duration-200"
                    >
                        Services
                    </a>
                    <a 
                        href="#terms" 
                        className="text-[11px] font-black text-gray-900 hover:text-[#0b64e0] uppercase tracking-[0.2em] transition duration-200"
                    >
                        Terms
                    </a>
                    <a 
                        href="#privacy" 
                        className="text-[11px] font-black text-gray-900 hover:text-[#0b64e0] uppercase tracking-[0.2em] transition duration-200"
                    >
                        Privacy
                    </a>
                </div>

                {/* Right - Premium Blue Contact Us Pill Button */}
                <div className="shrink-0">
                    <a 
                        href="#contact" 
                        className="bg-[#0b64e0] text-white px-5 py-2.5 rounded-full text-xs font-bold hover:bg-blue-700 hover:shadow-md transition-all duration-300 inline-block shadow-sm"
                    >
                        Contact us
                    </a>
                </div>

            </div>
        </footer>
    );
};

export default Footer;
