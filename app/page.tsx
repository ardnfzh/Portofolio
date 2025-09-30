"use client";
import Image from "next/image";
import Squares from "./components/Squares/Squares"
import Shuffle from './components/Shuffle/Shuffle'
import SplitText from "./components/SplitText/SplitText";
import ProfileCard from "./components/ProfileCard/ProfileCard";
import LogoLoop from './components/LogoLoop/LogoLoop';
import PillNav from "./components/PillNav/PillNav";
import logo from '../public/assets/img/logo.svg';
import { SiFacebook, SiInstagram, SiLinkedin, SiTailwindcss } from 'react-icons/si';

const techLogos = [
  { node: <SiFacebook />, title: "Facebook", href: "https://react.dev" },
  { node: <SiInstagram />, title: "SiInstagram", href: "https://nextjs.org" },
  { node: <SiLinkedin />, title: "SiLinkedin", href: "https://www.typescriptlang.org" },
  { node: <SiTailwindcss />, title: "Tailwind CSS", href: "https://tailwindcss.com" },
];

export default function Home() {
   return (
     <div className="min-h-screen  overflow-x-hidden">
          <div className="absolute w-full flex items-center">
            <PillNav
              logo={logo}
              logoAlt="Company Logo"
              items={[
                { label: 'Home', href: '' },
                { label: 'About', href: '' },
                { label: 'Services', href: '' },
                { label: 'Contact', href: '' }
              ]}
              activeHref=""
              className="custom-nav"
              ease="power2.easeOut"
              baseColor="#000000"
              pillColor="#ffffff"
              hoveredPillTextColor="#ffffff"
              pillTextColor="#000000"
            />
          </div>
           <div className="relative min-h-screen w-full">
             <div className="absolute inset-0 w-full h-full -z-10">
               <Squares
                 speed={0.5}
                 squareSize={40}
                 direction='up'
                 // borderColor='#F1FFB2'
                 // hoverFillColor='#C6F10E'
               />
             </div>
             <div className="grid grid-cols-1 md:grid-cols-12 min-h-screen">
               <div className="md:col-span-6 order-2 md:order-1 flex items-center justify-center p-4">
                <div className="flex items-center h-full">
                  <div className="flex flex-col gap-2">
                    <Shuffle
                    text="SAYA, VELL"
                    shuffleDirection="right"
                    duration={0.35}
                    animationMode="evenodd"
                    shuffleTimes={1}
                    ease="power3.out"
                    stagger={0.03}
                    threshold={0.1}
                    triggerOnHover={true}
                    triggerOnce={true}
                    respectReducedMotion={true}
                    className="font-bold text-6xl"
                    />
                    <SplitText
                    text="Lulusan SMK Rekayasa Perangkat Lunak dengan spesialisasi di frontend development, terutama menggunakan Next.js dan teknologi modern berbasis React. Terbiasa membangun web aplikasi yang cepat, responsif, dan SEO-friendly dengan pendekatan clean code dan komponen reusable. Siap berkontribusi dalam pengembangan produk digital yang skalabel dan efisien."
                    className="text-2xl font-semibold text-justify"
                    delay={10}
                    duration={0.3}
                    ease="power3.out"
                    splitType="chars"
                    from={{ opacity: 0, y: 40 }}
                    to={{ opacity: 1, y: 0 }}
                    threshold={0.1}
                    rootMargin="-100px"
                    textAlign="justify"
                    />
                  </div>
                </div>
               
               </div>
               <div className="md:col-span-6 order-1 md:order-2 flex items-center h-screen justify-center p-4">
                <ProfileCard
                name="Asep Rudiana"
                title="Frontend"
                handle="rudie__"
                status="Online"
                contactText="Contact Me"
                avatarUrl="/assets/img/test.png"
                showUserInfo={true}
                enableTilt={true}
                enableMobileTilt={false}
                onContactClick={() => console.log('Contact clicked')}
                iconUrl=""
                grainUrl=""
                behindGradient=""
                innerGradient=""
                showBehindGradient={false}
                className="mt-8"
                mobileTiltSensitivity={0}
                miniAvatarUrl=""
              />
               </div>
             </div>
              {/* LogoLoop di bawah konten */}
              <div className="w-full z-10 mt-4">
                <LogoLoop
                  logos={techLogos}
                  speed={120}
                  direction="left"
                  logoHeight={48}
                  gap={120}
                  pauseOnHover
                  scaleOnHover
                  fadeOut={true}
                  ariaLabel="Technology partners"
                />
              </div>
           </div>
         </div>
   );
 }
 