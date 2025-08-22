// app/page.tsx
'use client';

import Image from "next/image";
// Mengganti ikon ke Font Awesome (FA) untuk gaya 'filled'
import { FiCheckCircle, FiArrowRight } from 'react-icons/fi';
import { FaBehance, FaDribbble, FaInstagram, FaCode, FaBriefcase, FaServer, FaMicrophone } from 'react-icons/fa';
import React from "react";

// Komponen untuk bentuk SVG kustom agar kode utama lebih bersih
const WavyShapeLeft = () => (
  <svg width="254" height="248" viewBox="0 0 254 248" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute top-0 left-0 -z-10">
    <path d="M-152.834 2.82594C-67.9242 -10.9231 113.846 -28.1751 148.913 47.0732C193.315 142.106 148.913 234.331 52.898 245.47C-43.1186 256.608 -152.834 230.122 -191.03 147.227C-229.226 64.3319 -237.744 16.5749 -152.834 2.82594Z" fill="#1C1C1C" />
    <path d="M-134.025 21.0189C-59.2132 10.0249 100.835 -4.01706 131.258 62.0672C169.619 146.495 131.258 226.379 46.5937 235.918C-38.0673 245.457 -134.025 222.023 -167.319 149.25C-200.613 76.4768 -208.837 32.0129 -134.025 21.0189Z" fill="#FFD15C" />
  </svg>
);

const YellowBlobHero = () => (
  <svg width="550" height="550" viewBox="0 0 531 543" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute -right-20 -top-10 w-[550px] h-[550px] lg:w-[580px] lg:h-[580px]">
    <path d="M506.918 523.511C427.585 588.295 292.35 575.39 184.333 496.22C76.3157 417.05 -1.53327 304.992 1.01166 193.364C3.55659 81.7358 92.5458 -10.5303 194.881 1.7018C297.217 13.9339 397.747 91.229 462.431 169.213C527.115 247.198 586.251 458.726 506.918 523.511Z" fill="#FFD15C"/>
  </svg>
);

const BlackBlobMiddleRight = () => (
  <svg width="200" height="200" viewBox="0 0 270 262" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute right-0 top-1/2 -translate-y-1/2 -z-10 hidden lg:block">
    <path d="M269.5 110.169C269.5 190.279 224.218 261.5 147.609 261.5C71.0001 261.5 0 202.483 0 122.373C0 42.2625 58.7824 0 135.391 0C212.0 0 269.5 30.0594 269.5 110.169Z" fill="#1C1C1C" fillOpacity="0.8" />
  </svg>
);

const YellowBlobHiThere = () => (
  <svg width="500" height="500" viewBox="0 0 549 535" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M549 220.575C549 379.888 454.12 534.5 299.717 534.5C145.314 534.5 0 405.034 0 245.721C0 86.408 119.863 0 274.266 0C428.669 0 549 61.2622 549 220.575Z" fill="#FFD15C" />
  </svg>
);

// --- Interfaces untuk Tipe Props ---
interface ServiceCardProps {
  title: string;
  subtitle: string;
}

interface SocialIconProps {
  href: string;
  icon: React.ReactNode;
}

interface SkillBarProps {
  skill: string;
  percentage: string;
}

interface SkillCardProps {
  icon: React.ReactNode;
  title: string;
}

