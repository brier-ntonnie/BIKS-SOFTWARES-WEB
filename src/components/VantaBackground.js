import React, { useRef, useEffect } from "react";
import NET from "vanta/dist/vanta.net.min";
import * as THREE from "three";

const VantaBackground = ({ children, blur = false, style = {} }) => {
  const vantaRef = useRef(null);
  const effectRef = useRef(null);

  useEffect(() => {
    if (!effectRef.current && vantaRef.current) {
      effectRef.current = NET({
        el: vantaRef.current,
        THREE,
        mouseControls: true,
        touchControls: true,
        minHeight: 200.0,
        minWidth: 200.0,
        scale: 1.0,
        scaleMobile: 1.0,
        color: 0x00ffff,           // neon blue
        highlightColor: 0x33aaff,  // lighter blue glow
        backgroundColor: 0x11131a, // dark night
        points: 16.0,              // more points for denser web
        maxDistance: 20.0,         // closer lines
        spacing: 14.0,             // tighter spacing
        showDots: true,
      });
    }
    return () => {
      if (effectRef.current) {
        effectRef.current.destroy();
        effectRef.current = null;
      }
    };
  }, []);

  return (
    <div
      ref={vantaRef}
      style={{
        position: "relative",
        width: "100%",
        minHeight: style.minHeight || "400px",
        height: style.height || "auto",
        overflow: "hidden",
        ...style,
      }}
    >
      {blur && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            backdropFilter: "blur(8px)",
            zIndex: 1,
            pointerEvents: "none",
          }}
        />
      )}
      <div style={{ position: "relative", zIndex: 2 }}>
        {children}
      </div>
    </div>
  );
};
export default VantaBackground;