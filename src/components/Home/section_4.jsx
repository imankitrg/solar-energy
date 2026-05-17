'use client';
import React from 'react';

const Section4 = () => {
    return (
        <section className="w-full bg-[#fafbfc] py-24 px-6 md:px-16 lg:px-24">
            <div className="max-w-7xl mx-auto flex flex-col space-y-16 lg:space-y-20">

                {/* 1. Toggle Headline Block at the Top */}
                <div className="max-w-5xl text-left border-b border-gray-150 pb-12">
                    <h2 className="text-3xl md:text-4xl lg:text-[46px] font-semibold tracking-tight text-gray-400 leading-tight">
                        Not just an expense but an investment <br className="hidden md:inline" />
                        — go
                        <span className="inline-flex items-center bg-[#a1a7b0] text-white px-4 py-1.5 rounded-full mx-2 font-bold text-sm md:text-base lg:text-lg select-none shadow-sm align-middle relative top-[-2px] transition duration-200 hover:bg-[#0066cc]">
                            <span className="w-3.5 h-3.5 bg-white rounded-full mr-2.5 shadow-inner"></span>
                            solar
                        </span>
                        to save on electricity, earn <br className="hidden md:inline" />
                        long-term benefits, and achieve energy independence.
                    </h2>
                </div>

                {/* 2. Bottom Grid split */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

                    {/* LEFT COLUMN - AGRIVOLTAICS CONTENT */}
                    <div className="lg:col-span-7 flex flex-col space-y-8 text-left">
                        <h3 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-gray-900 tracking-tight leading-tight">
                            Your solar panel will earn money for itself and leave you with extra savings.
                        </h3>

                        <p className="text-gray-500 text-sm md:text-base leading-relaxed font-normal">
                            Transform your fields with solar technology, fostering a thriving environment that supports longer and healthier crop cycles.
                        </p>

                        <div className="flex flex-col space-y-2">
                            <span className="text-[11px] font-extrabold tracking-widest text-gray-400 uppercase">
                                Exploration
                            </span>
                            <p className="text-gray-500 text-sm md:text-base leading-relaxed font-normal">
                                We will help you understand what type of Agrivoltiac project is right for you and what type of regulatory hurdles you will face. While we primarily focus on agrivoltaics, we also offer solar deployments for any non-agricultural land except residential roofs.
                            </p>
                        </div>

                        <a
                            href="#exploration"
                            className="bg-[#121620] text-white px-6 py-3 rounded-full text-xs font-bold tracking-wide flex items-center gap-1.5 w-fit hover:bg-gray-800 transition duration-200 shadow-md"
                        >
                            Learn more
                            <span className="text-sm font-semibold leading-none"></span>
                        </a>
                    </div>

                    {/* RIGHT COLUMN - PREMIUM CUSTOM VECTOR MAP GRAPHIC */}
                    <div className="lg:col-span-5 flex flex-col items-center space-y-6 w-full">
                        <div className="relative w-full aspect-square md:max-w-[440px] bg-[#eef3e8] border border-gray-200 rounded-2xl overflow-hidden shadow-xl p-4 flex items-center justify-center">

                            {/* SVG Property map drawing */}
                            <svg className="w-full h-full select-none" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
                                {/* Grid reference lines */}
                                <line x1="50" y1="0" x2="50" y2="400" stroke="#d5decb" strokeWidth="0.5" strokeDasharray="3 3" />
                                <line x1="150" y1="0" x2="150" y2="400" stroke="#d5decb" strokeWidth="0.5" strokeDasharray="3 3" />
                                <line x1="250" y1="0" x2="250" y2="400" stroke="#d5decb" strokeWidth="0.5" strokeDasharray="3 3" />
                                <line x1="350" y1="0" x2="350" y2="400" stroke="#d5decb" strokeWidth="0.5" strokeDasharray="3 3" />
                                <line x1="0" y1="100" x2="400" y2="100" stroke="#d5decb" strokeWidth="0.5" strokeDasharray="3 3" />
                                <line x1="0" y1="200" x2="400" y2="200" stroke="#d5decb" strokeWidth="0.5" strokeDasharray="3 3" />
                                <line x1="0" y1="300" x2="400" y2="300" stroke="#d5decb" strokeWidth="0.5" strokeDasharray="3 3" />

                                {/* Property boundary lines (Light brown fields boundary) */}
                                <path d="M10 80 L320 30 M320 30 L380 380 M380 380 L20 390 Z" stroke="#cdd5c5" strokeWidth="1" />

                                {/* Roadways paths */}
                                {/* Calle Principal */}
                                <path d="M70 210 L10 160 M220 280 L240 360" stroke="#b0bba6" strokeWidth="6" strokeLinecap="round" />
                                <path d="M70 210 L10 160 M220 280 L240 360" stroke="#ffffff" strokeWidth="2" strokeDasharray="3 3" strokeLinecap="round" />

                                <text x="15" y="152" fill="#88957c" fontSize="8" fontWeight="bold" transform="rotate(-30 15 152)">Ronda del Norte</text>
                                <text x="210" y="310" fill="#88957c" fontSize="8" fontWeight="bold" transform="rotate(75 210 310)">Calle Principal</text>

                                {/* Blue River "Rio Águeda" on the Right side */}
                                <path d="M330 0 C320 100, 360 200, 320 320 C300 370, 310 400, 305 400" stroke="#8cb4f5" strokeWidth="22" strokeLinecap="round" />
                                <path d="M330 0 C320 100, 360 200, 320 320 C300 370, 310 400, 305 400" stroke="#a3c4fb" strokeWidth="16" strokeLinecap="round" />

                                <text x="332" y="160" fill="#4d71a8" fontSize="8" fontWeight="black" transform="rotate(82 332 160)">Rio Águeda</text>

                                {/* central Green agrivoltaics Area 1 Polygon */}
                                <polygon
                                    points="120,240 270,170 230,120 170,140 105,190"
                                    fill="#d2f26d"
                                    fillOpacity="0.85"
                                    stroke="#121620"
                                    strokeWidth="1.8"
                                />

                                {/* Area 1 text label */}
                                <text x="175" y="180" fill="#121620" fontSize="10" fontWeight="black" letterSpacing="0.05em">Area 1</text>

                                {/* Vector Anchor dots at the vertices of Area 1 */}
                                <circle cx="120" cy="240" r="4.5" fill="#ffffff" stroke="#121620" strokeWidth="1.5" />
                                <circle cx="270" cy="170" r="4.5" fill="#ffffff" stroke="#121620" strokeWidth="1.5" />
                                <circle cx="230" cy="120" r="4.5" fill="#ffffff" stroke="#121620" strokeWidth="1.5" />
                                <circle cx="170" cy="140" r="4.5" fill="#ffffff" stroke="#121620" strokeWidth="1.5" />
                                <circle cx="105" cy="190" r="4.5" fill="#ffffff" stroke="#121620" strokeWidth="1.5" />

                                {/* Stylized Planning cursor/mouse pointer clicking on an anchor point */}
                                <g transform="translate(230, 120)">
                                    {/* Mouse pointer cursor SVG path */}
                                    <path d="M0 0 L14 14 L8 15 L5 21 Z" fill="#121620" stroke="#ffffff" strokeWidth="1.5" />
                                </g>
                            </svg>

                        </div>

                        {/* Pagination Slide Line Indicators at the bottom */}
                        <div className="flex space-x-2 select-none">
                            <span className="w-8 h-[2px] bg-gray-400 rounded-full"></span>
                            <span className="w-8 h-[2px] bg-gray-250 rounded-full"></span>
                            <span className="w-8 h-[2px] bg-gray-250 rounded-full"></span>
                            <span className="w-8 h-[2px] bg-gray-250 rounded-full"></span>
                        </div>
                    </div>

                </div>

            </div>
        </section>
    );
};

export default Section4;
