import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './VideoSection.css';

gsap.registerPlugin(ScrollTrigger);

const VideoSection = () => {
  const videoRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      
      ScrollTrigger.create({
        trigger: videoRef.current,
        start: "top 80%",
        end: "bottom 20%",
        scrub: 0.5,
        onUpdate: (self) => {
          const scale = gsap.utils.interpolate(0.8, 1.05, 
            Math.sin(self.progress * Math.PI));
          
          gsap.set(videoRef.current, {
            scale: scale,
            borderRadius: `${gsap.utils.interpolate(20, 5, self.progress)}px`
          });
        }
      });
    }, videoRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="inline-video-section">
      <video
        ref={videoRef}
        className="inline-video"
        autoPlay
        muted
        loop
        playsInline
      >
        <source src="https://dev.yatrasaathi.in/4.mp4" type="video/mp4" />
      </video>
    </div>
  );
};

export default VideoSection;
