import { motion } from "framer-motion";
import { useEffect } from "react";

export default function App() {

  const slides = [
    "/slides/slide-01.png",
    "/slides/slide-02.png",
    "/slides/slide-03.png",
    "/slides/slide-04.png",
    "/slides/slide-05.png",
    "/slides/slide-06.png",
    "/slides/slide-07.png",
    "/slides/slide-08.png",
    "/slides/slide-09.png",
    "/slides/slide-10.png",
    "/slides/slide-11.png",
  ];

  useEffect(() => {

    const glow = document.querySelector(".mouse-glow");

    const moveGlow = (e) => {

      if (!glow) return;

      glow.style.left = `${e.clientX}px`;
      glow.style.top = `${e.clientY}px`;

    };

    window.addEventListener("mousemove", moveGlow);

    return () => {
      window.removeEventListener("mousemove", moveGlow);
    };

  }, []);

  return (
    <>
      <style>{`

        html, body, #root {
          margin: 0;
          padding: 0;
          background: black;
          width: 100%;
          min-height: 100%;
          overflow-x: hidden;
          scroll-behavior: smooth;
        }

        body {
          background: black;
          font-family: sans-serif;
        }

        * {
          box-sizing: border-box;
        }

        .website-container {
          background: black;
          width: 100%;
          min-height: 100vh;
          position: relative;
        }

        .slide-section {
          width: 100%;
          position: relative;
          overflow: hidden;
          background: black;
        }

        .slide-image {
          width: 100%;
          height: auto;
          display: block;
          position: relative;
          z-index: 2;
        }

        .slide-video {
          width: 100%;
          height: auto;
          display: block;
          position: relative;
          z-index: 2;
          background: black;
        }

        .ambient-light {
          position: absolute;
          width: 40vw;
          height: 40vw;
          border-radius: 9999px;
          background: rgba(255,255,255,0.05);
          filter: blur(120px);
          pointer-events: none;
          z-index: 1;
          animation: pulse 8s ease-in-out infinite;
        }

        .ambient-light.left {
          top: 10%;
          left: -10%;
        }

        .ambient-light.right {
          bottom: 10%;
          right: -10%;
        }

        .mouse-glow {
          position: fixed;
          width: 320px;
          height: 320px;
          border-radius: 9999px;
          background: rgba(255,255,255,0.08);
          filter: blur(90px);
          pointer-events: none;
          z-index: 9999;
          transform: translate(-50%, -50%);
          transition:
            left 0.08s linear,
            top 0.08s linear;
          mix-blend-mode: screen;
        }

        @keyframes pulse {

          0% {
            opacity: 0.2;
            transform: scale(1);
          }

          50% {
            opacity: 0.6;
            transform: scale(1.15);
          }

          100% {
            opacity: 0.2;
            transform: scale(1);
          }

        }

        .top-bar {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 100;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 16px 0;
          background: rgba(0,0,0,0.2);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid rgba(255,255,255,0.08);
        }

        .top-bar span {
          color: rgba(255,255,255,0.7);
          letter-spacing: 0.4em;
          font-size: 12px;
          text-transform: uppercase;
        }

      `}</style>

      <div className="website-container">

        {/* Mouse Glow */}
        <div className="mouse-glow"></div>

        {/* Top Navigation */}
        <div className="top-bar">
          <span>Aura · Sensory · Sense · Rhythm</span>
        </div>

        {/* Slides */}
        {slides.map((slide, index) => (

          <section
            key={index}
            className="slide-section"
          >

            {/* Ambient Background Light */}
            {index % 2 === 0 ? (
              <div className="ambient-light left"></div>
            ) : (
              <div className="ambient-light right"></div>
            )}

            {/* 第10页视频 */}
            {index === 9 ? (

              <motion.video
                src="/videos/demo.mp4"
                className="slide-video"

                autoPlay
                muted
                loop
                playsInline
                controls

                initial={{
                  opacity: 0,
                  y: 80
                }}

                whileInView={{
                  opacity: 1,
                  y: 0
                }}

                transition={{
                  duration: 1.6,
                  ease: "easeOut"
                }}

                viewport={{
                  once: true,
                  amount: 0.2
                }}
              />

            ) : (

              <motion.img
                src={slide}
                alt={`Slide ${index + 1}`}
                className="slide-image"

                initial={{
                  opacity: 0,
                  y: 80
                }}

                whileInView={{
                  opacity: 1,
                  y: 0
                }}

                transition={{
                  duration: 1.6,
                  ease: "easeOut"
                }}

                viewport={{
                  once: true,
                  amount: 0.2
                }}
              />

            )}

          </section>

        ))}

      </div>
    </>
  );
}