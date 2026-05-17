import React from 'react';
import Hero from '../components/Home/hero';
import Section2 from '../components/Home/section_2';
import Section3 from '../components/Home/section_3';
import Section4 from '../components/Home/section_4';
import CTA from '../components/Home/CTA';
import Testimonials from '../components/Home/Testimonials';

const Home = () => {
  return (
    <div className="w-full min-h-screen bg-white">
      {/* Hero Section */}
      <Hero />

      {/* Section 1 in Image - We Make Solar Simple */}
      <Section2 />

      {/* Section 2 in Image - What We Are Offering */}
      <Section3 />

      {/* Section 4 - Not Just An Expense But An Investment */}
      <Testimonials />

      {/* CTA - Already on Solar? + Edison Quote */}
      <Section4 />

      {/* Testimonials Section */}
      <CTA />
    </div>
  );
};

export default Home;