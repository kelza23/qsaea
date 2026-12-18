import React from 'react';
import { PAPER_TITLE } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-slate-200 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-slate-600 mb-2 font-serif">
          {PAPER_TITLE}
        </p>
        <p className="text-slate-400 text-sm">
          Based on the <a href="https://doi.org/10.1109/TEVC.2025.3635778" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:text-indigo-800 transition-colors">paper by Cai and colleagues</a>, first available online in 2025 and published in the December 2026 issue of IEEE Transactions on Evolutionary Computation.
        </p>
      </div>
    </footer>
  );
};

export default Footer;