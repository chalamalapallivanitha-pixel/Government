import React from 'react';
import { ShieldCheck, Sparkles, ArrowRight, PhoneCall, FileCheck, Users, Bot, Landmark, HeartHandshake } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl space-y-6 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700 shadow-sm">
          <ShieldCheck className="h-5 w-5 text-blue-600" />
          <span>About NavaSetu</span>
        </div>

        <h1 className="text-4xl font-black tracking-tight text-slate-900 sm:text-6xl lg:text-7xl">
          NavaSetu
        </h1>

        <h2 className="text-xl font-bold text-slate-700 sm:text-2xl lg:text-3xl">
          Helping citizens access the right support with confidence
        </h2>

        <p className="mx-auto max-w-3xl text-lg leading-relaxed text-slate-600">
          NavaSetu is a citizen-first digital platform that helps students, farmers, and families discover eligible government schemes, scholarships, and loan support in a simple and transparent way.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <Landmark className="h-5 w-5" />
          </div>
          <h3 className="mb-2 text-base font-bold text-slate-900">What our app does</h3>
          <p className="text-sm leading-relaxed text-slate-600">
            NavaSetu helps users search government schemes, compare benefits, and understand eligibility rules in one place without navigating multiple official websites.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
            <HeartHandshake className="h-5 w-5" />
          </div>
          <h3 className="mb-2 text-base font-bold text-slate-900">Benefits for citizens</h3>
          <p className="text-sm leading-relaxed text-slate-600">
            It saves time, reduces confusion, improves awareness of welfare programs, and helps people apply for the schemes they are actually eligible for.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
            <Bot className="h-5 w-5" />
          </div>
          <h3 className="mb-2 text-base font-bold text-slate-900">AI-powered guidance</h3>
          <p className="text-sm leading-relaxed text-slate-600">
            The AI assistant provides guided support in English and Telugu, helping users understand scheme information, eligibility, and next steps more easily.
          </p>
        </div>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="mb-6 flex items-center gap-2 text-blue-600">
          <Sparkles className="h-5 w-5" />
          <h3 className="text-base font-bold uppercase tracking-[0.18em]">How it works</h3>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          <div className="rounded-2xl bg-slate-50 p-5">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">1</div>
            <h4 className="mb-2 text-sm font-bold text-slate-900">Create your profile</h4>
            <p className="text-sm leading-relaxed text-slate-600">Enter your basic details to help the system understand your education, profession, and eligibility context.</p>
          </div>

          <div className="rounded-2xl bg-slate-50 p-5">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">2</div>
            <h4 className="mb-2 text-sm font-bold text-slate-900">Explore schemes</h4>
            <p className="text-sm leading-relaxed text-slate-600">View scholarships, schemes, and loan support categories tailored to your profile and life stage.</p>
          </div>

          <div className="rounded-2xl bg-slate-50 p-5">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">3</div>
            <h4 className="mb-2 text-sm font-bold text-slate-900">Apply with guidance</h4>
            <p className="text-sm leading-relaxed text-slate-600">Use the app to understand steps, prepare documents, and apply through the relevant government portal or department channel.</p>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="mb-5 flex items-center gap-2 text-emerald-600">
            <FileCheck className="h-5 w-5" />
            <h3 className="text-base font-bold uppercase tracking-[0.18em]">How to apply</h3>
          </div>

          <div className="space-y-4 text-sm text-slate-600">
            <div className="flex gap-3">
              <span className="mt-1 flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-emerald-700">1</span>
              <p>Register or log in to your NavaSetu account.</p>
            </div>
            <div className="flex gap-3">
              <span className="mt-1 flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-emerald-700">2</span>
              <p>Complete your profile with basic citizen information.</p>
            </div>
            <div className="flex gap-3">
              <span className="mt-1 flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-emerald-700">3</span>
              <p>Browse eligible scholarships, schemes, or loan programs.</p>
            </div>
            <div className="flex gap-3">
              <span className="mt-1 flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-emerald-700">4</span>
              <p>Review the guidance, prepare required documents, and apply through the official government link.</p>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="mb-5 flex items-center gap-2 text-amber-600">
            <PhoneCall className="h-5 w-5" />
            <h3 className="text-base font-bold uppercase tracking-[0.18em]">Government support & contact</h3>
          </div>

          <div className="space-y-4 text-sm text-slate-600">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="font-semibold text-slate-800">Public support</p>
              <p className="mt-1">Use the official scheme helpline or district welfare office listed on the relevant government portal.</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="font-semibold text-slate-800">Common help channels</p>
              <p className="mt-1">Aadhaar support: 1947</p>
              <p>National public grievance / support helpline: 1556</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="font-semibold text-slate-800">Important note</p>
              <p className="mt-1">Official contact numbers can vary by state, department, and scheme, so users should always verify the latest helpline on the government portal before submitting personal details.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-3xl bg-gradient-to-r from-blue-700 to-indigo-700 p-8 text-white shadow-[0_24px_50px_-30px_rgba(37,99,235,0.9)]">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-100">NavaSetu mission</p>
            <h3 className="mt-2 text-2xl font-black">Make government support easier to discover and access.</h3>
          </div>
          <button className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-blue-700 transition hover:bg-blue-50">
            Explore schemes
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
