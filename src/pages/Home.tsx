import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Bot,
  GraduationCap,
  Landmark,
  Search,
  ShieldCheck,
  WalletCards,
} from 'lucide-react';
import { SearchBar } from '../components/SearchBar';

export const Home: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSlide, setActiveSlide] = useState(0);
  const navigate = useNavigate();

  const heroSlides = [
    {
      image: 'https://hindustaninsights.com/wp-content/uploads/2025/05/UP-Govt-Schemes-for-Students-Women-Families-in-2025-%E2%80%93-Check-Eligibility-Benefits-1024x683.webp',
      label: 'UP Govt schemes • Students • Women • Families',
    },
    {
      image: 'https://cdn.narendramodi.in/cmsuploads/0.98071800_1707825688_bijli.jpg',
      label: 'Digital India • Opportunity for all',
    },
    {
      image: 'https://tse4.mm.bing.net/th/id/OIP.3Nifa9B8zjM97Z1oJPWzWwHaE7?r=0&pid=Api&h=220&P=0',
      label: 'Government services • Made accessible',
    },
  ];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 7000);

    return () => window.clearInterval(timer);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/schemes?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <div className="bg-[#f4f8fc] pb-16 text-slate-900">
      <section
        className="relative min-h-[620px] overflow-hidden border-b border-blue-300/20 bg-[#071a38] bg-cover bg-center text-white sm:min-h-[680px]"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(4, 18, 48, 0.86) 0%, rgba(6, 35, 86, 0.58) 48%, rgba(4, 20, 52, 0.28) 100%), url('${heroSlides[activeSlide].image}')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          transition: 'background-image 500ms ease-in-out',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#071a38]/10 via-transparent to-[#071a38]/55" />

        <div className="absolute inset-x-4 bottom-5 z-20 flex items-center justify-between sm:inset-x-8">
          <button
            type="button"
            onClick={() => setActiveSlide((activeSlide - 1 + heroSlides.length) % heroSlides.length)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#071a38]/60 text-white backdrop-blur-md transition hover:scale-105 hover:bg-blue-500/70"
            aria-label="Previous hero slide"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="flex items-center gap-3 rounded-full border border-white/20 bg-[#071a38]/55 px-4 py-2 backdrop-blur-md">
            <span className="hidden text-[10px] font-bold uppercase tracking-[0.16em] text-sky-100 sm:inline">
              {heroSlides[activeSlide].label}
            </span>
            <div className="flex gap-1.5" role="tablist" aria-label="Hero slides">
              {heroSlides.map((slide, index) => (
                <button
                  key={slide.image}
                  type="button"
                  onClick={() => setActiveSlide(index)}
                  className={`h-2.5 rounded-full transition-all ${activeSlide === index ? 'w-8 bg-orange-300' : 'w-2.5 bg-white/55 hover:bg-white'}`}
                  aria-label={`Show hero slide ${index + 1}`}
                  aria-selected={activeSlide === index}
                  role="tab"
                />
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setActiveSlide((activeSlide + 1) % heroSlides.length)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#071a38]/60 text-white backdrop-blur-md transition hover:scale-105 hover:bg-blue-500/70"
            aria-label="Next hero slide"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 lg:px-8 lg:pb-20 lg:pt-16">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-sky-200/25 bg-white/10 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.2em] text-sky-100 backdrop-blur-sm">
            <Landmark className="h-4 w-4 text-orange-300" />
            <span>National Scheme Discovery Portal</span>
          </div>

          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="max-w-2xl space-y-8">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center overflow-hidden rounded-full bg-white ring-2 ring-white/20 shadow-[0_14px_25px_-18px_rgba(0,0,0,0.7)]">
                    <img
                      src="https://www.bing.com/th/id/OIP.v3wHRdXdi1Rc9obYeGYfWAHaMk?w=193&h=325&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=ImgAns&rm=2"
                      alt="NavaSetu logo"
                      className="h-9 w-9 sm:h-11 sm:w-11 object-contain"
                    />
                  </div>
                  <span className="text-4xl font-black tracking-tight text-white sm:text-5xl">Nava<span className="text-sky-300">Setu</span></span>
                </div>
                <h1 className="max-w-xl text-3xl font-black leading-tight text-white sm:text-4xl lg:text-5xl">
                  Discover <span className="bg-gradient-to-r from-sky-200 via-blue-300 to-orange-300 bg-clip-text text-transparent">benefits</span> made for you
                </h1>
                <p className="max-w-xl text-base text-sky-100 sm:text-lg">
                  Find government schemes, scholarships, and loans matched to your profile, with clear eligibility and application guidance.
                </p>
              </div>

              <form onSubmit={handleSearchSubmit} className="max-w-xl">
                <div className="flex items-center gap-2 rounded-2xl border border-white/20 bg-white/10 p-2 shadow-[0_18px_34px_-20px_rgba(0,0,0,0.7)] backdrop-blur-md">
                  <SearchBar
                    value={searchQuery}
                    onChange={setSearchQuery}
                    placeholder="Search schemes, scholarships, loans..."
                  />
                  <button
                    type="submit"
                    className="gradient-button inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-bold text-white"
                  >
                    <Search className="h-4 w-4" />
                    <span className="hidden sm:inline">Search</span>
                  </button>
                </div>
              </form>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link to="/register" className="gradient-button inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-bold text-white">
                  <ShieldCheck className="h-4 w-4 text-blue-700" />
                  Check eligibility
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/chatbot" className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm font-bold text-white hover:bg-white/20">
                  <Bot className="h-4 w-4 text-orange-300" />
                  Talk to AI
                </Link>
              </div>
            </div>

            <div className="relative flex justify-center lg:justify-end">
              <div className="glass-panel relative w-full max-w-md overflow-hidden rounded-[2rem] border-white/20 bg-[#081d3a]/65 p-5 shadow-[0_28px_55px_-30px_rgba(0,0,0,0.8)]">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-sky-200">NavaSetu AI match</p>
                    <h2 className="mt-1 text-xl font-black text-white">Your next opportunity</h2>
                  </div>
                  <div className="h-3 w-3 rounded-full bg-emerald-400 shadow-[0_0_16px_rgba(52,211,153,0.9)]" />
                </div>

                <div className="relative space-y-4 rounded-[1.5rem] border border-white/15 bg-[#0b2247]/70 p-4 backdrop-blur-sm">
                  <div className="flex items-end justify-between">
                    <span className="text-sm text-sky-100">Profile match score</span>
                    <span className="text-3xl font-black text-sky-300">92%</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-white/10">
                    <div className="h-full w-[92%] rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-orange-400" />
                  </div>

                  <div className="grid grid-cols-3 gap-3 text-center text-xs font-semibold text-sky-100">
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                      <div className="text-lg font-black text-white">500+</div>
                      <div className="mt-1 text-[10px] text-sky-100/80">Schemes</div>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                      <div className="text-lg font-black text-white">150+</div>
                      <div className="mt-1 text-[10px] text-sky-100/80">Scholarships</div>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                      <div className="text-lg font-black text-white">24/7</div>
                      <div className="mt-1 text-[10px] text-sky-100/80">Guidance</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            { icon: BookOpen, label: 'Verified schemes', value: '500+' },
            { icon: GraduationCap, label: 'Scholarships', value: '150+' },
            { icon: WalletCards, label: 'Loan support', value: '₹100Cr+' },
            { icon: ShieldCheck, label: 'Citizen access', value: '100%' },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="stat-card rounded-[1.5rem] p-5 text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-700 ring-1 ring-blue-100">
                <Icon className="h-5 w-5" />
              </div>
              <div className="text-3xl font-black text-slate-900">{value}</div>
              <div className="mt-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">{label}</div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
