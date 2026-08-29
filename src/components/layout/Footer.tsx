import React from 'react';
import { useApp } from '../../context/AppContext';

export const Footer: React.FC = () => {
  const { navigate } = useApp();

  return (
    <footer className="bg-[#EFEDE8] border-t border-[#E3E0D9] mt-20 pt-14 pb-24 lg:pb-14 text-[#6B6A66]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 pb-12 border-b border-[#E3E0D9]">
          {/* Brand Col */}
          <div className="col-span-2 space-y-3">
            <div className="flex items-center gap-1">
              <span className="font-extrabold text-xl tracking-tighter text-[#181817]">
                MANHWAS
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#D95743] mb-1 inline-block" />
            </div>
            <p className="text-xs text-[#6B6A66] max-w-sm leading-relaxed">
              A premium digital comic discovery and reading destination. Curated serializations, daily chapter updates, and distraction-free reader architecture.
            </p>
          </div>

          {/* Navigation Col */}
          <div className="space-y-2.5">
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#181817]">
              Discovery
            </h4>
            <ul className="space-y-1.5 text-xs">
              <li>
                <button
                  onClick={() => navigate('/browse')}
                  className="hover:text-[#181817] transition-colors cursor-pointer"
                >
                  All Series
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/latest')}
                  className="hover:text-[#181817] transition-colors cursor-pointer"
                >
                  Latest Updates
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/popular')}
                  className="hover:text-[#181817] transition-colors cursor-pointer"
                >
                  Popular This Week
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/rankings')}
                  className="hover:text-[#181817] transition-colors cursor-pointer"
                >
                  Leaderboards
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/genres')}
                  className="hover:text-[#181817] transition-colors cursor-pointer"
                >
                  Genre Index
                </button>
              </li>
            </ul>
          </div>

          {/* Reader & Library */}
          <div className="space-y-2.5">
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#181817]">
              Platform
            </h4>
            <ul className="space-y-1.5 text-xs">
              <li>
                <button
                  onClick={() => navigate('/library')}
                  className="hover:text-[#181817] transition-colors cursor-pointer"
                >
                  My Library
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/account')}
                  className="hover:text-[#181817] transition-colors cursor-pointer"
                >
                  Reader Settings
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/admin')}
                  className="hover:text-[#181817] transition-colors cursor-pointer"
                >
                  Admin Desk
                </button>
              </li>
            </ul>
          </div>

          {/* Legal & Policy */}
          <div className="space-y-2.5">
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#181817]">
              Publishing
            </h4>
            <ul className="space-y-1.5 text-xs">
              <li className="hover:text-[#181817] cursor-pointer">Licensing Rights</li>
              <li className="hover:text-[#181817] cursor-pointer">Creator Submissions</li>
              <li className="hover:text-[#181817] cursor-pointer">DMCA & Copyright</li>
              <li className="hover:text-[#181817] cursor-pointer">Privacy Policy</li>
              <li className="hover:text-[#181817] cursor-pointer">Terms of Service</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-[#92908A]">
          <p>© {new Date().getFullYear()} MANHWAS. All rights reserved. Serialized for digital reading.</p>
        </div>
      </div>
    </footer>
  );
};
