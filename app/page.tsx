"use client";
import Image from "next/image";
import Squares from "./components/Squares/Squares"
import Shuffle from './components/Shuffle/Shuffle'
import Lanyard from "./components/Lanyard/Lanyard";
import ProfileCard from "./components/ProfileCard/ProfileCard";

export default function Home() {
   return (
     <div className="min-h-screen  overflow-x-hidden">
           <div className="mx-auto min-h-screen">
            <div className="absolute top-0 right-0 left-0 bottom-0 w-full h-full">
            {/* <Squares
            speed={0.5}
            squareSize={40}
            direction='diagonal' 
            // borderColor='#F1FFB2'
             hoverFillColor='#C6F10E'
            />
            */}
            </div>
             <div className="grid grid-cols-12">
               <div className="col-span-6 ">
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
                    <h1 className="">
                      Lorem ipsum dolor sit, amet consectetur adipisicing elit. Nulla expedita quidem vitae id eum atque, facilis repellat libero temporibus perferendis iusto velit, harum placeat earum iure, quaerat animi aliquam facere?
                    </h1>
                  </div>
                </div>
               
               </div>
               <div className="col-span-6 flex items-center h-screen justify-center">
                <ProfileCard
                name="Javi A. Torres"
                title="Software Engineer"
                handle="javicodes"
                status="Online"
                contactText="Contact Me"
                avatarUrl="./assets/img/text.png"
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
           </div>
         </div>
   );
 }
 