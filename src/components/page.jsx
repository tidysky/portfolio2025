// Page.jsx
import React, { useEffect, useState, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { SplitText } from "gsap/SplitText";
import Mycanvas from "./Mycanvas.jsx";
import MarqueeDivLeft from "./scrollineLeft";
import MarqueeDivRight from "./scrollineRight";
import CircularSlider from './slider.jsx';
import LetterGlitch from './LetterGlitch';
import StalkWorks from './StalkWorks.jsx';
import { useGSAP } from '@gsap/react';
import Cases from './Cases.jsx';
import ProfileLogos from './ProfileLogos.jsx';

gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText);

export default function Page() {

  document.querySelectorAll('a').forEach(link => {
  link.style.cursor = 'pointer';
});


 const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText("norazhengpro@outlook.com").then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500); // 1.5 秒后隐藏提示
    });
  };


  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => {
    const smoother = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: 1.5,
      effects: true,
    });



    gsap.to("#smooth-content", {
      scrollTrigger: {
        trigger: "#smooth-content",
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          setScrollProgress(self.progress);
          if (timeoutRef.current) clearTimeout(timeoutRef.current);
          setIsScrolling(true);
          timeoutRef.current = setTimeout(() => setIsScrolling(false), 150);
        },
      },
    });

 
 

    // 页面按钮滚动控制
    const buttons = document.querySelectorAll(".nav li");
    const targets = [".firstScreen", ".secondScreen", ".thirdScreen", ".fourthScreen"];
    buttons.forEach((btn, i) => {
      const handler = () => smoother.scrollTo(targets[i], true, "top top");
      btn.addEventListener("click", handler);
      btn._handler = handler; // 保存用于卸载
    });

    const caseLinks = gsap.utils.toArray(".stalkimgs a");
    const caseParallaxContext = gsap.context(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      caseLinks.forEach((link) => {
        const travel = 32;

        gsap.fromTo(
          link,
          { y: travel, scale: 0.985 },
          {
            y: -travel,
            scale: 1.01,
            ease: "none",
            force3D: true,
            scrollTrigger: {
              trigger: link,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.7,
              invalidateOnRefresh: true,
              onToggle: (self) => {
                link.style.willChange = self.isActive ? "transform" : "auto";
              },
            },
          }
        );
      });
    }, ".thirdScreen");

    ScrollTrigger.refresh();

    return () => {
      caseParallaxContext.revert();
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
      smoother.kill();
      buttons.forEach(btn => btn.removeEventListener("click", btn._handler));
    };
  }, []);

  return (
    <>
      {/* 3D Canvas */}
      
      <Mycanvas />

      {/* 滚动内容 */}
      <div id="smooth-wrapper" className="z-40">
        <div id="smooth-content">
          
          {/* 第一屏 */}
          <div className="firstScreen h-screen w-full flex flex-col relative">
            <div className="z-[50]"><MarqueeDivLeft /></div>
           
            <div className="bg-[#5862ec] box-content border-[#000037] border-[5px] flex-[1] relative">
            
              <div className="w-full h-full mx-auto grid grid-cols-3 grid-rows-1 z-50">         
                <div className="flex items-center col-span-3 row-span-2">
                  <img src="title.png" className="title z-10" alt="title" data-speed='2' data-log="0.3" />
                </div>
              </div>
              <img src="bgornament_lt.png" className="absolute left-0 top-0 z-10" alt="left top ornament" />
              <img src="bgornament_rt.png" className="absolute right-0 top-0 z-10" alt="right top ornament" />
              <img src="bgornament_rb.png" className="absolute right-[1%] bottom-[1%]" alt="right bottom ornament" />
              
               <div className='opacity-60 absolute inset-0 z-0 '> <LetterGlitch
              glitchSpeed={50}
              centerVignette={false}
              outerVignette={false}
              smooth={true}/></div>
            </div>
          </div>
          
        <MarqueeDivRight />
          {/* 第二屏 */}
          <div className="secondScreen h-screen w-full flex flex-col">
           
            <div className="bg-[#5862ec] box-content border-[#000037] border-[5px] flex-[1] grid grid-cols-8 grid-rows-1 pt-[6%] relative">
           
              <div className="justify-center col-span-3 col-start-2 selfie">
                <img src="selfie.png" data-speed="1" data-lag="0.3" alt="selfie" />
              </div>
              <div className="col-span-3 font-mono col-start-5 pl-10 " data-speed="2" data-lag="0.3" >
                <h1 className="text-8xl font-sans text-[#b0e86f] Screen2title bold" >Hello</h1>
                <br />
                <h1 className="text-8xl font-sans text-[#b0e86f] md:text-6xl" >I AM NORA</h1>
                <div className="profile-roles" aria-label="Professional roles">
                  <span>AI Engineer</span>
                  <span>Multimedia Specialist</span>
                  <span>Marketing Assistant</span>
                </div>
                <ProfileLogos />
                <p className="text-lg py-1 text-[#eff4ff]" >
                  I have five years of experience at a publicly listed company, creating marketing assets including digital ads, posters, GIFs, websites and EDMs, while also gaining experience in digital marketing. I hold a Master of Interaction Design and Electronic Arts from the University of Sydney and am currently seeking a relevant role.
</p>
              </div>
              
              
            </div>
          </div>

          {/* 第三、四屏 */}
         <div className='thridAndFourthScreens'>
          <Cases />

          {/* 第四屏 */}
          <div className="fourthScreen h-[40vh] w-full flex flex-col relative block">
            <MarqueeDivRight />
      <div className="bg-[#5862ec] box-content flex-1 flex flex-col justify-center items-center text-center font-mono">
        
            <div className='flex justify-center items-center '>
              <a href='https://www.linkedin.com/in/nora-zheng-459546312/' target='_blank' style={{ cursor: 'pointer' }} className='flex justify-center items-center w-[3vw] h-[7vh] mr-[1vw] !cursor-pointer' ><img src='linkin.png' alt='linkin' className='w-[5vh] mx-auto !cursor-pointer'/></a>
              <a href='https://www.behance.net/zhengnora' target='_blank' className='flex justify-center items-center w-[3vw] h-[7vh] mr-[1vw] !cursor-pointer z-[50]' ><img src='behance.png' alt='linkin' className='w-[5vh] mx-auto !cursor-pointer'/></a>
              <div
                onClick={handleCopy}
                className="text-[#b0e86f] border-[1px] border-[#b0e86f] w-[45vh] h-[7vh] flex justify-center items-center my-[4vh] cursor-pointer hover:bg-[#4e54d1] transition-colors"
              >
                <img src="/icon.png" alt="email icon" className="mr-2" />
                <span className="text-lg">norazhengpro@outlook.com</span>
              </div>
            </div>

                {copied && (
                  <div className="absolute top-[20%] bg-black text-white px-4 py-2 rounded-md text-sm">
                    Copied!
                  </div>
                )}

              <div className="text-sm mb-[4vh]">
                copyright © 2025 Nora Zheng <br />
                Design by Nora Zheng <br />
                Front-end developed by Nora Zheng <br />
              </div>
            </div>
         </div>

        </div>
        </div>
      </div>
     
    </>
  );
}
