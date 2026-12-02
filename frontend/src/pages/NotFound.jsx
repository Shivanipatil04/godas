import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Sun } from 'lucide-react';
import { SEO } from '../components/SEO';

export function NotFound() {
  return (
    <>
      <SEO
        title="Page Not Found | Godas Business Corporation"
        description="The requested page could not be found on Godas Business Corporation."
        noindex={true}
      />

      <main className="font-sans bg-slate-50/60 py-20 px-4 sm:px-6 lg:px-8 overflow-x-hidden">
        <div className="max-w-xl mx-auto bg-white rounded-2xl border border-slate-200 shadow-xs p-8 sm:p-10 text-center space-y-5">
          <span className="inline-flex items-center text-xs font-bold uppercase tracking-widest text-[#14532D] bg-[#F4B400]/20 px-3.5 py-1.5 rounded-full border border-[#F4B400]/40">
            <Sun className="w-3.5 h-3.5 mr-1.5 text-[#16A34A]" />
            404 — Page Not Found
          </span>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#14532D]">
            We couldn&apos;t find that page
          </h1>

          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            The link may be outdated or the page may have moved. Return to our homepage or browse our solar dryer catalog.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row justify-center gap-3">
            <Link
              to="/"
              className="bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-bold py-3 px-5 rounded-xl shadow-xs transition-colors inline-flex items-center justify-center space-x-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </Link>
            <Link
              to="/products"
              className="bg-slate-100 hover:bg-slate-200 text-[#14532D] text-xs font-bold py-3 px-5 rounded-xl border border-slate-200 transition-colors inline-flex items-center justify-center"
            >
              View Products
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