export default function Home() {
  return (
    <div className="bg-gray-50 text-gray-800 font-sans">

      {/* Navbar */}
      <header className="bg-white flex justify-between items-center px-6 md:px-24 py-5 shadow-sm sticky top-0 z-50">
        <div className="flex items-center gap-2">
          {/* Logo dikembalikan sesuai permintaan Anda */}
          <h1 className="font-extrabold text-2xl text-black">GoJek</h1>
        </div>

        <nav className="hidden lg:flex items-center gap-8 text-sm font-semibold text-gray-600">
          <a href="#" className="text-black font-bold">Home</a>
          <a href="#" className="hover:text-black">Pages</a>
          <a href="#" className="hover:text-black">Blog</a>
          <a href="#" className="hover:text-black">Portfolio</a>
          <a href="#" className="hover:text-black">Shop</a>
          <a href="#" className="hover:text-black">Contacts</a>
        </nav>

        <button className="hidden lg:block bg-black text-white px-6 py-2.5 rounded-md text-sm font-semibold hover:bg-gray-800 transition-colors">
          Contact Me
        </button>
        <div className="lg:hidden">
          {/* Mobile Menu Icon can be added here */}
        </div>
      </header>

      <main className="overflow-hidden">
        {/* Hero Section */}
        <section className="relative px-6 md:px-24 pt-20 pb-28 flex flex-col lg:flex-row items-center gap-12">
          <WavyShapeLeft />

          {/* Left Content */}
          <div className="lg:w-1/2 w-full text-center lg:text-left relative z-10">
            <p className="text-gray-400 font-bold tracking-widest text-sm">NADIEM MAKARIM</p>
            <h1 className="text-4xl md:text-6xl font-extrabold text-black mt-2 leading-tight">
              Hi! I’m Nadiem - <span className="font-normal">Tech Entrepreneur</span>
            </h1>
            <p className="text-gray-500 mt-6 max-w-lg mx-auto lg:mx-0">
              Founder of Gojek and Former Minister of Education, Culture, Research, and Technology of Indonesia. Passionate about leveraging technology for nationwide educational reform and innovation.
            </p>
            <div className="mt-8 text-sm">
              <p><span className="font-bold text-black">Email:</span> contact@nadiem-makarim.com</p>
              <p className="mt-1"><span className="font-bold text-black">LinkedIn:</span> linkedin.com/in/nadiemmakarim</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 mt-8 justify-center lg:justify-start">
              <a href="#" className="bg-yellow-400 text-black px-8 py-3.5 rounded-md font-bold hover:bg-yellow-500 transition-colors">
                View Projects
              </a>
              <a href="#" className="bg-black text-white px-8 py-3.5 rounded-md font-bold hover:bg-gray-800 transition-colors">
                Hire Me Now
              </a>
            </div>
          </div>

          {/* Right Image */}
          <div className="lg:w-1/2 w-full flex justify-center lg:justify-end relative h-[450px] lg:h-[550px]">
            <YellowBlobHero />
            <div className="relative w-[300px] h-[450px] md:w-[350px] md:h-[520px] lg:w-[400px] lg:h-[580px] mt-8 lg:mt-0">
                <Image
                    src="/nadiem-hero.png"
                    alt="Nadiem Makarim"
                    fill
                    className="z-10 object-cover object-center translate-y-8"
                    priority
                />
            </div>
          </div>
        </section>

        {/* Services Highlight Section */}
        <section className="px-6 md:px-24 py-16 flex flex-col md:flex-row items-center justify-center gap-6">
          <ServiceCard title="Tech Entrepreneur" subtitle="Founder of Gojek" />
          <FiArrowRight className="text-gray-300 text-2xl hidden md:block" />
          <ServiceCard title="Education Reformer" subtitle="Minister of Education" />
          <FiArrowRight className="text-gray-300 text-2xl hidden md:block" />
          <ServiceCard title="Innovator" subtitle="Public Speaker & Mentor" />
        </section>


        {/* Hi There Section */}
        <section className="px-6 md:px-24 py-28 flex flex-col lg:flex-row items-center gap-16 relative">
          <BlackBlobMiddleRight />
          {/* Left Image */}
          <div className="lg:w-1/2 w-full flex justify-center lg:justify-start relative h-[450px]">

            <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[380px] h-[380px] md:w-[420px] md:h-[420px]">
              <div className="absolute inset-0">
                <YellowBlobHiThere />
              </div>

              <div className="absolute inset-0 p-5 overflow-hidden rounded-full">
                <Image
                  src="/nadiemCasual.png"
                  alt="Nadiem Makarim Casual"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            <h2 className="absolute top-1/2 left-[45%] -translate-y-1/2 text-7xl md:text-8xl font-extrabold text-black transform -rotate-12 font-pacifico leading-tight">
              Hi <br /> There!
            </h2>
          </div>

          {/* Right Content */}
          <div className="lg:w-1/2 w-full text-center lg:text-left z-10">
            <h2 className="text-3xl font-bold text-black">Need Creative Disruption?<br /> I can Help You!</h2>
            <p className="text-gray-500 mt-6 max-w-md mx-auto lg:mx-0">
              With over a decade of experience in building a decacorn from scratch and leading national-scale public sector reform, I specialize in digital transformation, leadership, and creating impactful, scalable systems.
            </p>
            <p className="mt-8 font-bold text-black">You Can Follow Me Also Here:</p>
            <div className="flex justify-center lg:justify-start gap-4 mt-4">
              <SocialIcon href="#" icon={<FaBehance />} />
              <SocialIcon href="#" icon={<FaDribbble />} />
              <SocialIcon href="#" icon={<FaInstagram />} />
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section className="bg-white px-6 md:px-24 py-28">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left: Progress Bars */}
            <div>
              <h2 className="text-4xl font-extrabold text-black">What My Skills Included</h2>
              <p className="text-gray-500 mt-4">
                These are the words we live by in everything we do. Every story we tell, every brand we build, and every innovation we launch is crafted with meticulous attention to detail.
              </p>
              <div className="mt-8 space-y-6">
                <SkillBar skill="Leadership" percentage="95%" />
                <SkillBar skill="Innovation" percentage="90%" />
                <SkillBar skill="Public Policy" percentage="85%" />
              </div>
            </div>
            
            {/* Right: Skill Cards */}
            <div className="grid grid-cols-2 gap-6">
              <SkillCard icon={<FaCode />} title="Tech & Product" />
              <SkillCard icon={<FaBriefcase />} title="Business Strategy" />
              <SkillCard icon={<FaServer />} title="Scalable Systems" />
              <SkillCard icon={<FaMicrophone />} title="Public Speaking" />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}


