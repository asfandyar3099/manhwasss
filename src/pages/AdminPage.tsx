import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Genre, ManhwaSeries, SeriesStatus, ReleaseDay } from '../types';
import { GENRES_LIST } from '../data/manhwaData';
import {
  Shield,
  Layers,
  BookOpen,
  Users,
  Eye,
  Plus,
  Search,
  Trash2,
  Edit,
  CheckCircle,
  Clock,
  ArrowLeft,
  X,
} from 'lucide-react';

export const AdminPage: React.FC = () => {
  const { seriesList, addSeries, deleteSeries, navigate, showToast } = useApp();

  const [activeTab, setActiveTab] = useState<'overview' | 'series' | 'new-series' | 'chapters'>('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  // New series form state
  const [newTitle, setNewTitle] = useState('');
  const [newNativeTitle, setNewNativeTitle] = useState('');
  const [newAuthor, setNewAuthor] = useState('');
  const [newArtist, setNewArtist] = useState('');
  const [newGenres, setNewGenres] = useState<Genre[]>(['Action', 'Fantasy']);
  const [newStatus, setNewStatus] = useState<SeriesStatus>('Ongoing');
  const [newSchedule, setNewSchedule] = useState<ReleaseDay>('MON');
  const [newSynopsis, setNewSynopsis] = useState('');
  const [newCoverUrl, setNewCoverUrl] = useState('https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=800&q=80');

  const filteredSeries = seriesList.filter((s) => {
    const matchesSearch =
      s.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.author.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || s.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalChaptersCount = seriesList.reduce((acc, s) => acc + s.totalChapters, 0);

  const handleCreateSeries = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) {
      showToast('Title is required');
      return;
    }
    addSeries({
      title: newTitle.trim(),
      nativeTitle: newNativeTitle.trim(),
      author: newAuthor.trim() || 'Staff Writer',
      artist: newArtist.trim() || 'Studio Atelier',
      genres: newGenres,
      status: newStatus,
      releaseSchedule: newSchedule,
      synopsis: newSynopsis.trim() || 'Newly serialized manhwa release.',
      coverUrl: newCoverUrl,
      totalChapters: 1,
    });
    // Reset form & go to series list
    setNewTitle('');
    setNewNativeTitle('');
    setNewSynopsis('');
    setActiveTab('series');
  };

  const toggleGenreSelection = (genre: Genre) => {
    setNewGenres((prev) =>
      prev.includes(genre) ? prev.filter((g) => g !== genre) : [...prev, genre]
    );
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      {/* Admin Top Bar */}
      <div className="p-5 sm:p-6 bg-white border border-[#E3E0D9] rounded-[10px] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-[#181817] text-white rounded-xs">
              Desk
            </span>
            <h1 className="text-xl sm:text-2xl font-extrabold text-[#181817] tracking-tight">
              MANHWAS Editorial Administration
            </h1>
          </div>
          <p className="text-xs text-[#6B6A66] mt-1">
            Publishing catalog management, chapter serialization schedules, and reader metrics.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#E3E0D9] hover:border-[#181817] rounded-sm text-xs font-semibold text-[#181817] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Public Site</span>
          </button>

          <button
            onClick={() => setActiveTab('new-series')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#D95743] hover:bg-[#B94736] text-white rounded-sm text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New Series</span>
          </button>
        </div>
      </div>

      {/* Admin Navigation Tabs */}
      <div className="flex items-center gap-1 border-b border-[#E3E0D9] overflow-x-auto pb-0.5">
        {[
          { id: 'overview', label: 'Platform Overview' },
          { id: 'series', label: `Series Catalog (${seriesList.length})` },
          { id: 'chapters', label: `Published Chapters (${totalChaptersCount})` },
          { id: 'new-series', label: '+ Create Series' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-4 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer border-b-2 whitespace-nowrap ${
              activeTab === tab.id
                ? 'border-[#D95743] text-[#181817]'
                : 'border-transparent text-[#6B6A66] hover:text-[#181817]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Key Metric Blocks */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-4 bg-white border border-[#E3E0D9] rounded-[8px]">
              <div className="flex items-center justify-between text-[#92908A]">
                <span className="text-[11px] font-bold uppercase tracking-wider">Total Series</span>
                <Layers className="w-4 h-4" />
              </div>
              <p className="text-2xl font-black text-[#181817] mt-1">{seriesList.length}</p>
              <p className="text-[11px] text-[#6B6A66] mt-0.5">18 Ongoing · 6 Completed</p>
            </div>

            <div className="p-4 bg-white border border-[#E3E0D9] rounded-[8px]">
              <div className="flex items-center justify-between text-[#92908A]">
                <span className="text-[11px] font-bold uppercase tracking-wider">Total Chapters</span>
                <BookOpen className="w-4 h-4" />
              </div>
              <p className="text-2xl font-black text-[#181817] mt-1">{totalChaptersCount}</p>
              <p className="text-[11px] text-[#6B6A66] mt-0.5">99.4% translation parity</p>
            </div>

            <div className="p-4 bg-white border border-[#E3E0D9] rounded-[8px]">
              <div className="flex items-center justify-between text-[#92908A]">
                <span className="text-[11px] font-bold uppercase tracking-wider">Active Readers</span>
                <Users className="w-4 h-4" />
              </div>
              <p className="text-2xl font-black text-[#181817] mt-1">86.4K</p>
              <p className="text-[11px] text-emerald-600 font-medium mt-0.5">↑ 8.2% this week</p>
            </div>

            <div className="p-4 bg-white border border-[#E3E0D9] rounded-[8px]">
              <div className="flex items-center justify-between text-[#92908A]">
                <span className="text-[11px] font-bold uppercase tracking-wider">Monthly Views</span>
                <Eye className="w-4 h-4" />
              </div>
              <p className="text-2xl font-black text-[#181817] mt-1">1.42M</p>
              <p className="text-[11px] text-[#6B6A66] mt-0.5">Webtoon canvas reader</p>
            </div>
          </div>

          {/* Quick Recent Activity & Serialization Schedule */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Recent Drops */}
            <div className="p-5 bg-white border border-[#E3E0D9] rounded-[8px] space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#92908A]">
                Recent Serializations
              </h3>
              <div className="divide-y divide-[#EFEDE8]">
                {seriesList.slice(0, 5).map((s) => (
                  <div key={s.id} className="py-2.5 flex items-center justify-between text-xs">
                    <div>
                      <p className="font-semibold text-[#181817]">{s.title}</p>
                      <p className="text-[11px] text-[#6B6A66]">
                        Chapter {s.latestChapter} · {s.author}
                      </p>
                    </div>
                    <span className="text-[11px] text-[#92908A] font-mono">
                      {s.latestChapterDate}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Weekly Release Distribution */}
            <div className="p-5 bg-white border border-[#E3E0D9] rounded-[8px] space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#92908A]">
                Weekly Drop Schedule Distribution
              </h3>
              <div className="grid grid-cols-4 sm:grid-cols-7 gap-2 pt-2">
                {(['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'] as ReleaseDay[]).map((day) => {
                  const count = seriesList.filter((s) => s.releaseSchedule === day).length;
                  return (
                    <div key={day} className="p-2.5 bg-[#F7F6F2] border border-[#E3E0D9] rounded-sm text-center">
                      <span className="text-[10px] font-bold text-[#92908A] block">{day}</span>
                      <span className="text-base font-black text-[#181817] block mt-0.5">{count}</span>
                      <span className="text-[9px] text-[#6B6A66] block">drops</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: SERIES CATALOG TABLE */}
      {activeTab === 'series' && (
        <div className="space-y-4">
          {/* Search & Filter Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 bg-white border border-[#E3E0D9] rounded-[8px]">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-3.5 h-3.5 text-[#92908A] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search series or author..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 text-xs bg-[#F7F6F2] border border-[#E3E0D9] rounded-xs text-[#181817]"
              />
            </div>

            <div className="flex items-center gap-2 text-xs">
              <span className="text-[#92908A] font-medium">Status:</span>
              {(['All', 'Ongoing', 'Completed'] as const).map((st) => (
                <button
                  key={st}
                  onClick={() => setStatusFilter(st)}
                  className={`px-2.5 py-1 rounded-xs font-semibold transition-colors cursor-pointer ${
                    statusFilter === st
                      ? 'bg-[#181817] text-white'
                      : 'text-[#6B6A66] hover:text-[#181817]'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          {/* Series Table */}
          <div className="bg-white border border-[#E3E0D9] rounded-[8px] overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F7F6F2] border-b border-[#E3E0D9] text-[11px] font-bold uppercase tracking-wider text-[#6B6A66]">
                <tr>
                  <th className="p-3">Series Title</th>
                  <th className="p-3">Genres</th>
                  <th className="p-3">Schedule</th>
                  <th className="p-3">Chapters</th>
                  <th className="p-3">Rating</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFEDE8]">
                {filteredSeries.map((series) => (
                  <tr key={series.id} className="hover:bg-[#FBFBFA]">
                    <td className="p-3">
                      <div className="flex items-center gap-2.5">
                        <img
                          src={series.coverUrl}
                          alt=""
                          className="w-8 h-11 object-cover rounded-[2px] bg-[#EFEDE8]"
                        />
                        <div>
                          <p className="font-bold text-[#181817]">{series.title}</p>
                          <p className="text-[11px] text-[#92908A]">{series.author}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-3 text-[#6B6A66]">{series.genres.slice(0, 2).join(', ')}</td>
                    <td className="p-3 font-mono">{series.releaseSchedule}</td>
                    <td className="p-3 font-semibold">{series.totalChapters}</td>
                    <td className="p-3 font-semibold">★ {series.rating.toFixed(2)}</td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded-xs text-[10px] font-bold uppercase ${
                        series.status === 'Completed' ? 'bg-[#181817] text-white' : 'bg-[#EFEDE8] text-[#181817]'
                      }`}>
                        {series.status}
                      </span>
                    </td>
                    <td className="p-3 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => navigate(`/series/${series.slug}`)}
                          className="p-1 text-[#6B6A66] hover:text-[#181817]"
                          title="View on site"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => deleteSeries(series.id)}
                          className="p-1 text-[#6B6A66] hover:text-rose-600"
                          title="Delete"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: CHAPTERS LIST */}
      {activeTab === 'chapters' && (
        <div className="bg-white border border-[#E3E0D9] rounded-[8px] divide-y divide-[#EFEDE8]">
          <div className="p-4 bg-[#F7F6F2] font-bold text-xs uppercase tracking-wider text-[#6B6A66]">
            Latest Serialized Chapters
          </div>
          {seriesList.slice(0, 15).map((s) => (
            <div key={s.id} className="p-3.5 flex items-center justify-between text-xs hover:bg-[#FBFBFA]">
              <div className="flex items-center gap-3">
                <span className="font-mono text-[#92908A] w-14">Ch. {s.latestChapter}</span>
                <div>
                  <p className="font-semibold text-[#181817]">{s.title}</p>
                  <p className="text-[11px] text-[#6B6A66]">Release Date: {s.latestChapterDate}</p>
                </div>
              </div>
              <button
                onClick={() => navigate(`/read/${s.slug}/${s.latestChapter}`)}
                className="px-2.5 py-1 text-xs bg-[#F7F6F2] border border-[#E3E0D9] hover:border-[#181817] rounded-xs font-medium cursor-pointer"
              >
                Inspect Reader
              </button>
            </div>
          ))}
        </div>
      )}

      {/* TAB 4: NEW SERIES FORM */}
      {activeTab === 'new-series' && (
        <form onSubmit={handleCreateSeries} className="p-6 bg-white border border-[#E3E0D9] rounded-[10px] space-y-6">
          <div className="pb-3 border-b border-[#E3E0D9]">
            <h2 className="text-base font-bold text-[#181817]">
              Serialize New Manhwa Title
            </h2>
            <p className="text-xs text-[#6B6A66]">
              Enter metadata, serialization schedule, and initial artwork references.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Title */}
            <div className="space-y-1">
              <label className="text-xs font-bold uppercase tracking-wider text-[#92908A]">
                Series Title (English) *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Sword of the Sun King"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="w-full p-2 text-xs bg-[#F7F6F2] border border-[#E3E0D9] rounded-xs text-[#181817]"
              />
            </div>

            {/* Native Title */}
            <div className="space-y-1">
              <label className="text-xs font-bold uppercase tracking-wider text-[#92908A]">
                Native Title (Korean / Hangul)
              </label>
              <input
                type="text"
                placeholder="e.g. 태양왕의 검"
                value={newNativeTitle}
                onChange={(e) => setNewNativeTitle(e.target.value)}
                className="w-full p-2 text-xs bg-[#F7F6F2] border border-[#E3E0D9] rounded-xs text-[#181817]"
              />
            </div>

            {/* Author */}
            <div className="space-y-1">
              <label className="text-xs font-bold uppercase tracking-wider text-[#92908A]">
                Author / Story
              </label>
              <input
                type="text"
                placeholder="Author Name"
                value={newAuthor}
                onChange={(e) => setNewAuthor(e.target.value)}
                className="w-full p-2 text-xs bg-[#F7F6F2] border border-[#E3E0D9] rounded-xs text-[#181817]"
              />
            </div>

            {/* Artist */}
            <div className="space-y-1">
              <label className="text-xs font-bold uppercase tracking-wider text-[#92908A]">
                Artist / Studio
              </label>
              <input
                type="text"
                placeholder="Studio or Artist Name"
                value={newArtist}
                onChange={(e) => setNewArtist(e.target.value)}
                className="w-full p-2 text-xs bg-[#F7F6F2] border border-[#E3E0D9] rounded-xs text-[#181817]"
              />
            </div>

            {/* Status */}
            <div className="space-y-1">
              <label className="text-xs font-bold uppercase tracking-wider text-[#92908A]">
                Serialization Status
              </label>
              <select
                value={newStatus}
                onChange={(e) => setNewStatus(e.target.value as any)}
                className="w-full p-2 text-xs bg-[#F7F6F2] border border-[#E3E0D9] rounded-xs text-[#181817]"
              >
                <option value="Ongoing">Ongoing</option>
                <option value="Completed">Completed</option>
                <option value="Hiatus">Hiatus</option>
              </select>
            </div>

            {/* Schedule */}
            <div className="space-y-1">
              <label className="text-xs font-bold uppercase tracking-wider text-[#92908A]">
                Weekly Drop Day
              </label>
              <select
                value={newSchedule}
                onChange={(e) => setNewSchedule(e.target.value as any)}
                className="w-full p-2 text-xs bg-[#F7F6F2] border border-[#E3E0D9] rounded-xs text-[#181817]"
              >
                {['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'].map((d) => (
                  <option key={d} value={d}>
                    Every {d}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Genres selection */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-[#92908A]">
              Genres (Select multiple)
            </label>
            <div className="flex flex-wrap gap-1.5">
              {GENRES_LIST.map((g) => {
                const isSelected = newGenres.includes(g.name);
                return (
                  <button
                    type="button"
                    key={g.name}
                    onClick={() => toggleGenreSelection(g.name)}
                    className={`px-2.5 py-1 text-xs font-semibold rounded-xs transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#181817] text-white'
                        : 'bg-[#EFEDE8] text-[#6B6A66] hover:text-[#181817]'
                    }`}
                  >
                    {g.name} {isSelected && '✓'}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Synopsis */}
          <div className="space-y-1">
            <label className="text-xs font-bold uppercase tracking-wider text-[#92908A]">
              Synopsis
            </label>
            <textarea
              rows={3}
              placeholder="Write a concise 2-3 line plot summary..."
              value={newSynopsis}
              onChange={(e) => setNewSynopsis(e.target.value)}
              className="w-full p-2.5 text-xs bg-[#F7F6F2] border border-[#E3E0D9] rounded-xs text-[#181817]"
            />
          </div>

          <div className="pt-4 border-t border-[#E3E0D9] flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setActiveTab('series')}
              className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#6B6A66] hover:text-[#181817]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-xs font-semibold uppercase tracking-wider bg-[#D95743] hover:bg-[#B94736] text-white rounded-xs transition-colors cursor-pointer"
            >
              Publish Series
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
