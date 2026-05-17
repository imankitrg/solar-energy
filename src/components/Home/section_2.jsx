'use client';
import React from 'react';

const Section2 = () => {
    return (
        <section className="w-full bg-white py-20 px-6 md:px-16 lg:px-24">
            <div className="max-w-7xl mx-auto flex flex-col space-y-16">
                
                {/* Main Section Heading */}
                <div className="max-w-4xl text-left">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
                        <span className="text-gray-900 block md:inline">We make solar simple, affordable, and smart —</span>
                        <br className="hidden md:inline" />
                        <span className="text-gray-400 font-semibold block md:inline mt-2 md:mt-0"> for every Indian home and business.</span>
                    </h2>
                </div>

                {/* Two Column Grid for Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                    
                    {/* LEFT CARD - Sustainable Savings / Eco-Friendly */}
                    <div 
                        className="relative rounded-2xl overflow-hidden shadow-xl flex flex-col justify-between min-h-[460px] border border-gray-100 group transition-all duration-300 hover:shadow-2xl"
                        style={{ 
                            backgroundImage: "url('/main.webp')",
                            backgroundSize: "cover",
                            backgroundPosition: "center"
                        }}
                    >
                        {/* Perfect gradient overlay to blend main.webp and render card contents */}
                        <div className="absolute inset-0 bg-gradient-to-b from-[#0b3c8f]/92 via-[#0a225c]/85 to-[#ffffff]/98 z-10 transition-opacity duration-300" />

                        {/* Top Badges */}
                        <div className="relative z-20 p-6 flex flex-wrap gap-3">
                            <span className="backdrop-blur-md bg-white/10 text-white border border-white/20 px-3.5 py-1.5 rounded-full text-[11px] font-bold tracking-wide flex items-center gap-1.5">
                                <span>↘</span> Sustainable Savings
                            </span>
                            <span className="backdrop-blur-md bg-white/10 text-white border border-white/20 px-3.5 py-1.5 rounded-full text-[11px] font-bold tracking-wide flex items-center gap-1.5">
                                <span>↘</span> Eco-Friendly Choice
                            </span>
                        </div>

                        {/* Center Graphic - Glowing Drop Shape inside Circular Backdrop */}
                        <div className="relative z-20 flex justify-center items-center py-6">
                            <div className="relative w-36 h-36 rounded-full bg-gradient-to-br from-blue-400/20 to-indigo-600/10 flex items-center justify-center backdrop-blur-sm border border-white/10">
                                <div className="absolute w-24 h-24 rounded-full bg-white/5 animate-pulse" />
                                <svg 
                                    className="w-16 h-16 text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.85)] filter" 
                                    fill="currentColor" 
                                    viewBox="0 0 24 24"
                                >
                                    <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
                                </svg>
                            </div>
                        </div>

                        {/* Bottom Text Area */}
                        <div className="relative z-20 bg-white/95 backdrop-blur-md border-t border-gray-100 p-8 flex flex-col space-y-3">
                            <h4 className="text-gray-900 text-[15px] font-normal leading-relaxed">
                                <span className="font-extrabold text-gray-905">NG Consortium eliminates</span> every barrier to solar adoption.
                            </h4>
                            <p className="text-gray-500 text-xs md:text-sm leading-relaxed">
                                Our unique Solar + SIP model means you invest ₹2,500/month instead of paying EMI — and the company supports your EMI for 40 months.
                            </p>
                        </div>
                    </div>

                    {/* RIGHT CARD - Zero Monthly Bill */}
                    <div 
                        className="relative rounded-2xl overflow-hidden shadow-xl flex flex-col justify-between min-h-[460px] border border-gray-100 group transition-all duration-300 hover:shadow-2xl"
                        style={{ 
                            backgroundImage: "url('/main.webp')",
                            backgroundSize: "cover",
                            backgroundPosition: "center"
                        }}
                    >
                        {/* Elegant light metallic gradient overlay for Right Card */}
                        <div className="absolute inset-0 bg-gradient-to-b from-[#eef2f7]/95 via-[#f6f8fb]/92 to-[#ffffff]/98 z-10" />

                        {/* Top Badge */}
                        <div className="relative z-20 p-6">
                            <span className="text-gray-400 text-xs font-bold uppercase tracking-wider block">
                                Up to
                            </span>
                            <span className="text-gray-900 text-lg md:text-xl font-extrabold tracking-tight mt-1 block">
                                Up to / ~Zero / Monthly Electricity Bill
                            </span>
                        </div>

                        {/* Center Graphic - 3D Sphere Intersected by Neon-Yellow Glowing Stripes */}
                        <div className="relative z-20 flex justify-center items-center py-6">
                            <div className="relative w-40 h-40 flex items-center justify-center">
                                {/* 3D-looking dark metallic sphere */}
                                <div className="absolute w-28 h-28 rounded-full bg-gradient-to-br from-gray-700 via-gray-400 to-gray-800 shadow-2xl overflow-hidden border border-gray-600/35">
                                    <div className="absolute inset-0 bg-black/10 rounded-full" />
                                    {/* Light reflections */}
                                    <div className="absolute -top-6 -left-6 w-20 h-20 bg-white/20 rounded-full filter blur-md" />
                                </div>
                                
                                {/* Intersecting bright yellow/lime stripes */}
                                <div className="absolute inset-0 flex flex-col justify-center items-center space-y-3 rotate-[-30deg] z-20 scale-[1.12]">
                                    <div className="w-36 h-2.5 bg-[#d8fe00] shadow-[0_0_12px_rgba(216,254,0,0.85)] rounded-full transform translate-x-2"></div>
                                    <div className="w-36 h-2.5 bg-[#d8fe00] shadow-[0_0_12px_rgba(216,254,0,0.85)] rounded-full"></div>
                                    <div className="w-36 h-2.5 bg-[#d8fe00] shadow-[0_0_12px_rgba(216,254,0,0.85)] rounded-full transform -translate-x-2"></div>
                                </div>
                            </div>
                        </div>

                        {/* Bottom Text Area */}
                        <div className="relative z-20 bg-white/95 backdrop-blur-md border-t border-gray-100 p-8 flex flex-col space-y-3">
                            <h4 className="text-gray-900 text-[15px] font-normal leading-relaxed">
                                <span className="font-extrabold text-gray-905">Your ₹2,000,000 solar system generates</span> clean power, sends your electricity bill to near zero, and your SIP investment keeps compounding — double benefit, zero stress.
                            </h4>
                            <p className="text-gray-500 text-xs md:text-sm leading-relaxed invisible h-0">
                                Placeholder to keep sizing identical between left and right card.
                            </p>
                        </div>
                    </div>

                </div>

                {/* Dark Banner - LEARN MORE >>> ABOUT US */}
                <a 
                    href="#learn-more"
                    className="w-full bg-[#1d212d] text-white py-5 px-8 rounded-xl flex items-center justify-center space-x-6 text-xs md:text-sm font-bold tracking-[0.25em] uppercase hover:bg-gray-800 transition duration-300 shadow-lg group"
                >
                    <span className="group-hover:text-blue-300 transition-colors duration-200">LEARN MORE</span>
                    <div className="flex space-x-3 text-gray-550 font-normal select-none tracking-widest text-[10px] md:text-xs">
                        <span>&gt;</span><span>&gt;</span><span>&gt;</span><span>&gt;</span>
                    </div>
                    <span className="group-hover:text-blue-300 transition-colors duration-200">ABOUT US</span>
                </a>

            </div>
        </section>
    );
};

export default Section2;
