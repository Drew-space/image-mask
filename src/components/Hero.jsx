import React from "react";

const Hero = () => {
  return (
    <section className=" font-poppins mt-0 pb-10">
      <div className="text-center ">
        <div className=" mt-10 font-bold text-3xl md:text-5xl mb-7 font-poppins tracking-tight  leading-normal ">
          CAPTURING THE VIBE,
          <br /> FREEZING THE MOMENT
        </div>
        <p className=" mb-7">
          Specialized in capturing amazing pictures and moments you would always
          remember.
        </p>
        <button className=" text-white bg-black rounded-full px-4 py-2 items-center justify-center font-poppins   ">
          Send Us a Message &rarr;
        </button>
      </div>
    </section>
  );
};

export default Hero;