// --- Sub-Components dengan Tipe Props ---

const ServiceCard: React.FC<ServiceCardProps> = ({ title, subtitle }) => (
  <div className="bg-white shadow-lg rounded-xl p-6 flex items-center gap-4 w-full md:w-auto hover:shadow-yellow-200 transition-shadow">
    <FiCheckCircle className="text-yellow-400 text-3xl flex-shrink-0" />
    <div>
      <h3 className="font-bold text-black">{title}</h3>
      <p className="text-gray-400 text-sm">{subtitle}</p>
    </div>
  </div>
);

const SocialIcon: React.FC<SocialIconProps> = ({ href, icon }) => (
  <a href={href} className="w-12 h-12 bg-white shadow-md rounded-full flex items-center justify-center text-xl text-gray-500 hover:bg-yellow-400 hover:text-black transition-colors">
    {icon}
  </a>
);

const SkillBar: React.FC<SkillBarProps> = ({ skill, percentage }) => (
  <div>
    <div className="flex justify-between items-center mb-1">
      <h4 className="font-semibold text-black">{skill}</h4>
      <span className="text-sm font-bold text-gray-500">{percentage}</span>
    </div>
    <div className="w-full bg-gray-200 h-2 rounded-full">
      <div className="bg-yellow-400 h-2 rounded-full" style={{ width: percentage }}></div>
    </div>
  </div>
);

const SkillCard: React.FC<SkillCardProps> = ({ icon, title }) => (
  <div className="bg-white shadow-md p-6 rounded-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col items-center text-center">
    <div className="text-4xl text-black mb-4">
      {icon}
    </div>
    <h3 className="font-bold text-lg text-black">{title}</h3>
  </div>
);