'use client';
import React from 'react';

const Section3 = () => {
    return (
        <section className="w-full bg-[#fafbfc] py-20 px-6 md:px-16 lg:px-24">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                    
                    {/* LEFT COLUMN - TEXT AND FEATURES */}
                    <div className="lg:col-span-7 flex flex-col space-y-12">
                        
                        {/* Headers */}
                        <div className="flex flex-col space-y-4">
                            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
                                What We Are Offering
                            </h2>
                            <p className="text-gray-500 text-sm md:text-base max-w-xl leading-relaxed">
                                From free consultation to full installation and lifetime support — we cover every step of your solar journey.
                            </p>
                        </div>

                        {/* Feature List (Separated by subtle lines like reference) */}
                        <div className="flex flex-col border-t border-gray-200">
                            
                            {/* ITEM 1 */}
                            <div className="flex items-start space-x-6 py-6 border-b border-gray-200">
                                {/* Droplet Icon inside Dark Rounded Box */}
                                <div className="w-12 h-12 bg-[#121620] rounded-xl flex items-center justify-center shrink-0 border border-gray-800 shadow-md">
                                    <svg className="w-5 h-5 text-[#d8fe00]" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
                                    </svg>
                                </div>
                                <div className="flex flex-col space-y-1">
                                    <h4 className="text-gray-905 text-sm md:text-[15px] font-normal leading-relaxed">
                                        <span className="font-extrabold">₹2 Lakh Solar System Installation</span> — complete rooftop setup financed through our partner. Zero upfront, start saving from day one.
                                    </h4>
                                </div>
                            </div>

                            {/* ITEM 2 */}
                            <div className="flex items-start space-x-6 py-6 border-b border-gray-200">
                                {/* Compass Star Icon inside Dark Rounded Box */}
                                <div className="w-12 h-12 bg-[#121620] rounded-xl flex items-center justify-center shrink-0 border border-gray-800 shadow-md">
                                    <svg className="w-5 h-5 text-[#d8fe00]" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M12 2L9 9H2L7 14L5 21L12 17L19 21L17 14L22 9H15L12 2Z" />
                                    </svg>
                                </div>
                                <div className="flex flex-col space-y-1">
                                    <h4 className="text-gray-905 text-sm md:text-[15px] font-normal leading-relaxed">
                                        <span className="font-extrabold">Smart SIP Investment Plan</span> — Invest ₹2,500/month in mutual funds instead of paying EMI. Company supports EMI for 40 months.
                                    </h4>
                                </div>
                            </div>

                            {/* ITEM 3 */}
                            <div className="flex items-start space-x-6 py-6 border-b border-gray-200">
                                {/* Grid Icon inside Dark Rounded Box */}
                                <div className="w-12 h-12 bg-[#121620] rounded-xl flex items-center justify-center shrink-0 border border-gray-800 shadow-md">
                                    <svg className="w-5 h-5 text-[#d8fe00]" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M4 4h7v7H4V4zm9 0h7v7h-7V4zm0 9h7v7h-7v-7zm-9 0h7v7H4v-7z" />
                                    </svg>
                                </div>
                                <div className="flex flex-col space-y-1">
                                    <h4 className="text-gray-905 text-sm md:text-[15px] font-normal leading-relaxed">
                                        <span className="font-extrabold">Free Site Inspection & Consultation</span> — our experts assess your roof, usage, and sunlight at no cost before you decide anything.
                                    </h4>
                                </div>
                            </div>

                        </div>
                    </div>

                    {/* RIGHT COLUMN - BEAUTIFUL TALL VERTICAL IMAGE */}
                    <div className="lg:col-span-5 flex justify-center items-center">
                        <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-150 group aspect-[4/5] min-w-full md:min-w-[400px] h-[520px] transition-transform duration-500 hover:scale-[1.015]">
                            {/* main.webp image inside tall vertical container as requested */}
                            <img 
                                src="/main.webp" 
                                alt="Solar Energy Panels Setup" 
                                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" 
                            />
                            {/* Subtle dark gradient overlay on bottom of the image for visual depth */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent z-10 pointer-events-none" />
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Section3;
