import { useState, useRef } from "react";
import Story from "./AboutAsAnimation";


export const BentoTilt = ({ children, className = "" }) => {
  const [transformStyle, setTransformStyle] = useState("");
  const itemRef = useRef(null);

  const handleMouseMove = (event) => {
    if (!itemRef.current) return;

    const { left, top, width, height } =
      itemRef.current.getBoundingClientRect();

    const relativeX = (event.clientX - left) / width;
    const relativeY = (event.clientY - top) / height;

    const tiltX = (relativeY - 0.5) * 5;
    const tiltY = (relativeX - 0.5) * -5;

    const newTransform = `perspective(700px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(.95, .95, .95)`;
    setTransformStyle(newTransform);
  };

  const handleMouseLeave = () => {
    setTransformStyle("");
  };

  return (
    <div
      ref={itemRef}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform: transformStyle }}
    >
      {children}
    </div>
  );
};



const Features = () => (
  <section className="bg-black pb-50  ">
    <div className="container mx-auto px-3 md:px-10">
      <div className="px-5 py-10">
        <p className="font-circular-web text-lg text-blue-50">
          Our mission is to make kids happy and think out of boxs
        </p>
        <p className="max-w-md font-circular-web text-lg text-blue-50 opacity-50">
         family the do not west their time and money in non sens 
        </p>
      </div>

      <BentoTilt className="border-hsla relative w-full  max-w-4xl mx-auto overflow-hidden rounded-md min-h[320px] md:h-[90vh]">
      <Story/>
      </BentoTilt>
    </div>
  </section>
);

export default Features;
