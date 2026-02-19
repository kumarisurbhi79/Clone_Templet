import React, { useEffect } from "react";

const Hero = () => {

 useEffect(() => {
    const elements = document.querySelectorAll(".slide-up, .slide-up-delay");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          }
        });
      },
      { threshold: 0.2 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#FBF7F2] overflow-hidden">

      <nav className="flex justify-between items-center px-16 py-8">
        <h1 className="text-[30px] font-semibold text-[#2F4F2F]">
          Lilac Template
        </h1>
        <div className="text-[20px] space-x-20 text-[#2F4F2F]">
          <a href="#" className="hover:underline">Blog</a>
          <a href="#" className="hover:underline">Contact</a>
        </div>
      </nav>
      <div className="grid grid-cols-1 md:grid-cols-2 items-center px-16 gap-16">
        <div className="flex justify-center slide-up">
          <img
            src="https://images.squarespace-cdn.com/content/v1/65d10c6adcfabe1819ed4e07/08197a74-c045-4a19-a7c9-0f85c1032bc4/daiga-ellaby-M2P08N9zi2k-unsplash.jpg?format=2500w"
            alt="Flowers"
            className="rounded-t-full w-[580px] h-[920px] object-cover"
          />
        </div>
        <div className="slide-up-delay">
          <h2 className="text-[76px] leading-tight font-semibold text-[#2F4F2F] text-center">
            Live your life <br /> in full bloom
          </h2>

          <p className="mt-6 text-[20px] text-sm text-[#2F4F2F] text-center">
            Therapy for Adults in Minneapolis, MN.
          </p>

       <button className="mt-10 block mx-auto border border-[#2F4F2F] px-2 py-1 text-sm text-[#2F4F2F] hover:bg-[#2F4F2F] hover:text-white transition">
             CONNECT WITH ME →
           </button>
        </div>
      </div>



<div className="grid grid-cols-1 md:grid-cols-2 h-[85vh] overflow-hidden">
  <div className="bg-[#E7E3DB] flex flex-col justify-center px-16 slide-up">
    <h2 className="text-[50px] font-semibold text-[#2F4F2F]">
      Live a fulfilling life.
    </h2>
    <p className="mt-6 text-sm text-[#2F4F2F] leading-relaxed max-w-md">
      Life can be challenging—especially when you're trying to balance your
      personal and professional life.
    </p>
    <p className="mt-4 text-sm text-[#2F4F2F] leading-relaxed max-w-md">
      It's easy to feel like you're alone in facing these challenges, but I
      want you to know that I'm here to help.
    </p>
    <button className="mt-10 w-fit border border-[#2F4F2F] px-6 py-3 text-sm text-[#2F4F2F] hover:bg-[#2F4F2F] hover:text-white transition">
      GET IN TOUCH →
    </button>
  </div>
  <div className="slide-up-delay">
    <img
      src="https://images.squarespace-cdn.com/content/v1/65d10c6adcfabe1819ed4e07/87fa2310-36df-4a24-a9e9-1b74df73f150/tanya-trukyr-ornZV1YJNNo-unsplash.jpg?format=2500w"
      alt="Lifestyle"
      className="w-full h-full object-cover"
    />
  </div>
</div>



<div className="min-h-screen bg-[#FBF7F2] px-16 py-20">
  <h2 className="text-4xl font-semibold text-[#2F4F2F] text-center mb-12 slide-up">
    My Specialties
  </h2>
  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
    <div className="bg-[#E7E3DB] border border-[black] rounded-lg p-6 slide-up flex flex-col items-center min-h-[550px]">
      <h3 className="font-semibold text-[#2F4F2F] mb-4 text-center">Self-Esteem</h3>
      <p className="text-sm text-[#2F4F2F] mb-6 text-center">
        Building a strong sense of self-worth is key to living a fulfilled life.
        Let's work together to bolster your self-esteem.
      </p>
      <div className="w-80 h-80 rounded-full overflow-hidden border border-[black]">
        <img
          src="https://images.squarespace-cdn.com/content/v1/65d10c6adcfabe1819ed4e07/166607b6-21a7-4e30-8c74-9c911c9f33fb/milles-studio-GU-Q4-SQFTg-unsplash.jpg?format=1000w"
          alt="Self-Esteem"
          className="w-full h-full object-cover"
        />
      </div>
    </div>

    <div className="bg-[#E7E3DB] border border-[black] rounded-lg p-6 slide-up-delay flex flex-col items-center min-h-[550px]">
      <h3 className="font-semibold text-[#2F4F2F] mb-4 text-center">Relationships</h3>
      <p className="text-sm text-[#2F4F2F] mb-6 text-center">
        Navigating relationships can be complex. I'm here to guide you through
        these complexities to help you form healthier connections.
      </p>
      <div className="w-80 h-80 rounded-full overflow-hidden border border-[black]">
        <img
          src="https://images.squarespace-cdn.com/content/v1/65d10c6adcfabe1819ed4e07/f53aed66-5bd9-43e0-b00b-3a3537fed68d/ori-song-LPbKfdQJS2E-unsplash.jpg?format=750w"
          alt="Relationships"
          className="w-full h-full object-cover"
        />
      </div>
    </div>

    <div className="bg-[#E7E3DB] border border-[black] rounded-lg p-6 slide-up-delay flex flex-col items-center min-h-[550px]">
      <h3 className="font-semibold text-[#2F4F2F] mb-4 text-center">Burnout</h3>
      <p className="text-sm text-[#2F4F2F] mb-6 text-center">
        Feeling overwhelmed by your career is more common than you think. Together,
        we'll identify strategies to manage and prevent burnout.
      </p>
      <div className="w-80 h-80 rounded-full overflow-hidden border border-[black]">
        <img
          src="https://images.squarespace-cdn.com/content/v1/65d10c6adcfabe1819ed4e07/515651b9-4001-47ae-8ca1-2a6ff8f2bef0/ivana-cajina--wn1PECo5-U-unsplash.jpg?format=750w"
          alt="Burnout"
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  </div>
</div>




<div className="grid grid-cols-1 md:grid-cols-2 min-h-screen">
  <div className="slide-up">
    <img
      src="https://images.squarespace-cdn.com/content/v1/65d10c6adcfabe1819ed4e07/a77b422e-33ac-47b2-825f-293d33884041/valeriia-miller-5jR4rAMs5tk-unsplash+%281%29.jpg?format=2500w"
      alt="Support"
      className="w-full h-full object-cover"
    />
  </div>

  {/* Right Text */}
  <div className="bg-[#BFB9CC] flex flex-col justify-center px-16 slide-up-delay">
    <h2 className="text-[42px] font-semibold text-[#2F4F2F] mb-6">
      You don’t have to do this all <em>alone.</em>
    </h2>

    <p className="text-sm text-[#2F4F2F] mb-4">
      If you are facing any of these, there’s hope:
    </p>

    <ul className="list-disc pl-6 space-y-2 text-sm text-[#2F4F2F] mb-6">
      <li>Persistent feelings of sadness or hopelessness</li>
      <li>Trouble focusing or making decisions</li>
      <li>Difficulty maintaining relationships</li>
      <li>Feeling constantly exhausted or unmotivated</li>
      <li>A pervasive sense of being overwhelmed</li>
    </ul>

    <p className="text-sm text-[#2F4F2F]">
      With empathy and guidance, we'll work together to navigate the challenges
      life throws your way.
    </p>

    <button className="mt-10 w-fit border border-[#2F4F2F] px-6 py-3 text-sm text-[#2F4F2F] hover:bg-[#2F4F2F] hover:text-white transition">
      WORK WITH ME →
    </button>
  </div>

</div>


<div className="min-h-screen bg-[#E7E3DB] grid grid-cols-1 md:grid-cols-2 items-center px-20 py-24">

  {/* Left Content */}
  <div className="flex flex-col justify-center max-w-xl">
    <h2 className="text-5xl font-semibold text-[#2F4F2F] mb-6">
      Hi, I’m Lilac.
    </h2>

    <p className="text-[15px] leading-relaxed text-[#2F4F2F] mb-10">
      I'm committed to providing a safe and supportive environment where we can
      explore your thoughts, feelings, and behaviors. With empathy and guidance,
      we'll work together to navigate the challenges life throws your way.
    </p>

    <button className="w-fit border border-[#2F4F2F] px-8 py-3 text-sm tracking-wide text-[#2F4F2F] hover:bg-[#2F4F2F] hover:text-white transition">
      LET&apos;S CHAT →
    </button>
  </div>

  {/* Right Images */}
  <div className="relative flex justify-center items-center mt-16 md:mt-0">

    {/* Main Arch Image */}
    <img
      src="https://images.squarespace-cdn.com/content/v1/65d10c6adcfabe1819ed4e07/9a77a6f2-1c50-4582-a5c1-5ec0dc2e94e8/daiga-ellaby-Ct6LBZHaOSc-unsplash.jpg?format=2500w"
      alt="Lilac"
      className="w-[420px] h-[540px] object-cover rounded-t-full"
    />

    {/* Circular Overlap Image */}
    <img
      src="https://images.squarespace-cdn.com/content/v1/65d10c6adcfabe1819ed4e07/9f889e1b-ba2b-4a6d-92e9-767dd3db67ae/lilac+template+white+lilac.jpeg?format=2500w"
      alt="Flower"
      className="absolute w-60 h-60 object-cover rounded-full bottom-[-40px] right-[-40px] border-[6px] border-[#FBF7F2]"
    />
  </div>
</div>







{/* FAQ Section */}
<div className="min-h-screen bg-[#FBF7F2] grid grid-cols-1 md:grid-cols-2 items-center px-16 py-20">

  {/* Left Image */}
  <div className="slide-up flex justify-center md:justify-start mb-10 md:mb-0">
    <img
      src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=500&q=80"
      alt="FAQ Decoration"
      className="w-80 h-[400px] object-cover rounded-tl-[150px] rounded-tr-[0] rounded-bl-[0] rounded-br-[0]"
    />
  </div>

  {/* Right FAQ Content */}
  <div className="slide-up-delay flex flex-col justify-center">
    <h2 className="text-4xl font-semibold text-[#2F4F2F] mb-6">FAQs</h2>

    {/* Accordion Questions */}
    <div className="flex flex-col gap-4">
      <div className="border-b border-[#2F4F2F] py-3 cursor-pointer">
        <span className="text-lg font-medium text-[#2F4F2F] flex justify-between items-center">
          Do you take insurance?
          <span className="text-2xl">+</span>
        </span>
      </div>

      <div className="border-b border-[#2F4F2F] py-3 cursor-pointer">
        <span className="text-lg font-medium text-[#2F4F2F] flex justify-between items-center">
          What are your rates?
          <span className="text-2xl">+</span>
        </span>
      </div>

      <div className="border-b border-[#2F4F2F] py-3 cursor-pointer">
        <span className="text-lg font-medium text-[#2F4F2F] flex justify-between items-center">
          Do you have any openings?
          <span className="text-2xl">+</span>
        </span>
      </div>
    </div>
  </div>

</div>
{/* Professional Background + Get Started Section */}
<div className="bg-[#F3F0E9] px-16 py-20">

  {/* Professional Background */}
  <div className="slide-up-delay flex flex-col max-w-4xl mx-auto mb-16">
    <h2 className="text-4xl font-semibold text-[#2F4F2F] mb-8 text-center">
      My Professional Background
    </h2>

    {/* Accordion */}
    <div className="flex flex-col gap-4">
      <div className="border-b border-[#2F4F2F] py-3 cursor-pointer flex justify-between items-center">
        <span className="text-lg font-medium text-[#2F4F2F]">Education</span>
        <span className="text-2xl">+</span>
      </div>

      <div className="border-b border-[#2F4F2F] py-3 cursor-pointer flex justify-between items-center">
        <span className="text-lg font-medium text-[#2F4F2F]">Licensure</span>
        <span className="text-2xl">+</span>
      </div>

      <div className="border-b border-[#2F4F2F] py-3 cursor-pointer flex justify-between items-center">
        <span className="text-lg font-medium text-[#2F4F2F]">Certifications</span>
        <span className="text-2xl">+</span>
      </div>
    </div>
  </div>

  {/* Get Started Section */}
  <div className="bg-[#6B6B38] text-white text-center py-20 px-8 slide-up">
    <h3 className="text-3xl font-semibold mb-4">Get started today.</h3>
    <p className="max-w-2xl mx-auto mb-6">
      Ready to take the first step towards a happier, healthier you? <br/>
      Contact me to book your first session. I look forward to starting this therapeutic journey with you.
    </p>
    <button className="border border-white px-6 py-2 font-medium hover:bg-white hover:text-[#6B6B38] transition-colors duration-300">
      GET IN TOUCH →
    </button>
  </div>
</div>
{/* Footer Section */}
<footer className="bg-[#F3F0E9] text-[#2F4F2F]">
  <div className="max-w-7xl mx-auto px-16 py-12 flex flex-col md:flex-row justify-between gap-8">

    {/* Contact Info */}
    <div className="flex flex-col gap-2 slide-up">
      <h3 className="text-2xl font-semibold mb-2">Lilac Template</h3>
      <p>123 Example Road</p>
      <p>Minneapolis, MN</p>
      <a href="mailto:email@example.com" className="underline mt-2">email@example.com</a>
      <a href="tel:+15555555555" className="underline">(555) 555-5555</a>
    </div>

    {/* Hours */}
    <div className="flex flex-col gap-2 slide-up delay-100">
      <h3 className="text-2xl font-semibold mb-2">Hours</h3>
      <p>Monday – Friday</p>
      <p>10am – 6pm</p>
    </div>

    {/* Links */}
    <div className="flex flex-col gap-2 slide-up delay-200">
      <h3 className="text-2xl font-semibold mb-2">Find</h3>
      <a href="#" className="underline">Home</a>
      <a href="#" className="underline">Contact</a>
      <a href="#" className="underline">Blog</a>
    </div>
  </div>

  {/* Footer Bottom */}
  <div className="bg-[#E5E2DA] text-center py-4 text-sm slide-up delay-300">
    <div className="flex flex-col gap-1">
      <div>
        <a href="#" className="underline mx-1">Privacy & Cookies Policy</a>
        <a href="#" className="underline mx-1">Good Faith Estimate</a>
        <a href="#" className="underline mx-1">Website Terms & Conditions</a>
        <a href="#" className="underline mx-1">Disclaimer</a>
      </div>
      <div>
        Website Template Credits: <a href="#" className="underline">Go Bloom Creative</a>
      </div>
      <div>All Rights Reserved © 2024 Your Business Name Here, LLC.</div>
    </div>
  </div>
</footer>

    </div>
    
  );
};

export default Hero;
