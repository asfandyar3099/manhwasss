import React from 'react';
import { useApp } from '../context/AppContext';
import { User, BookOpen, Clock, Settings, Moon, Sun, Check, Bell, Shield } from 'lucide-react';

export const AccountPage: React.FC = () => {
  const { preferences, updatePreferences, showToast, navigate } = useApp();

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Profile Header */}
      <div className="p-5 sm:p-6 bg-white border border-[#E3E0D9] rounded-[3px] flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="flex items-center gap-4">
          <div className="w-13 h-13 rounded-[2px] bg-[#181817] text-[#F7F6F2] flex items-center justify-center font-bold text-lg font-mono">
            A
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold text-[#181817]">Reader Account</h1>
              <span className="px-1.5 py-0.2 text-[9px] font-mono font-bold uppercase tracking-wider bg-[#FBF0EE] text-[#D95743] rounded-[2px]">
                Active Subscriber
              </span>
            </div>
            <p className="text-xs text-[#6B6A66] mt-0.5">
              asfandyar5133@gmail.com · Member since Nov 2024
            </p>
          </div>
        </div>

        <button
          onClick={() => navigate('/admin')}
          className="inline-flex items-center gap-2 px-3 py-1.5 border border-[#E3E0D9] hover:border-[#181817] rounded-[2px] text-xs font-semibold uppercase tracking-wider text-[#181817] transition-colors self-start sm:self-auto cursor-pointer"
        >
          <Shield className="w-3.5 h-3.5 text-[#D95743]" />
          <span>Admin Portal</span>
        </button>
      </div>

      {/* Reading Statistics Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-3.5 bg-white border border-[#E3E0D9] rounded-[3px]">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#92908A]">
            Chapters Read
          </span>
          <p className="text-xl sm:text-2xl font-mono font-bold text-[#181817] mt-1">128</p>
          <p className="text-[11px] text-[#6B6A66] mt-0.5">+14 this week</p>
        </div>

        <div className="p-3.5 bg-white border border-[#E3E0D9] rounded-[3px]">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#92908A]">
            Reading Hours
          </span>
          <p className="text-xl sm:text-2xl font-mono font-bold text-[#181817] mt-1">36.4</p>
          <p className="text-[11px] text-[#6B6A66] mt-0.5">Avg 45m / day</p>
        </div>

        <div className="p-3.5 bg-white border border-[#E3E0D9] rounded-[3px]">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#92908A]">
            Library Titles
          </span>
          <p className="text-xl sm:text-2xl font-mono font-bold text-[#181817] mt-1">5</p>
          <p className="text-[11px] text-[#6B6A66] mt-0.5">Active titles</p>
        </div>

        <div className="p-3.5 bg-white border border-[#E3E0D9] rounded-[3px]">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#92908A]">
            Completed
          </span>
          <p className="text-xl sm:text-2xl font-mono font-bold text-[#181817] mt-1">3</p>
          <p className="text-[11px] text-[#6B6A66] mt-0.5">Full runs</p>
        </div>
      </div>

      {/* Reader Preferences & Controls */}
      <div className="p-5 bg-white border border-[#E3E0D9] rounded-[3px] space-y-5">
        <div className="flex items-center gap-2 pb-3 border-b border-[#E3E0D9]">
          <Settings className="w-4 h-4 text-[#D95743]" />
          <h2 className="text-base font-bold text-[#181817]">
            Reader Preferences
          </h2>
        </div>

        {/* Column Width */}
        <div className="space-y-2">
          <label className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#92908A]">
            Default Reader Width
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {(['compact', 'standard', 'wide', 'full'] as const).map((w) => (
              <button
                key={w}
                onClick={() => {
                  updatePreferences({ readerWidth: w });
                  showToast(`Reader width set to ${w}`);
                }}
                className={`py-2 px-3 text-xs font-mono font-semibold uppercase tracking-wider rounded-[2px] border transition-colors cursor-pointer ${
                  preferences.readerWidth === w
                    ? 'bg-[#181817] text-white border-[#181817]'
                    : 'bg-[#F7F6F2] text-[#6B6A66] border-[#E3E0D9] hover:border-[#181817]'
                }`}
              >
                {w}
              </button>
            ))}
          </div>
          <p className="text-[11px] text-[#92908A]">
            Standard (780px) is calibrated for high-resolution webtoon panels.
          </p>
        </div>

        {/* Theme Preference */}
        <div className="space-y-2 pt-2 border-t border-[#EFEDE8]">
          <label className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#92908A]">
            Reader Color Atmosphere
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <button
              onClick={() => {
                updatePreferences({ theme: 'dark' });
                showToast('Reader atmosphere set to Onyx Dark');
              }}
              className={`flex items-center justify-between p-3 rounded-[2px] border cursor-pointer ${
                preferences.theme === 'dark'
                  ? 'bg-[#181817] text-white border-[#181817]'
                  : 'bg-[#F7F6F2] text-[#6B6A66] border-[#E3E0D9]'
              }`}
            >
              <div className="flex items-center gap-2">
                <Moon className="w-4 h-4" />
                <span className="text-xs font-semibold">Onyx Dark (#101010)</span>
              </div>
              {preferences.theme === 'dark' && <Check className="w-4 h-4 text-[#D95743]" />}
            </button>

            <button
              onClick={() => {
                updatePreferences({ theme: 'light' });
                showToast('Reader atmosphere set to Editorial Light');
              }}
              className={`flex items-center justify-between p-3 rounded-[2px] border cursor-pointer ${
                preferences.theme === 'light'
                  ? 'bg-[#181817] text-white border-[#181817]'
                  : 'bg-[#F7F6F2] text-[#6B6A66] border-[#E3E0D9]'
              }`}
            >
              <div className="flex items-center gap-2">
                <Sun className="w-4 h-4" />
                <span className="text-xs font-semibold">Editorial Light</span>
              </div>
              {preferences.theme === 'light' && <Check className="w-4 h-4 text-[#D95743]" />}
            </button>
          </div>
        </div>

        {/* Notifications */}
        <div className="pt-2 border-t border-[#EFEDE8] flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-[#181817]">New Chapter Release Alerts</p>
            <p className="text-[11px] text-[#6B6A66]">
              Notify when bookmarked series drop new weekly chapters
            </p>
          </div>
          <input
            type="checkbox"
            defaultChecked
            className="w-4 h-4 accent-[#D95743] cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
};

