import { useEffect, useRef, useState } from "react";
import {
  Smartphone,
  MapPin,
  Star,
  ShieldCheck,
  ChevronRight,
  LayoutDashboard,
  Hexagon,
  Triangle,
  Navigation,
  MessageSquare,
  X,
  Play,
  Mail,
  Cpu,
  BrainCircuit,
  LineChart,
  
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import founder1Img from "../assets/Dharani.jpeg";
import founder2Img from "../assets/Kripa.jpeg";
import founder3Img from "../assets/Vaishnavi.jpeg";
import founder4Img from "../assets/shazeb.png";

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  // Slider State for Phone
  const [currentSlide, setCurrentSlide] = useState(0);

  // Modal State for Founders
  const [selectedFounder, setSelectedFounder] = useState(null);

  const heroTextRef = useRef(null);
  const heroBgRef = useRef(null);
  const statsRef = useRef(null);
  const phoneContainerRef = useRef(null);
  const phoneRef = useRef(null);
  const featureCardsRef = useRef([]);
  const corporateCardsRef = useRef([]);
  const futureCardsRef = useRef([]);
  const sectionHeadersRef = useRef([]);

  // Magnetic Button Refs
  const btn1Ref = useRef(null);
  const btn2Ref = useRef(null);

  // Sliding Screens Data
  // Sliding Screens Data (Upgraded to 6 Screens with Photos)
  const appScreens = [
    {
      title: "Nearby Loo",
      icon: <MapPin className="w-5 h-5" />,
      image: "https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=800&auto=format&fit=crop", // Map View Photo
      facility: "Public Facility 01",
      distance: "1.2 km • Paid (₹5)",
      status: "OPEN",
      desc: "Instant turn-by-turn navigation to the nearest clean facility."
    },
    {
      title: "Verified Hygiene",
      icon: <ShieldCheck className="w-5 h-5" />,
      image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=800&auto=format&fit=crop", // Clean Washroom Photo
      facility: "Metro Station Restroom",
      distance: "0.8 km • Free",
      status: "CLEANED",
      desc: "Real-time hygiene tracking and crowd-sourced quality control."
    },
    {
      title: "Community Ratings",
      icon: <Star className="w-5 h-5" />,
      image: "https://images.unsplash.com/photo-1516382772782-b7eaf591e600?q=80&w=800&auto=format&fit=crop", // Rating/Review Vibe Photo
      facility: "City Mall Washroom",
      distance: "2.5 km • Free",
      status: "4.8 ★",
      desc: "Read reviews and help maintain high standards for everyone."
    },
    {
      title: "Accessibility Info",
      icon: <LayoutDashboard className="w-5 h-5" />,
      image: "https://images.unsplash.com/photo-1506540608552-e9cc4ea84307?q=80&w=800&auto=format&fit=crop", // Wheelchair/Accessible Photo
      facility: "Central Park Restroom",
      distance: "1.5 km • Free",
      status: "WHEELCHAIR ACCESSIBLE",
      desc: "Find facilities equipped with ramps and baby changing stations."
    },
    {
      title: "Emergency SOS",
      icon: <MessageSquare className="w-5 h-5" />,
      image: "https://images.unsplash.com/photo-1584820927500-112999e52de8?q=80&w=800&auto=format&fit=crop", // Alert/Safety Photo
      facility: "Highway Stop 42",
      distance: "5.0 km • Paid (₹10)",
      status: "SAFE ZONE",
      desc: "One-tap emergency alerts to ensure safety for women and night travelers."
    },
    {
      title: "AI Hygiene Scanner",
      icon: <Hexagon className="w-5 h-5" />,
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop", // Tech/AI Scan Photo
      facility: "Smart Toilet Model",
      distance: "3.2 km • Free",
      status: "AI VERIFIED",
      desc: "Upload photos to instantly calculate a crowdsourced hygiene score."
    }
  ];

  // Founders Data
  const founders = [
    {
      id: 1,
      name: "Dharani Shankar Mudliyar",
      role: "Founder & CEO",
      image: founder1Img, // <-- Dharani ki photo
      bio: "Passionate about leveraging technology to solve real-world problems. Developing The Loo App to ensure clean, accessible, and safe sanitation facilities. Focused on building robust project logic, seamless user experiences, and integrating AI for predictive analytics and hygiene tracking.",
      email: "mailto:mudaliyardharani142004@gmail.com",
      instagram: "https://www.instagram.com/_.dharaniii.m._?igsh=ZXQyaTVibGduNXhh",
      linkedin: "Linkedin: https://www.linkedin.com/in/dharani-shankar-mudaliyar?utm_source=share_via&utm_content=profile&utm_medium=member_android"
    },
    {
      id: 2,
      name: "Kripa Borade",
      role: "Co-Founder & Operations Head",
      image: founder2Img, // <-- Kripa ki photo (tumhara founder2Img)
      bio: "Operations Lead | Logistics & Partnerships\n\nI am passionate about creating efficient systems that connect people with essential services. As the Operations Head of The Loo App, I focus on building strong partnerships with local authorities and sanitation providers to ensure our users have access to clean and safe facilities. I thrive on optimizing logistics and streamlining operations to make a real impact on public health and hygiene.",
      email: "mailto:kriputriveni05@gmail.com",
      // instagram: "https://instagram.com/shazeb",
      // linkedin: "https://linkedin.com/in/shazeb"
    },
    {
      id: 3,
      name: "Vaishnavi Jaiswal",
      role: "Lead Developer & UI/UX Designer",
      image: founder3Img, // <-- Vaishnavi ki photo (tumhara founder3Img)
      bio: "Lead Developer | MERN Stack Enthusiast\n\nI am a passionate and curious developer who enjoys building solutions that solve real-world problems. As the Lead Developer of The Loo App, I am working on creating a platform that improves access to clean, safe, and accessible sanitation facilities.\n\nI focus on developing scalable applications, writing efficient backend logic, and designing smooth user experiences.",
      email: "mailto:vaishnavi@example.com",
      instagram: "https://instagram.com/vaishnavi",
      linkedin: "https://linkedin.com/in/vaishnavi"
    },
    {
      id: 4,
      name: "Shazeb",
      role: "Lead Backend Developer",
      image: founder4Img, // <-- Shazeb ki photo (tumhara founder4Img)
      bio: "Backend Developer | Python & OOP Specialist\n\nI am a Computer Science student passionate about building robust, scalable architectures. As the backend engine behind The Loo App, I specialize in Python and Object-Oriented Programming to design secure APIs and efficient database logic. I love solving complex data challenges to ensure our platform runs flawlessly for every user.",
      email: "mailto:shazeb@example.com",
      instagram: "https://instagram.com/shazeb",
      linkedin: "https://linkedin.com/in/shazeb"
    },
  ];

  useEffect(() => {
    // 1. HERO PARALLAX & ENTRANCE
    gsap.fromTo(
      heroTextRef.current.children,
      { opacity: 0, y: 50, scale: 0.9 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1,
        stagger: 0.2,
        ease: "back.out(1.5)",
      },
    );

    gsap.to(heroBgRef.current, {
      yPercent: 30,
      ease: "none",
      scrollTrigger: {
        trigger: heroBgRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });

    // 2. STATS POP-UP ON SCROLL
    gsap.fromTo(
      statsRef.current.children,
      { opacity: 0, y: 40, scale: 0.8 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        stagger: 0.15,
        ease: "elastic.out(1, 0.7)",
        scrollTrigger: {
          trigger: statsRef.current,
          start: "top 85%",
        },
      },
    );

    // 3. FLOATING PHONE & 3D TILT EFFECT
    gsap.to(phoneRef.current, {
      y: "-=25",
      rotationZ: 1,
      duration: 3,
      yoyo: true,
      repeat: -1,
      ease: "sine.inOut",
    });

    featureCardsRef.current.forEach((card, index) => {
      const isLeft = index % 2 === 0;
      gsap.fromTo(
        card,
        { opacity: 0, x: isLeft ? -80 : 80, rotationY: isLeft ? -45 : 45 },
        {
          opacity: 1,
          x: 0,
          rotationY: 0,
          duration: 1.2,
          ease: "power4.out",
          scrollTrigger: {
            trigger: phoneContainerRef.current,
            start: "top 60%",
          },
        },
      );
    });

    // 4. FUTURE INNOVATIONS STAGGER
    gsap.fromTo(
      futureCardsRef.current,
      { opacity: 0, y: 60, scale: 0.9 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: futureCardsRef.current[0],
          start: "top 80%",
        },
      },
    );

    // 5. CORPORATE CARDS STAGGER
    gsap.fromTo(
      corporateCardsRef.current,
      { opacity: 0, y: 50, rotationX: -20 },
      {
        opacity: 1,
        y: 0,
        rotationX: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "back.out(1.2)",
        scrollTrigger: {
          trigger: corporateCardsRef.current[0],
          start: "top 85%",
        },
      },
    );

    // 6. SECTION HEADERS REVEAL
    sectionHeadersRef.current.forEach((header) => {
      gsap.fromTo(header,
        { opacity: 0, y: 40, clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)" },
        { opacity: 1, y: 0, clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)", duration: 1, ease: "power4.out", scrollTrigger: { trigger: header, start: "top 85%" } }
      );
    });

    // 7. SLIDER AUTO-PLAY INTERVAL
    const slideInterval = setInterval(() => {
      setCurrentSlide((prev) => (prev === appScreens.length - 1 ? 0 : prev + 1));
    }, 3500);

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
      clearInterval(slideInterval);
    };
  }, [appScreens.length]);

  // Magnetic Button Effect Logic
  const handleMagneticMove = (e, ref) => {
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const x = clientX - (left + width / 2);
    const y = clientY - (top + height / 2);
    gsap.to(ref.current, { x: x * 0.3, y: y * 0.3, duration: 0.5, ease: "power3.out" });
  };

  const handleMagneticLeave = (ref) => {
    gsap.to(ref.current, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.3)" });
  };

  // 3D Tilt Logic for Phone
  const handlePhoneMouseMove = (e) => {
    if (!phoneRef.current) return;
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    const xAxis = (innerWidth / 2 - clientX) / 25;
    const yAxis = (innerHeight / 2 - clientY) / 25;
    gsap.to(phoneRef.current, { rotationY: -xAxis, rotationX: yAxis, ease: "power2.out", transformPerspective: 1000, transformOrigin: "center center" });
  };

  const handlePhoneMouseLeave = () => {
    gsap.to(phoneRef.current, { rotationY: 0, rotationX: 0, ease: "power3.out", duration: 1 });
  };

  return (
    <div className="font-sans text-slate-900 bg-slate-50 overflow-x-hidden">

      {/* 1. HERO SECTION */}
      <section className="relative h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden perspective-[1000px]">
        {/* Parallax Map Background */}
        <div
          ref={heroBgRef}
          className="absolute inset-0 top-[-20%] h-[140%] w-full bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop')] bg-cover bg-center z-0"
        ></div>
        {/* Deep Blue Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-blue-950/95 via-cyan-950/85 to-slate-950/95 z-0"></div>

        {/* Floating Background Shapes */}
        <Hexagon className="absolute top-[20%] left-[10%] text-cyan-400/10 w-40 h-40 animate-[spin_12s_linear_infinite] z-0" />
        <Triangle className="absolute bottom-[20%] right-[10%] text-blue-400/10 w-48 h-48 animate-[spin_18s_linear_infinite_reverse] z-0" />

        {/* Center Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/20 rounded-full blur-[120px] z-0 pointer-events-none"></div>

        <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center" ref={heroTextRef}>
          <div className="bg-gradient-to-br from-cyan-400 to-blue-600 p-5 rounded-3xl mb-8 shadow-[0_0_50px_rgba(6,182,212,0.5)] transform rotate-3 hover:rotate-0 transition-transform cursor-pointer">
            <MapPin className="text-white w-14 h-14 -rotate-3 hover:rotate-0 transition-transform" />
          </div>

          {/* <div className="inline-block border border-cyan-400/30 bg-cyan-500/10 backdrop-blur-sm px-4 py-1.5 rounded-full mb-6">
            <span className="text-sm font-bold tracking-widest text-cyan-300 uppercase">Currently in Development</span>
          </div> */}

          <h1 className="text-6xl md:text-8xl font-black text-white tracking-tight mb-4 drop-shadow-2xl leading-tight">
            The Loo App
          </h1>
          <p className="text-xl md:text-3xl text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-300 font-extrabold mb-4 tracking-wide uppercase drop-shadow-md">
            India's #1 Public Sanitation Finder
          </p>
          <p className="text-lg text-slate-300 mb-12 max-w-2xl mx-auto font-medium leading-relaxed">
            Experience clean, safe, and easy restroom locating with interactive navigation, community reviews, and safety features.
          </p>

          <div className="flex flex-wrap justify-center gap-6">
            {/* Magnetic Button 1 */}
            <div
              ref={btn1Ref}
              onMouseMove={(e) => handleMagneticMove(e, btn1Ref)}
              onMouseLeave={() => handleMagneticLeave(btn1Ref)}
              className="p-4 -m-4" // Padding to increase magnetic catch area
            >
              <button className="group relative flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/20 hover:bg-cyan-500 hover:border-cyan-400 hover:shadow-[0_0_40px_rgba(6,182,212,0.6)] text-white px-8 py-4 rounded-2xl transition-all duration-300 transform">
                <Play className="w-6 h-6 group-hover:scale-110 transition-transform fill-white" />
                <div className="text-left">
                  <div className="text-[10px] text-cyan-100 leading-none font-bold tracking-widest uppercase">
                    Join Waitlist
                  </div>
                  <div className="text-base font-black leading-tight">
                    Google Play
                  </div>
                </div>
              </button>
            </div>

            {/* Magnetic Button 2 */}
            <div
              ref={btn2Ref}
              onMouseMove={(e) => handleMagneticMove(e, btn2Ref)}
              onMouseLeave={() => handleMagneticLeave(btn2Ref)}
              className="p-4 -m-4"
            >
              <button className="group relative flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/20 hover:bg-blue-600 hover:border-blue-400 hover:shadow-[0_0_40px_rgba(37,99,235,0.6)] text-white px-8 py-4 rounded-2xl transition-all duration-300 transform">
                <Smartphone className="w-6 h-6 group-hover:scale-110 transition-transform" />
                <div className="text-left">
                  <div className="text-[10px] text-blue-100 leading-none font-bold tracking-widest uppercase">
                    Coming soon to
                  </div>
                  <div className="text-base font-black leading-tight">
                    App Store
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. STATS SECTION */}
      <section className="relative z-20 -mt-16 mx-4 md:mx-auto max-w-5xl">
        <div
          ref={statsRef}
          className="bg-white/90 backdrop-blur-xl border border-white shadow-[0_20px_50px_rgba(0,0,0,0.1)] rounded-[2.5rem] flex flex-wrap justify-center gap-12 md:gap-24 p-12"
        >
          <div className="text-center group cursor-pointer">
            <h3 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-br from-cyan-500 to-blue-600 transition-transform group-hover:scale-110 group-hover:-translate-y-2 duration-300">
              50k+
            </h3>
            <p className="text-sm font-black text-slate-400 uppercase tracking-[0.2em] mt-3">
              Toilets Mapped
            </p>
          </div>
          <div className="text-center group cursor-pointer">
            <h3 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-br from-cyan-500 to-blue-600 transition-transform group-hover:scale-110 group-hover:-translate-y-2 duration-300">
              120+
            </h3>
            <p className="text-sm font-black text-slate-400 uppercase tracking-[0.2em] mt-3">
              Cities Covered
            </p>
          </div>
          <div className="text-center group cursor-pointer">
            <h3 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-br from-cyan-500 to-blue-600 transition-transform group-hover:scale-110 group-hover:-translate-y-2 duration-300">
              Beta
            </h3>
            <p className="text-sm font-black text-slate-400 uppercase tracking-[0.2em] mt-3">
              Testing Phase
            </p>
          </div>
        </div>
      </section>

      {/* 3. NEW SECTION: FUTURE INNOVATIONS (App Future Add-ons) */}
      <section className="py-32 bg-slate-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20"></div>
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-cyan-600/20 rounded-full blur-[150px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[150px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-20" ref={el => sectionHeadersRef.current[0] = el}>
            <div className="inline-block border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 rounded-full mb-4">
              <span className="text-xs font-bold tracking-widest text-cyan-400 uppercase">Roadmap</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-black mb-6 tracking-tight">Future of Sanitation</h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg font-medium">We aren't just building a map. We are building a smart, data-driven ecosystem for the future.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "AI Hygiene Rating",
                desc: "Upload photos and our AI model instantly provides a crowdsourced hygiene quality score.",
                icon: <BrainCircuit />,
                color: "cyan"
              },
              {
                title: "IoT Sensors",
                desc: "Partner facilities equipped with smart sensors that automatically send cleaning alerts.",
                icon: <Cpu />,
                color: "blue"
              },
              {
                title: "Predictive Analytics",
                desc: "Using big data to understand crowd density and hygiene trends for better resource management.",
                icon: <LineChart />,
                color: "indigo"
              }
            ].map((feature, idx) => (
              <div
                key={idx}
                ref={el => futureCardsRef.current[idx] = el}
                className="group relative p-8 rounded-[2rem] bg-slate-900/50 border border-slate-800 hover:bg-slate-800 transition-all duration-500 overflow-hidden"
              >
                <div className={`absolute inset-0 bg-gradient-to-br from-${feature.color}-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                <div className={`w-16 h-16 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center text-${feature.color}-400 mb-6 group-hover:scale-110 transition-transform duration-500 shadow-lg`}>
                  <div className="w-8 h-8">{feature.icon}</div>
                </div>
                <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                <p className="text-slate-400 leading-relaxed font-medium">{feature.desc}</p>

                <div className="mt-8 inline-block px-3 py-1 bg-slate-950 border border-slate-800 rounded-lg">
                  <span className={`text-[10px] font-bold text-${feature.color}-400 uppercase tracking-widest`}>Coming Soon</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE 3D APP FEATURES WITH SLIDER */}
      <section
        className="py-32 bg-gradient-to-b from-white to-cyan-50 text-center px-4 overflow-hidden relative"
        onMouseMove={handlePhoneMouseMove}
        onMouseLeave={handlePhoneMouseLeave}
        ref={phoneContainerRef}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-tr from-cyan-200/40 to-blue-300/40 rounded-full blur-[100px] pointer-events-none"></div>

        <div ref={el => sectionHeadersRef.current[1] = el}>
          <h2 className="text-5xl md:text-6xl font-black text-slate-900 mb-6 drop-shadow-sm relative z-10 tracking-tight">
            Inside the App
          </h2>
          <p className="text-slate-500 max-w-lg mx-auto mb-20 text-lg font-medium relative z-10">
            Experience seamless navigation, verified hygiene levels, and smart community features.
          </p>
        </div>

        <div className="max-w-6xl mx-auto relative flex justify-center items-center perspective-[1500px]">
          {/* Feature Grid Around Phone */}
          <div className="hidden lg:flex absolute inset-0 justify-between items-center px-8 pointer-events-none z-20">
            <div className="space-y-16">
              <div
                ref={(el) => (featureCardsRef.current[0] = el)}
                className="bg-white/90 backdrop-blur-sm p-5 rounded-2xl shadow-[0_15px_40px_rgba(0,0,0,0.1)] flex items-center gap-4 pointer-events-auto transform hover:scale-110 transition-transform cursor-pointer border border-green-100"
              >
                <div className="bg-gradient-to-br from-green-400 to-emerald-600 p-4 rounded-xl text-white shadow-lg shadow-green-200">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div className="text-left">
                  <p className="font-bold text-slate-800 text-lg">Verified Clean</p>
                  <p className="text-xs text-slate-500 font-medium tracking-wide uppercase mt-1">Checked daily</p>
                </div>
              </div>
              <div
                ref={(el) => (featureCardsRef.current[1] = el)}
                className="bg-white/90 backdrop-blur-sm p-5 rounded-2xl shadow-[0_15px_40px_rgba(0,0,0,0.1)] flex items-center gap-4 pointer-events-auto transform hover:scale-110 transition-transform cursor-pointer border border-blue-100 ml-12"
              >
                <div className="bg-gradient-to-br from-blue-400 to-indigo-600 p-4 rounded-xl text-white shadow-lg shadow-blue-200">
                  <Navigation className="w-6 h-6" />
                </div>
                <div className="text-left">
                  <p className="font-bold text-slate-800 text-lg">Turn-by-Turn Nav</p>
                  <p className="text-xs text-slate-500 font-medium tracking-wide uppercase mt-1">Live GPS tracking</p>
                </div>
              </div>
            </div>
            <div className="space-y-16">
              <div
                ref={(el) => (featureCardsRef.current[2] = el)}
                className="bg-white/90 backdrop-blur-sm p-5 rounded-2xl shadow-[0_15px_40px_rgba(0,0,0,0.1)] flex items-center gap-4 pointer-events-auto transform hover:scale-110 transition-transform cursor-pointer border border-yellow-100 mr-12"
              >
                <div className="bg-gradient-to-br from-yellow-400 to-orange-500 p-4 rounded-xl text-white shadow-lg shadow-yellow-200">
                  <Star className="w-6 h-6" />
                </div>
                <div className="text-left">
                  <p className="font-bold text-slate-800 text-lg">Community Ratings</p>
                  <p className="text-xs text-slate-500 font-medium tracking-wide uppercase mt-1">Trusted reviews</p>
                </div>
              </div>
              <div
                ref={(el) => (featureCardsRef.current[3] = el)}
                className="bg-white/90 backdrop-blur-sm p-5 rounded-2xl shadow-[0_15px_40px_rgba(0,0,0,0.1)] flex items-center gap-4 pointer-events-auto transform hover:scale-110 transition-transform cursor-pointer border border-rose-100"
              >
                <div className="bg-gradient-to-br from-rose-400 to-red-600 p-4 rounded-xl text-white shadow-lg shadow-rose-200">
                  <MessageSquare className="w-6 h-6" />
                </div>
                <div className="text-left">
                  <p className="font-bold text-slate-800 text-lg">Emergency SOS</p>
                  <p className="text-xs text-slate-500 font-medium tracking-wide uppercase mt-1">One-tap alerts</p>
                </div>
              </div>
            </div>
          </div>

          {/* Center 3D Phone Mockup WITH SLIDER */}
          <div
            ref={phoneRef}
            className="relative w-[340px] h-[680px] rounded-[3.5rem] border-[14px] border-slate-900 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.6)] z-10 preserve-3d cursor-grab active:cursor-grabbing bg-slate-900"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Phone Notch */}
            <div
              className="absolute top-0 inset-x-0 h-8 bg-slate-900 rounded-b-[1.5rem] w-1/2 mx-auto z-40"
              style={{ transform: "translateZ(1px)" }}
            ></div>

            {/* App Screen Container */}
            <div
              className="w-full h-full bg-slate-50 rounded-[2.5rem] overflow-hidden relative"
              style={{ transformStyle: "preserve-3d" }}
            >
              {appScreens.map((screen, idx) => (
                <div
                  key={idx}
                  className="absolute inset-0 flex flex-col transition-all duration-1000 ease-in-out"
                  style={{
                    opacity: currentSlide === idx ? 1 : 0,
                    transform: currentSlide === idx ? 'scale(1)' : 'scale(1.05)',
                    pointerEvents: currentSlide === idx ? 'auto' : 'none',
                    transformStyle: "preserve-3d"
                  }}
                >
                  {/* Top Header of the Fake App */}
                  <div className="bg-white p-5 pt-14 shadow-sm border-b border-slate-100 relative z-20" style={{ transform: "translateZ(15px)" }}>
                    <h3 className="font-black text-xl text-slate-800 mb-3 flex items-center gap-2">
                      {screen.title}
                    </h3>
                    <div className="w-full h-10 bg-slate-100 rounded-lg flex items-center px-4 text-slate-400 text-sm font-medium shadow-inner">
                      Search location...
                    </div>
                  </div>

                  {/* Body with Photo and Card */}
                  <div className="p-4 flex-1 bg-gradient-to-b from-slate-50 to-slate-100 flex flex-col justify-center relative z-10" style={{ transformStyle: "preserve-3d" }}>

                    {/* Main Popped-Out Card */}
                    <div className="bg-white p-4 rounded-[1.5rem] shadow-xl border border-slate-100 flex flex-col h-[350px]" style={{ transform: "translateZ(30px)" }}>

                      {/* NEW: Image Area inside the card */}
                      <div className="w-full h-32 rounded-xl mb-3 overflow-hidden bg-slate-200 relative shadow-inner">
                        <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-md p-1.5 rounded-lg text-blue-600 shadow-sm z-10">
                          {screen.icon}
                        </div>
                        <img src={screen.image} alt={screen.facility} className="w-full h-full object-cover" />
                      </div>

                      <div className="flex justify-between items-start mb-1">
                        <h4 className="font-black text-lg text-slate-800 truncate">{screen.facility}</h4>
                      </div>
                      <p className="text-xs text-slate-500 font-bold mb-3">{screen.distance}</p>

                      <p className="text-xs font-bold text-slate-700 mb-4 bg-slate-50 p-3 rounded-lg border border-slate-100 italic flex-1 overflow-hidden">
                        "{screen.desc}"
                      </p>

                      <button className="w-full bg-cyan-500 hover:bg-cyan-600 text-white text-xs py-3 rounded-xl font-black transition-colors shadow-lg shadow-cyan-500/30 uppercase tracking-wide mt-auto">
                        {screen.status} • View
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {/* Slider Progress Bar inside phone (Automatically adjusts for 6 slides) */}
              <div
                className="absolute bottom-6 left-6 right-6 z-30 flex gap-1.5"
                style={{ transform: "translateZ(20px)" }}
              >
                {appScreens.map((_, idx) => (
                  <div key={idx} className="h-1 flex-1 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-cyan-500 rounded-full transition-all duration-[3500ms] ease-linear"
                      style={{ width: currentSlide === idx ? '100%' : currentSlide > idx ? '100%' : '0%' }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FOUNDERS GALLERY SECTION */}
      <section className="py-32 bg-white px-4 relative overflow-hidden">
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-20" ref={el => sectionHeadersRef.current[2] = el}>
            <h2 className="text-5xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight">Meet the Team</h2>
            <p className="text-slate-500 text-xl font-medium max-w-2xl mx-auto">The core minds working tirelessly towards a cleaner, healthier, and smarter India.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {founders.map((founder) => (
              <div
                key={founder.id}
                onClick={() => setSelectedFounder(founder)}
                className="group bg-slate-50 rounded-[2.5rem] p-6 shadow-sm hover:shadow-2xl transition-all duration-500 cursor-pointer border border-slate-100 flex flex-col items-center text-center transform hover:-translate-y-2"
              >
                <div className="overflow-hidden rounded-[2rem] w-40 h-40 mb-6 relative">
                  <div className="absolute inset-0 bg-cyan-500 mix-blend-overlay opacity-0 group-hover:opacity-20 transition-opacity duration-500 z-10"></div>
                  <img
                    src={founder.image}
                    alt={founder.name}
                    className="w-full h-full object-cover shadow-inner group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-2">{founder.name}</h3>
                <p className="text-cyan-600 font-extrabold text-sm mb-6 uppercase tracking-wider">{founder.role}</p>
                <div className="mt-auto pt-6 border-t border-slate-200 w-full">
                  <p className="text-slate-400 text-xs font-black uppercase tracking-[0.2em] flex items-center justify-center gap-2 group-hover:text-cyan-500 transition-colors">
                    Read Full Bio <ChevronRight className="w-4 h-4" />
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOUNDER MODAL OVERLAY */}
      {selectedFounder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 perspective-[1000px]">
          <div
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-lg transition-opacity"
            onClick={() => setSelectedFounder(null)}
          ></div>

          <div className="relative bg-white w-full max-w-4xl rounded-[3rem] shadow-2xl overflow-hidden transform transition-all animate-in fade-in zoom-in duration-300 z-10 flex flex-col md:flex-row">
            <button
              onClick={() => setSelectedFounder(null)}
              className="absolute top-6 right-6 z-20 bg-slate-100 hover:bg-slate-200 p-3 rounded-full text-slate-800 transition-colors shadow-sm"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="w-full md:w-2/5 h-72 md:h-auto relative">
              <img
                src={selectedFounder.image}
                alt={selectedFounder.name}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent md:hidden flex items-end p-8"></div>
            </div>

            <div className="w-full md:w-3/5 p-10 md:p-16 bg-white flex flex-col justify-center">
              <h3 className="text-4xl md:text-5xl font-black text-slate-900 mb-3 tracking-tight">{selectedFounder.name}</h3>
              <p className="text-cyan-600 font-black text-sm tracking-[0.2em] uppercase mb-8">{selectedFounder.role}</p>
              <div className="w-16 h-2 bg-cyan-100 rounded-full mb-8">
                <div className="w-8 h-full bg-cyan-500 rounded-full"></div>
              </div>

              <p className="whitespace-pre-line text-slate-600 leading-relaxed font-medium mb-10 text-lg">
                {selectedFounder.bio}
              </p>

              {/* SOCIAL LINKS AREA */}
              <div className="flex gap-4">
                {/* Email Button */}
                {selectedFounder.email && (
                  <a href={selectedFounder.email} target="_blank" rel="noopener noreferrer" className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center hover:bg-cyan-50 hover:text-cyan-600 hover:border-cyan-200 transition-all shadow-sm group">
                    <Mail className="w-6 h-6 group-hover:scale-110 transition-transform" />
                  </a>
                )}

                {/* Instagram Button */}
                {selectedFounder.instagram && (
                  <a href={selectedFounder.instagram} target="_blank" rel="noopener noreferrer" className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center hover:bg-pink-50 hover:text-pink-600 hover:border-pink-200 transition-all shadow-sm group">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 group-hover:scale-110 transition-transform">
                      <rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect>
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line>
                    </svg>
                  </a>
                )}

                {/* LinkedIn Button */}
                {selectedFounder.linkedin && (
                  <a href={selectedFounder.linkedin} target="_blank" rel="noopener noreferrer" className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center hover:bg-blue-50 hover:text-blue-700 hover:border-blue-200 transition-all shadow-sm group">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 group-hover:scale-110 transition-transform">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                      <rect width="4" height="12" x="2" y="9"></rect>
                      <circle cx="4" cy="4" r="2"></circle>
                    </svg>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 6. THE CORPORATE SECTION (Hover-Tilt Cards) */}
      <section className="py-32 bg-slate-50 text-center relative overflow-hidden border-t border-slate-100">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03] z-0"></div>
        <div ref={el => sectionHeadersRef.current[3] = el}>
          <h2 className="text-6xl md:text-8xl font-black text-slate-900 tracking-tighter mb-4 relative z-10">
            loo inc.
          </h2>
          <p className="text-sm font-black text-cyan-500 uppercase tracking-[0.3em] mb-20 relative z-10">
            Powering India's Changing Lifestyles
          </p>
        </div>

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
          {[
            { title: "Loo Finder", desc: "Start finding clean, safe restrooms near you.", icon: <MapPin />, color: "rose" },
            { title: "Loo Review", desc: "Rate facilities and help maintain high standards.", icon: <Star />, color: "yellow" },
            { title: "Loo Safety", desc: "Integrated SOS tools for everyone's safety.", icon: <ShieldCheck />, color: "blue" },
            { title: "Loo Admin", desc: "Management portal for local authorities.", icon: <LayoutDashboard />, color: "cyan" },
          ].map((item, i) => (
            <div
              key={i}
              ref={(el) => (corporateCardsRef.current[i] = el)}
              className={`group bg-white rounded-[2rem] p-8 shadow-sm hover:shadow-2xl transition-all duration-500 border border-slate-100 transform hover:-translate-y-3 cursor-pointer`}
            >
              <div className={`w-20 h-20 bg-${item.color}-50 rounded-2xl flex items-center justify-center text-${item.color}-500 mb-8 mx-auto group-hover:scale-110 transition-transform duration-500 group-hover:bg-${item.color}-500 group-hover:text-white`}>
                <div className="w-10 h-10">{item.icon}</div>
              </div>
              <h3 className="text-2xl font-black text-slate-800 mb-3">{item.title}</h3>
              <p className="text-base text-slate-500 font-medium mb-8 leading-relaxed">{item.desc}</p>
              <a href="#" className={`text-${item.color}-500 font-black text-sm flex items-center justify-center gap-2 group-hover:gap-4 transition-all uppercase tracking-wider`}>
                Check it out <ChevronRight className="w-5 h-5" />
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* 7. DOWNLOAD CTA BANNER */}
      <section className="max-w-6xl mx-auto px-4 pb-32 mt-20">
        <div className="bg-slate-900 rounded-[3rem] p-12 md:p-20 flex flex-col md:flex-row items-center justify-between shadow-2xl relative overflow-hidden group">
          {/* Animated background glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/30 to-blue-600/30 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 blur-3xl"></div>

          <div className="mb-12 md:mb-0 text-center md:text-left relative z-10">
            <div className="inline-block border border-cyan-400/30 bg-cyan-500/20 px-4 py-1.5 rounded-full mb-6">
              <span className="text-xs font-bold tracking-widest text-cyan-300 uppercase">Beta Access</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-black text-white mb-6 leading-tight tracking-tight">
              Ready to find a<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
                clean loo?
              </span>
            </h2>
            <p className="text-slate-400 mb-10 text-xl font-medium">
              Join the waitlist and be the first to experience seamless sanitation.
            </p>
            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <button className="bg-white hover:bg-cyan-50 text-slate-900 px-8 py-4 rounded-2xl text-base font-black flex items-center gap-3 transition-transform hover:scale-105 shadow-xl">
                <Play className="w-6 h-6 fill-cyan-500 text-cyan-500" /> Play Store
              </button>
              <button className="bg-white hover:bg-cyan-50 text-slate-900 px-8 py-4 rounded-2xl text-base font-black flex items-center gap-3 transition-transform hover:scale-105 shadow-xl">
                <Smartphone className="w-6 h-6 text-blue-500" /> App Store
              </button>
            </div>
          </div>

          {/* 3D Floating QR Code Area */}
          <div className="bg-white p-6 rounded-[2rem] border border-slate-200 shadow-2xl flex flex-col items-center w-64 transform rotate-3 hover:rotate-0 transition-transform duration-500 relative z-10">
            <p className="text-sm font-black text-slate-800 mb-4 text-center uppercase tracking-[0.2em]">
              Scan to Join Beta
            </p>
            <div className="w-full aspect-square bg-[url('https://upload.wikimedia.org/wikipedia/commons/d/d0/QR_code_for_mobile_English_Wikipedia.svg')] bg-cover rounded-xl border border-slate-100"></div>
          </div>
        </div>
      </section>

      {/* FINAL BLACK FOOTER */}
      <footer className="bg-slate-950 text-white py-20 px-8 border-t-[8px] border-cyan-500">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 mb-20">
          <div>
            <h4 className="font-black mb-8 tracking-widest text-lg text-slate-100">LOO INC</h4>
            <ul className="space-y-4 text-slate-400 font-bold">
              <li className="hover:text-cyan-400 cursor-pointer transition-colors">Who We Are</li>
              <li className="hover:text-cyan-400 cursor-pointer transition-colors">Blog</li>
              <li className="hover:text-cyan-400 cursor-pointer transition-colors">Contact</li>
            </ul>
          </div>
          <div>
            <h4 className="font-black mb-8 tracking-widest text-lg text-slate-100">FOR AUTHORITIES</h4>
            <ul className="space-y-4 text-slate-400 font-bold">
              <li className="hover:text-cyan-400 cursor-pointer transition-colors">Partner With Us</li>
              <li className="hover:text-cyan-400 cursor-pointer transition-colors">Admin Portal</li>
            </ul>
          </div>
          <div>
            <h4 className="font-black mb-8 tracking-widest text-lg text-slate-100">LEARN MORE</h4>
            <ul className="space-y-4 text-slate-400 font-bold">
              <li className="hover:text-cyan-400 cursor-pointer transition-colors">Privacy Policy</li>
              <li className="hover:text-cyan-400 cursor-pointer transition-colors">Security</li>
              <li className="hover:text-cyan-400 cursor-pointer transition-colors">Terms of Service</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto border-t border-slate-800 pt-10 text-slate-500 text-xs font-bold uppercase tracking-wider text-center md:text-left flex flex-col md:flex-row justify-between items-center">
          <p className="mb-4 md:mb-0 max-w-2xl leading-relaxed">
            By continuing past this page, you agree to our Terms of Service, Cookie Policy, Privacy Policy and Content Policies. All trademarks are properties of their respective owners.
          </p>
          <p className="text-cyan-500 text-sm">2026 © Loo Inc. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}