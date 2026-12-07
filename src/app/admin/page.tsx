'use client';

import { useState, useEffect, useCallback } from 'react';
import {
  LayoutDashboard,
  Image as ImageIcon,
  Users,
  Settings,
  LogOut,
  Lock,
  Eye,
  EyeOff,
  ChevronRight,
  BarChart3,
  Mail,
  Shield,
  Star,
  Check,
  X,
  Pencil,
  Trash2,
  RefreshCw,
  Clock,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import type { AdminReview, ReviewStatus } from '../../lib/reviewsDb';

interface NavLink {
  label: string;
  icon: React.ReactNode;
  section: string;
}

const navLinks: NavLink[] = [
  { label: 'Dashboard', icon: <LayoutDashboard size={18} />, section: 'dashboard' },
  { label: 'Portfolio', icon: <ImageIcon size={18} />, section: 'portfolio' },
  { label: 'Messages', icon: <Mail size={18} />, section: 'messages' },
  { label: 'Reviews', icon: <Users size={18} />, section: 'testimonials' },
  { label: 'Settings', icon: <Settings size={18} />, section: 'settings' },
];

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [activeSection, setActiveSection] = useState('dashboard');
  const [isLoading, setIsLoading] = useState(true);

  // Reviews moderation state
  const [reviews, setReviews] = useState<AdminReview[]>([]);
  const [reviewCounts, setReviewCounts] = useState({
    total: 0,
    pending: 0,
    approved: 0,
    rejected: 0,
  });
  const [statusFilter, setStatusFilter] = useState<'all' | ReviewStatus>('all');
  const [reviewsLoading, setReviewsLoading] = useState(false);
  const [actionMessage, setActionMessage] = useState<string | null>(null);

  // Edit modal state
  const [editingReview, setEditingReview] = useState<AdminReview | null>(null);
  const [editName, setEditName] = useState('');
  const [editRating, setEditRating] = useState(5);
  const [editMessage, setEditMessage] = useState('');
  const [editStatus, setEditStatus] = useState<ReviewStatus>('pending');
  const [savingEdit, setSavingEdit] = useState(false);

  const loadReviews = useCallback(async (filter: 'all' | ReviewStatus = 'all') => {
    setReviewsLoading(true);
    try {
      const qs = filter === 'all' ? '' : `?status=${filter}`;
      const res = await fetch(`/api/admin/reviews${qs}`, { cache: 'no-store' });
      if (res.status === 401) {
        setIsAuthenticated(false);
        return;
      }
      if (!res.ok) return;
      const data = (await res.json()) as {
        reviews: AdminReview[];
        counts: { total: number; pending: number; approved: number; rejected: number };
      };
      setReviews(data.reviews);
      setReviewCounts(data.counts);
    } finally {
      setReviewsLoading(false);
    }
  }, []);

  useEffect(() => {
    const checkSession = async () => {
      try {
        const res = await fetch('/api/admin/auth', { cache: 'no-store' });
        const data = (await res.json()) as { authenticated?: boolean };
        if (data.authenticated) {
          setIsAuthenticated(true);
        }
      } finally {
        setIsLoading(false);
      }
    };
    checkSession();
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      loadReviews(statusFilter);
    }
  }, [isAuthenticated, statusFilter, loadReviews]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      const res = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      if (!res.ok) {
        const data = (await res.json()) as { error?: string };
        setError(data.error || 'Invalid password. Please try again.');
        setPassword('');
        return;
      }
      setIsAuthenticated(true);
      setPassword('');
    } catch {
      setError('Network error. Please try again.');
    }
  };

  const handleLogout = async () => {
    await fetch('/api/admin/auth', { method: 'DELETE' });
    setIsAuthenticated(false);
    setPassword('');
    setActiveSection('dashboard');
  };

  const handleStatusChange = async (id: string, nextStatus: ReviewStatus) => {
    setActionMessage(null);
    const res = await fetch(`/api/admin/reviews/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: nextStatus }),
    });
    if (res.ok) {
      setActionMessage(`Review marked as ${nextStatus}.`);
      await loadReviews(statusFilter);
    }
  };

  const handleDeleteReview = async (id: string) => {
    if (!window.confirm('Are you sure you want to permanently delete this review?')) {
      return;
    }
    setActionMessage(null);
    const res = await fetch(`/api/admin/reviews/${id}`, { method: 'DELETE' });
    if (res.ok) {
      setActionMessage('Review deleted.');
      await loadReviews(statusFilter);
    }
  };

  const openEditModal = (rev: AdminReview) => {
    setEditingReview(rev);
    setEditName(rev.name);
    setEditRating(rev.rating);
    setEditMessage(rev.message);
    setEditStatus(rev.status);
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingReview) return;
    setSavingEdit(true);
    try {
      const res = await fetch(`/api/admin/reviews/${editingReview.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: editName,
          rating: editRating,
          message: editMessage,
          status: editStatus,
        }),
      });
      if (res.ok) {
        setActionMessage('Review updated successfully.');
        setEditingReview(null);
        await loadReviews(statusFilter);
      }
    } finally {
      setSavingEdit(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-950">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-purple-500"></div>
      </div>
    );
  }

  // ─── Login Screen ───────────────────────────────────────────────
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-950 px-4">
        <div className="w-full max-w-md">
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 shadow-2xl">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-purple-600/20 border border-purple-500/30 mb-4">
                <Shield size={28} className="text-purple-400" />
              </div>
              <h1 className="text-2xl font-bold text-white">Admin Panel</h1>
              <p className="text-gray-400 mt-1 text-sm">Krishjot Singh Portfolio</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Password
                </label>
                <div className="relative">
                  <Lock
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                  />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter admin password"
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-10 pr-10 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                    autoFocus
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {error && (
                <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-sm rounded-lg px-4 py-3">
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                Sign In
                <ChevronRight size={16} />
              </button>
            </form>

            <p className="text-center text-gray-600 text-xs mt-6">
              Authorized personnel only
            </p>
          </div>
        </div>
      </div>
    );
  }

  // ─── Admin Dashboard ────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-gray-950 flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-gray-900 border-b md:border-b-0 md:border-r border-gray-800 flex flex-col md:fixed md:h-full">
        <div className="p-5 md:p-6 border-b border-gray-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-purple-600 flex items-center justify-center">
              <Shield size={18} className="text-white" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-white">Admin Panel</h2>
              <p className="text-xs text-gray-500">Krishjot Singh</p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="md:hidden text-xs text-gray-400 hover:text-red-400 flex items-center gap-1"
          >
            <LogOut size={15} />
            <span>Sign Out</span>
          </button>
        </div>

        <nav className="flex md:flex-col overflow-x-auto md:flex-1 p-3 md:p-4 gap-1.5 md:space-y-1">
          {navLinks.map((link) => (
            <button
              key={link.section}
              onClick={() => setActiveSection(link.section)}
              className={`shrink-0 md:w-full flex items-center justify-between gap-2 px-3.5 md:px-4 py-2.5 rounded-lg text-xs md:text-sm font-medium transition-all ${
                activeSection === link.section
                  ? 'bg-purple-600/20 text-purple-400 border border-purple-500/30'
                  : 'text-gray-400 hover:text-white hover:bg-gray-800 border border-transparent'
              }`}
            >
              <span className="flex items-center gap-2.5">
                {link.icon}
                {link.label}
              </span>
              {link.section === 'testimonials' && reviewCounts.pending > 0 && (
                <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40">
                  {reviewCounts.pending}
                </span>
              )}
            </button>
          ))}
        </nav>

        <div className="hidden md:block p-4 border-t border-gray-800">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-all"
          >
            <LogOut size={18} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 p-5 md:p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white capitalize">
              {activeSection === 'testimonials' ? 'Customer Reviews' : activeSection}
            </h1>
            <p className="text-gray-500 text-sm mt-1">
              {activeSection === 'dashboard' && 'Overview of your website and reviews'}
              {activeSection === 'portfolio' && 'Manage your portfolio items'}
              {activeSection === 'messages' && 'View contact form submissions'}
              {activeSection === 'testimonials' &&
                'Approve, reject, edit, or delete submitted customer reviews'}
              {activeSection === 'settings' && 'Website configuration'}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="/client-testimonials"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-purple-400 hover:text-purple-300 underline"
            >
              View Public Reviews
            </a>
            <div className="w-9 h-9 rounded-full bg-purple-600/30 flex items-center justify-center text-purple-400 text-sm font-bold">
              KS
            </div>
          </div>
        </div>

        {/* Dashboard Section */}
        {activeSection === 'dashboard' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Total Reviews', value: String(reviewCounts.total), icon: <Users size={20} /> },
                { label: 'Pending Approval', value: String(reviewCounts.pending), icon: <Clock size={20} /> },
                { label: 'Approved Reviews', value: String(reviewCounts.approved), icon: <CheckCircle2 size={20} /> },
                { label: 'Rejected Reviews', value: String(reviewCounts.rejected), icon: <BarChart3 size={20} /> },
              ].map((stat) => (
                <button
                  key={stat.label}
                  onClick={() => setActiveSection('testimonials')}
                  className="text-left bg-gray-900 border border-gray-800 rounded-xl p-5 hover:border-purple-500/40 transition-colors"
                >
                  <div className="flex items-center justify-between mb-3 text-purple-400">
                    {stat.icon}
                  </div>
                  <p className="text-2xl font-bold text-white">{stat.value}</p>
                  <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
                </button>
              ))}
            </div>

            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-white">Quick Info</h3>
                <button
                  onClick={() => setActiveSection('testimonials')}
                  className="text-xs font-semibold text-purple-400 hover:text-purple-300"
                >
                  Manage Reviews &rarr;
                </button>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between py-2 border-b border-gray-800">
                  <span className="text-gray-400 text-sm">Website</span>
                  <span className="text-white text-sm font-medium">Krishjot Singh Portfolio</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-gray-800">
                  <span className="text-gray-400 text-sm">Framework</span>
                  <span className="text-white text-sm font-medium">Next.js 14</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-gray-800">
                  <span className="text-gray-400 text-sm">Reviews Database</span>
                  <span className="text-white text-sm font-medium">SQLite (data/reviews.db)</span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-gray-400 text-sm">Status</span>
                  <span className="text-green-400 text-sm font-medium flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-green-400 inline-block"></span>
                    Live
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Portfolio Section */}
        {activeSection === 'portfolio' && (
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-white">Portfolio Items</h3>
            </div>
            <p className="text-gray-500 text-sm">
              Portfolio items are configured in <code>src/data/portfolioData.ts</code> and{' '}
              <code>src/data/weddingReelsData.ts</code>.
            </p>
          </div>
        )}

        {/* Messages Section */}
        {activeSection === 'messages' && (
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-white mb-6">Contact Messages</h3>
            <p className="text-gray-500 text-sm">
              Contact inquiries dispatch directly via WhatsApp or email from the Contact page.
            </p>
          </div>
        )}

        {/* Customer Reviews Moderation Section */}
        {activeSection === 'testimonials' && (
          <div className="space-y-6">
            {/* Filter & Refresh Controls */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { id: 'all', label: `All (${reviewCounts.total})` },
                    { id: 'pending', label: `Pending (${reviewCounts.pending})` },
                    { id: 'approved', label: `Approved (${reviewCounts.approved})` },
                    { id: 'rejected', label: `Rejected (${reviewCounts.rejected})` },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setStatusFilter(tab.id)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
                      statusFilter === tab.id
                        ? 'bg-purple-600 text-white'
                        : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <button
                onClick={() => loadReviews(statusFilter)}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-gray-800 hover:bg-gray-700 text-xs font-medium text-gray-200 transition-colors self-start sm:self-auto"
              >
                <RefreshCw size={14} className={reviewsLoading ? 'animate-spin' : ''} />
                <span>Refresh</span>
              </button>
            </div>

            {actionMessage && (
              <div className="px-4 py-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center justify-between">
                <span>{actionMessage}</span>
                <button
                  onClick={() => setActionMessage(null)}
                  className="text-emerald-200 hover:text-white"
                >
                  <X size={14} />
                </button>
              </div>
            )}

            {/* Reviews List */}
            {reviewsLoading ? (
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-10 text-center text-gray-400 text-sm">
                Loading reviews...
              </div>
            ) : reviews.length === 0 ? (
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-10 text-center text-gray-400 text-sm">
                No reviews found for this filter.
              </div>
            ) : (
              <div className="space-y-4">
                {reviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="bg-gray-900 border border-gray-800 rounded-xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-5"
                  >
                    <div className="space-y-2.5 flex-1">
                      <div className="flex flex-wrap items-center gap-3">
                        {rev.avatar ? (
                          <img
                            src={rev.avatar}
                            alt={rev.name}
                            className="w-10 h-10 rounded-full object-cover border border-purple-500/40"
                          />
                        ) : (
                          <div className="w-10 h-10 rounded-full bg-purple-600/30 border border-purple-500/40 flex items-center justify-center text-xs font-bold text-purple-200">
                            {rev.name.charAt(0).toUpperCase()}
                          </div>
                        )}

                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-white font-semibold text-sm">{rev.name}</span>
                            <span className="text-gray-400 text-xs">({rev.email})</span>
                            <span
                              className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full border ${
                                rev.status === 'approved'
                                  ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40'
                                  : rev.status === 'rejected'
                                  ? 'bg-red-500/15 text-red-300 border-red-500/40'
                                  : 'bg-amber-500/15 text-amber-300 border-amber-500/40'
                              }`}
                            >
                              {rev.status}
                            </span>
                          </div>

                          <div className="flex items-center gap-3 mt-1">
                            <div className="flex items-center gap-0.5 text-amber-400">
                              {[1, 2, 3, 4, 5].map((s) => (
                                <Star
                                  key={s}
                                  size={13}
                                  className={
                                    s <= rev.rating ? 'fill-amber-400 text-amber-400' : 'text-gray-600'
                                  }
                                />
                              ))}
                            </div>
                            <span className="text-[11px] text-gray-500">
                              {new Date(rev.createdAt).toLocaleString()}
                            </span>
                          </div>
                        </div>
                      </div>

                      <p className="text-sm text-gray-300 leading-relaxed">{rev.message}</p>
                    </div>

                    {/* Moderation Action Buttons */}
                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      {rev.status !== 'approved' && (
                        <button
                          onClick={() => handleStatusChange(rev.id, 'approved')}
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition-colors"
                        >
                          <Check size={14} />
                          <span>Approve</span>
                        </button>
                      )}
                      {rev.status !== 'rejected' && (
                        <button
                          onClick={() => handleStatusChange(rev.id, 'rejected')}
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-amber-600/20 hover:bg-amber-600/30 border border-amber-500/40 text-amber-300 text-xs font-semibold transition-colors"
                        >
                          <XCircle size={14} />
                          <span>Reject</span>
                        </button>
                      )}
                      <button
                        onClick={() => openEditModal(rev)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-gray-800 hover:bg-gray-700 text-gray-200 text-xs font-semibold transition-colors"
                      >
                        <Pencil size={14} />
                        <span>Edit</span>
                      </button>
                      <button
                        onClick={() => handleDeleteReview(rev.id)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-red-600/20 hover:bg-red-600/35 border border-red-500/30 text-red-300 text-xs font-semibold transition-colors"
                      >
                        <Trash2 size={14} />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Settings Section */}
        {activeSection === 'settings' && (
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-white mb-6">Settings</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-gray-800">
                <div>
                  <p className="text-white text-sm font-medium">Admin Password</p>
                  <p className="text-gray-500 text-xs mt-0.5">
                    Configured via ADMIN_PASSWORD environment variable (defaults to 1234 locally)
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between py-3">
                <div>
                  <p className="text-white text-sm font-medium">Session Timeout</p>
                  <p className="text-gray-500 text-xs mt-0.5">Currently set to 24 hours</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Edit Review Modal */}
      {editingReview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-lg bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white">Edit Review</h3>
              <button
                onClick={() => setEditingReview(null)}
                className="text-gray-400 hover:text-white"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-gray-300 mb-1">
                  Customer Name
                </label>
                <input
                  type="text"
                  required
                  minLength={2}
                  maxLength={80}
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3.5 py-2.5 text-sm text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-300 mb-1">
                    Rating (1–5)
                  </label>
                  <select
                    value={editRating}
                    onChange={(e) => setEditRating(Number(e.target.value))}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3.5 py-2.5 text-sm text-white"
                  >
                    {[5, 4, 3, 2, 1].map((n) => (
                      <option key={n} value={n}>
                        {n} Star{n > 1 ? 's' : ''}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-300 mb-1">
                    Status
                  </label>
                  <select
                    value={editStatus}
                    onChange={(e) => setEditStatus(e.target.value as ReviewStatus)}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3.5 py-2.5 text-sm text-white"
                  >
                    <option value="pending">Pending</option>
                    <option value="approved">Approved</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-300 mb-1">
                  Review Message
                </label>
                <textarea
                  required
                  minLength={10}
                  maxLength={1000}
                  rows={4}
                  value={editMessage}
                  onChange={(e) => setEditMessage(e.target.value)}
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3.5 py-2.5 text-sm text-white resize-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingReview(null)}
                  className="px-4 py-2 rounded-lg bg-gray-800 text-gray-300 text-xs font-semibold hover:bg-gray-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingEdit}
                  className="px-5 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold disabled:opacity-50"
                >
                  {savingEdit ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
