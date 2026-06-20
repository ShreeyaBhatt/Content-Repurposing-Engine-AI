import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  UploadCloud, 
  Files, 
  Calendar as CalendarIcon, 
  BarChart3, 
  Settings as SettingsIcon, 
  Sparkles, 
  Clock, 
  TrendingUp, 
  DollarSign, 
  Edit3, 
  Copy, 
  Check, 
  Trash2, 
  Plus, 
  AlertCircle, 
  Mail, 
  FileText, 
  ArrowRight, 
  Eye, 
  MousePointerClick, 
  Target,
  Play,
  CheckCircle2
} from 'lucide-react';

// Custom inline SVG brand icons to avoid brand icon removal issues in lucide-react
const Linkedin = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={props.className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

const Twitter = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={props.className}>
    <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
  </svg>
);

const Instagram = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={props.className}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const API_BASE = "http://127.0.0.1:8000/api";

function App() {
  // Navigation State
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // Ingestion State
  const [title, setTitle] = useState('');
  const [originalText, setOriginalText] = useState('');
  const [sourceType, setSourceType] = useState('blog');
  const [tone, setTone] = useState('professional');
  const [audience, setAudience] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisStep, setAnalysisStep] = useState(0);
  
  // Assets State
  const [assets, setAssets] = useState([]);
  const [selectedAsset, setSelectedAsset] = useState(null);
  const [activePlatform, setActivePlatform] = useState('linkedin');
  const [editText, setEditText] = useState('');
  const [isSavingAsset, setIsSavingAsset] = useState(false);
  
  // Calendar State
  const [calendarEvents, setCalendarEvents] = useState([]);
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [assetToSchedule, setAssetToSchedule] = useState(null);
  const [scheduleDate, setScheduleDate] = useState('');
  const [scheduleTime, setScheduleTime] = useState('09:00');
  
  // Analytics State
  const [analytics, setAnalytics] = useState({
    summary: {
      total_views: 24500,
      total_clicks: 1240,
      total_conversions: 188,
      average_engagement_rate: 6.4,
      time_saved_hours: 18,
      total_scheduled: 0
    },
    trends: [],
    platforms: {}
  });

  // Settings State
  const [apiKey, setApiKey] = useState('');
  const [engineMode, setEngineMode] = useState('mock');
  
  // UI Notifications
  const [notification, setNotification] = useState(null);

  // Trigger Toast Notification
  const showToast = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  // Fetch initial data
  useEffect(() => {
    fetchAssets();
    fetchCalendarEvents();
    fetchAnalytics();
  }, []);

  // Update selected asset when platform tab or assets list changes
  useEffect(() => {
    if (assets.length > 0) {
      const found = assets.find(a => a.platform === activePlatform);
      if (found) {
        setSelectedAsset(found);
        setEditText(found.content_text);
      } else {
        setSelectedAsset(null);
        setEditText('');
      }
    } else {
      setSelectedAsset(null);
      setEditText('');
    }
  }, [activePlatform, assets]);

  const fetchAssets = async () => {
    try {
      const res = await fetch(`${API_BASE}/assets`);
      if (res.ok) {
        const data = await res.json();
        setAssets(data);
      }
    } catch (err) {
      console.error("Failed to fetch assets", err);
    }
  };

  const fetchCalendarEvents = async () => {
    try {
      const res = await fetch(`${API_BASE}/calendar`);
      if (res.ok) {
        const data = await res.json();
        setCalendarEvents(data);
      }
    } catch (err) {
      console.error("Failed to fetch calendar", err);
    }
  };

  const fetchAnalytics = async () => {
    try {
      const res = await fetch(`${API_BASE}/analytics`);
      if (res.ok) {
        const data = await res.json();
        setAnalytics(data);
      }
    } catch (err) {
      console.error("Failed to fetch analytics", err);
    }
  };

  // Ingestion analysis execution
  const handleRepurpose = async (e) => {
    e.preventDefault();
    if (!title.trim() || !originalText.trim()) {
      showToast("Please enter a title and some source content.", "error");
      return;
    }

    setIsAnalyzing(true);
    setAnalysisStep(0);

    const steps = [
      "Uploading raw content...",
      "Analyzing content themes and structures...",
      "Configuring target tone preferences...",
      "Executing Gemini API transformation engine...",
      "Generating tailored assets for social channels...",
      "Computing predictive virality metrics...",
      "Assembling monetization suggestions...",
      "Wrapping assets in database..."
    ];

    // ── FIX: Run animation AND API call at the same time ──────────────────
    // Previously: animation ran for 4.8s THEN the API call started.
    // Now: both start simultaneously. Animation ticks every 600ms while
    // Gemini processes in the background. Total wait = max(animation, API)
    // instead of animation + API chained together.

    // Animation loop promise (runs for ~4.8s showing step-by-step progress)
    const animationPromise = (async () => {
      for (let i = 0; i < steps.length - 1; i++) {
        await new Promise(resolve => setTimeout(resolve, 600));
        setAnalysisStep(i + 1);
      }
    })();

    // API call promise (starts immediately, usually 3–6s with Gemini)
    const apiPromise = fetch(`${API_BASE}/repurpose`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        original_text: originalText,
        source_type: sourceType,
        tone
      })
    });

    try {
      // Wait for BOTH to finish — whichever takes longer determines total wait
      const [, res] = await Promise.all([animationPromise, apiPromise]);

      if (res.ok) {
        const data = await res.json();
        setAssets(data);
        showToast("AI Repurposing completed successfully!");

        if (data.length > 0) {
          setActivePlatform(data[0].platform);
        }

        fetchAnalytics();
        fetchCalendarEvents();

        setTimeout(() => {
          setIsAnalyzing(false);
          setActiveTab('assets');
        }, 500);
      } else {
        throw new Error("Failed to process API call");
      }
    } catch (err) {
      console.error(err);
      showToast("Repurposing failed. Please check the backend connection.", "error");
      setIsAnalyzing(false);
    }
  };

  // Save edits of generated asset text
  const handleSaveAssetEdits = async () => {
    if (!selectedAsset) return;
    setIsSavingAsset(true);
    try {
      const res = await fetch(`${API_BASE}/assets/${selectedAsset.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content_text: editText })
      });
      if (res.ok) {
        const updated = await res.json();
        // Update assets array
        setAssets(assets.map(a => a.id === updated.id ? updated : a));
        showToast("Asset text updated! Virality optimized.");
      }
    } catch (err) {
      console.error(err);
      showToast("Could not save updates.", "error");
    } finally {
      setIsSavingAsset(false);
    }
  };

  // Schedule an asset
  const handleScheduleAsset = async () => {
    if (!assetToSchedule) return;
    const datetimeStr = `${scheduleDate}T${scheduleTime}:00`;
    try {
      const res = await fetch(`${API_BASE}/assets/${assetToSchedule.id}/schedule`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          scheduled_time: datetimeStr,
          status: "scheduled"
        })
      });
      if (res.ok) {
        showToast(`Asset scheduled for ${scheduleDate} at ${scheduleTime}!`);
        setShowScheduleModal(false);
        fetchCalendarEvents();
        fetchAnalytics();
      }
    } catch (err) {
      console.error(err);
      showToast("Could not schedule post.", "error");
    }
  };

  // Delete event from calendar
  const handleDeleteEvent = async (eventId) => {
    if (!confirm("Are you sure you want to cancel this scheduled post?")) return;
    try {
      const res = await fetch(`${API_BASE}/calendar/${eventId}`, {
        method: "DELETE"
      });
      if (res.ok) {
        showToast("Scheduled post removed.");
        fetchCalendarEvents();
        fetchAnalytics();
      }
    } catch (err) {
      console.error(err);
      showToast("Failed to delete event.", "error");
    }
  };

  // Configure API key
  const handleSaveConfig = async (e) => {
    e.preventDefault();
    if (!apiKey.trim()) {
      showToast("Please enter a valid Gemini API Key", "error");
      return;
    }
    try {
      const res = await fetch(`${API_BASE}/config`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ gemini_api_key: apiKey })
      });
      if (res.ok) {
        showToast("Gemini API Key saved successfully!");
        setEngineMode('gemini');
      }
    } catch (err) {
      console.error(err);
      showToast("Failed to save configurations.", "error");
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    showToast("Content copied to clipboard!");
  };

  // Pre-fill demo helper
  const loadDemoData = () => {
    setTitle("10 Mind-Blowing Hacks to scale your SaaS to $10k MRR");
    setOriginalText(`Scaling a software business is incredibly tough. Most founders get stuck in the early stages because they focus on building features rather than distribution. To get to $10,000 in Monthly Recurring Revenue (MRR), you must spend 80% of your time on marketing and 20% on product development.

Here are 5 core strategies we used:
1. Micro-influencer collaborations on LinkedIn: Reach out to tech leaders with 10k-50k followers and offer free team accounts in exchange for feedback and natural shoutouts.
2. Cold email outbound sequence that actually works: Send highly personalized video recordings showing how your tool solves their exact problem. Keep it under 60 seconds.
3. Build in Public on Twitter: Share daily metrics, failures, code snippets, and customer feedback. People buy from people, not faceless corporations.
4. Launch on Product Hunt, BetaList, and HackerNews: Do not just list your product. Write a compelling story about why you built it.
5. Create a friction-free free-trial experience: Avoid requiring credit cards up front. Let users see the core value loop within the first 3 minutes of sign up.`);
    setSourceType("blog");
    setTone("witty");
    setAudience("SaaS founders, Indie Hackers, Software Engineers");
    showToast("Demo content loaded into Ingest Form!");
  };

  // Platform badges metadata helper
  const getPlatformMeta = (plat) => {
    switch (plat) {
      case 'linkedin':
        return { name: "LinkedIn", icon: <Linkedin className="w-4 h-4" />, color: "bg-blue-600", text: "text-blue-600", light: "bg-blue-50" };
      case 'twitter':
        return { name: "X (Twitter)", icon: <Twitter className="w-4 h-4" />, color: "bg-neutral-900", text: "text-neutral-900", light: "bg-neutral-100" };
      case 'instagram':
        return { name: "Instagram Reels", icon: <Instagram className="w-4 h-4" />, color: "bg-pink-600", text: "text-pink-600", light: "bg-pink-50" };
      case 'newsletter':
        return { name: "Newsletter", icon: <Mail className="w-4 h-4" />, color: "bg-teal-600", text: "text-teal-600", light: "bg-teal-50" };
      case 'blog_outline':
        return { name: "Blog Outline", icon: <FileText className="w-4 h-4" />, color: "bg-indigo-600", text: "text-indigo-600", light: "bg-indigo-50" };
      default:
        return { name: plat, icon: <Sparkles className="w-4 h-4" />, color: "bg-gray-600", text: "text-gray-600", light: "bg-gray-50" };
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden text-slate-800 font-sans">
      
      {/* Toast Notification */}
      {notification && (
        <div className={`fixed top-5 right-5 z-50 flex items-center gap-2 px-4 py-3 rounded-lg shadow-xl text-white transition-all transform duration-300 ${notification.type === 'error' ? 'bg-red-500' : 'bg-gradient-to-r from-indigo-600 to-violet-600'}`}>
          {notification.type === 'error' ? <AlertCircle className="w-5 h-5" /> : <CheckCircle2 className="w-5 h-5" />}
          <span className="font-medium">{notification.message}</span>
        </div>
      )}

      {/* Sidebar Navigation */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col shadow-2xl">
        <div className="p-6 border-b border-slate-800 flex items-center gap-3">
          <div className="bg-gradient-to-tr from-indigo-500 to-violet-500 p-2 rounded-lg text-white shadow-md">
            <Sparkles className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h1 className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-white to-indigo-200 bg-clip-text text-transparent">TriNova</h1>
            <p className="text-xs text-indigo-400 font-medium tracking-widest uppercase">Repurposer AI</p>
          </div>
        </div>
        
        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
          {[
            { id: 'dashboard', name: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
            { id: 'ingest', name: 'Ingest Content', icon: <UploadCloud className="w-5 h-5" /> },
            { id: 'assets', name: 'Asset Hub', icon: <Files className="w-5 h-5" /> },
            { id: 'calendar', name: 'Content Calendar', icon: <CalendarIcon className="w-5 h-5" /> },
            { id: 'analytics', name: 'Performance Analytics', icon: <BarChart3 className="w-5 h-5" /> },
            { id: 'settings', name: 'Settings', icon: <SettingsIcon className="w-5 h-5" /> },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
                activeTab === item.id 
                  ? 'bg-gradient-to-r from-indigo-600 to-indigo-500 text-white shadow-lg shadow-indigo-600/20' 
                  : 'text-slate-400 hover:bg-slate-800/60 hover:text-white'
              }`}
            >
              {item.icon}
              {item.name}
              {item.id === 'assets' && assets.length > 0 && (
                <span className="ml-auto bg-indigo-500/20 text-indigo-400 text-xs px-2.5 py-0.5 rounded-full font-bold">
                  {assets.length}
                </span>
              )}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-800 bg-slate-950/40">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span className={`w-2.5 h-2.5 rounded-full ${engineMode === 'gemini' ? 'bg-emerald-500 shadow-lg shadow-emerald-500/40' : 'bg-indigo-500 animate-pulse'}`}></span>
            <span className="font-semibold">{engineMode === 'gemini' ? "Gemini Live Connected" : "Simulated Mock Mode"}</span>
          </div>
        </div>
      </aside>

      {/* Main View Area */}
      <main className="flex-1 flex flex-col overflow-hidden bg-slate-50">
        
        {/* Header bar */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shadow-sm">
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-slate-800 capitalize">{activeTab.replace('-', ' ')}</h2>
          </div>
          <div className="flex items-center gap-4">
            {activeTab !== 'ingest' && (
              <button 
                onClick={() => setActiveTab('ingest')}
                className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-violet-600 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:shadow-lg hover:shadow-indigo-600/20 active:scale-95 transition-all"
              >
                <Plus className="w-4 h-4" />
                Repurpose New
              </button>
            )}
            <div className="h-8 w-[1px] bg-slate-200"></div>
            <div className="text-sm font-bold text-slate-500 bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200">
              ⚡ Free Version
            </div>
          </div>
        </header>

        {/* Tab Panel Loader */}
        <div className="flex-1 overflow-y-auto p-8">
          
          {/* TAB 1: DASHBOARD */}
          {activeTab === 'dashboard' && (
            <div className="space-y-8 animate-fadeIn">
              
              {/* Pitch Banner */}
              <div className="relative overflow-hidden bg-gradient-to-r from-indigo-900 via-indigo-950 to-slate-900 rounded-3xl p-8 text-white shadow-xl">
                <div className="absolute right-0 top-0 w-1/3 h-full opacity-20 pointer-events-none bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-400 via-violet-600 to-transparent"></div>
                <div className="max-w-2xl space-y-4">
                  <span className="bg-indigo-500/20 text-indigo-300 text-xs px-3 py-1 rounded-full font-bold uppercase tracking-wider border border-indigo-500/30">
                    Smart AI Platform
                  </span>
                  <h3 className="text-3xl font-extrabold tracking-tight leading-tight">
                    "Create Once. Publish Everywhere."
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    Transform a single blog, transcript, outline, or document into platform-optimized copies in seconds. Amplify your reach, maintain a consistent voice, and automate distribution.
                  </p>
                  <div className="flex gap-4 pt-2">
                    <button 
                      onClick={() => setActiveTab('ingest')}
                      className="bg-white text-indigo-950 font-bold px-5 py-2.5 rounded-xl text-sm hover:bg-slate-100 hover:shadow-lg transition-all"
                    >
                      Start Ingesting
                    </button>
                    <button 
                      onClick={loadDemoData}
                      className="bg-indigo-800/50 hover:bg-indigo-800/70 border border-indigo-700/60 font-semibold px-5 py-2.5 rounded-xl text-sm text-indigo-200 transition-all"
                    >
                      Load Demo Text
                    </button>
                  </div>
                </div>
              </div>

              {/* Statistics Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-5">
                  <div className="p-4 rounded-2xl bg-indigo-50 text-indigo-600">
                    <Clock className="w-7 h-7" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-black text-slate-800">{analytics.summary.time_saved_hours}h</span>
                      <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">80% Saved</span>
                    </div>
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mt-1">Creator Time Saved</p>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-5">
                  <div className="p-4 rounded-2xl bg-blue-50 text-blue-600">
                    <TrendingUp className="w-7 h-7" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-black text-slate-800">+{analytics.summary.total_views.toLocaleString()}</span>
                      <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">Est. Reach</span>
                    </div>
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mt-1">Simulated Page Views</p>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-5">
                  <div className="p-4 rounded-2xl bg-amber-50 text-amber-600">
                    <CalendarIcon className="w-7 h-7" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-black text-slate-800">{analytics.summary.total_scheduled}</span>
                      <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">Active Queues</span>
                    </div>
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mt-1">Scheduled Posts</p>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-5">
                  <div className="p-4 rounded-2xl bg-teal-50 text-teal-600">
                    <DollarSign className="w-7 h-7" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-black text-slate-800">{analytics.summary.total_conversions}</span>
                      <span className="text-xs font-bold text-teal-600 bg-teal-50 px-2 py-0.5 rounded-full">{analytics.summary.average_engagement_rate}% ER</span>
                    </div>
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mt-1">Generated Conversions</p>
                  </div>
                </div>

              </div>

              {/* Channels Average & Recent uploads */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {/* Platform Summary Chart List */}
                <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm lg:col-span-2 space-y-6">
                  <div className="flex justify-between items-center">
                    <div>
                      <h4 className="font-extrabold text-lg text-slate-800">Platform Virality Performance</h4>
                      <p className="text-xs font-medium text-slate-400">Average virality scores per optimized channel</p>
                    </div>
                    {assets.length === 0 && (
                      <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-xl border border-indigo-200">
                        No Assets Generated Yet
                      </span>
                    )}
                  </div>

                  <div className="space-y-5">
                    {['linkedin', 'twitter', 'instagram', 'newsletter', 'blog_outline'].map((p) => {
                      const meta = getPlatformMeta(p);
                      const stats = analytics.platforms[p] || { average_virality: 75 + Math.floor(Math.random()*10), count: 0 };
                      return (
                        <div key={p} className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <div className="flex items-center gap-2 font-bold text-slate-700">
                              <span className={`p-1.5 rounded-lg text-white ${meta.color}`}>{meta.icon}</span>
                              {meta.name}
                            </div>
                            <div className="flex items-center gap-3">
                              <span className="text-xs font-semibold text-slate-400">({stats.count} items)</span>
                              <span className="font-extrabold text-indigo-600">{stats.average_virality}% Score</span>
                            </div>
                          </div>
                          <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                            <div 
                              className={`h-full rounded-full bg-gradient-to-r from-indigo-500 to-indigo-600`}
                              style={{ width: `${stats.average_virality}%` }}
                            ></div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Quick actions & stats */}
                <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-6">
                  <h4 className="font-extrabold text-lg text-slate-800">Quick Operations</h4>
                  <div className="space-y-3">
                    <button
                      onClick={loadDemoData}
                      className="w-full flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-200 text-left font-bold text-slate-700 hover:bg-slate-100 hover:border-slate-300 transition-all group"
                    >
                      <div>
                        <span className="text-xs font-medium text-slate-400 block">Ingest Demo Text</span>
                        Quick Load SaaS Guide
                      </div>
                      <ArrowRight className="w-5 h-5 text-slate-400 group-hover:translate-x-1 transition-transform" />
                    </button>

                    <button
                      onClick={() => {
                        if (assets.length > 0) {
                          setActiveTab('assets');
                        } else {
                          showToast("Generate some assets first!", "error");
                        }
                      }}
                      className="w-full flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-200 text-left font-bold text-slate-700 hover:bg-slate-100 hover:border-slate-300 transition-all group"
                    >
                      <div>
                        <span className="text-xs font-medium text-slate-400 block">Edit Copies</span>
                        Navigate to Asset Hub
                      </div>
                      <ArrowRight className="w-5 h-5 text-slate-400 group-hover:translate-x-1 transition-transform" />
                    </button>

                    <button
                      onClick={() => setActiveTab('calendar')}
                      className="w-full flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-200 text-left font-bold text-slate-700 hover:bg-slate-100 hover:border-slate-300 transition-all group"
                    >
                      <div>
                        <span className="text-xs font-medium text-slate-400 block">View Queues</span>
                        Open Content Calendar
                      </div>
                      <ArrowRight className="w-5 h-5 text-slate-400 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>

                  <div className="border-t border-slate-100 pt-4 text-center">
                    <p className="text-xs text-slate-400 font-semibold leading-relaxed">
                      Need custom prompts? Set your custom Gemini API key in Settings to unlock the full LLM capabilities.
                    </p>
                  </div>
                </div>

              </div>

            </div>
          )}

          {/* TAB 2: INGEST CONTENT */}
          {activeTab === 'ingest' && (
            <div className="max-w-4xl mx-auto bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden animate-fadeIn">
              
              <div className="bg-gradient-to-r from-indigo-900 to-indigo-950 p-8 text-white flex justify-between items-center">
                <div>
                  <h3 className="text-2xl font-black">AI Content Ingestion Panel</h3>
                  <p className="text-xs text-indigo-300 font-semibold mt-1">Upload your article, transcript, video outline, or webinar notes to trigger repurposing</p>
                </div>
                <button
                  type="button"
                  onClick={loadDemoData}
                  className="bg-indigo-600/40 hover:bg-indigo-600/60 border border-indigo-500/50 text-indigo-200 hover:text-white text-xs font-extrabold px-4 py-2 rounded-xl transition-all"
                >
                  ⚡ Auto Load Demo Data
                </button>
              </div>

              {isAnalyzing ? (
                // Analysis Loading Screen
                <div className="p-16 flex flex-col items-center justify-center text-center min-h-[500px]">
                  <div className="relative w-24 h-24 mb-8">
                    <div className="absolute inset-0 rounded-full border-4 border-indigo-200 animate-pulse"></div>
                    <div className="absolute inset-0 rounded-full border-4 border-t-indigo-600 animate-spin"></div>
                    <Sparkles className="w-8 h-8 text-indigo-600 absolute inset-0 m-auto animate-bounce" />
                  </div>
                  
                  <h4 className="text-xl font-extrabold text-slate-800 mb-2">Analyzing Content with TriNova Engine...</h4>
                  <p className="text-sm font-semibold text-indigo-600 mb-8 h-5">
                    Step {analysisStep + 1} of 8: {
                      [
                        "Uploading raw content...",
                        "Analyzing content themes and structures...",
                        "Configuring target tone preferences...",
                        "Executing Gemini API transformation engine...",
                        "Generating tailored assets for social channels...",
                        "Computing predictive virality metrics...",
                        "Assembling monetization suggestions...",
                        "Wrapping assets in database..."
                      ][analysisStep]
                    }
                  </p>

                  <div className="w-80 bg-slate-100 h-2.5 rounded-full overflow-hidden mb-6">
                    <div 
                      className="h-full bg-gradient-to-r from-indigo-500 to-violet-600 transition-all duration-300"
                      style={{ width: `${((analysisStep + 1) / 8) * 100}%` }}
                    ></div>
                  </div>

                  <div className="max-w-md bg-slate-50 border border-slate-200 rounded-2xl p-4 text-xs font-medium text-slate-500">
                    Our platform uses Gemini 1.5/2.5 Flash to automatically rewrite long content into channel-optimized snippets while preserving tone guidelines.
                  </div>
                </div>
              ) : (
                // Input Form
                <form onSubmit={handleRepurpose} className="p-8 space-y-6">
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    
                    <div className="space-y-2 md:col-span-2">
                      <label className="text-xs font-extrabold uppercase text-slate-400 tracking-wider">Source Content Title</label>
                      <input 
                        type="text" 
                        value={title} 
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="e.g. Scaling SaaS to $10k MRR or How to build links in 2026"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-semibold"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-extrabold uppercase text-slate-400 tracking-wider">Source Content Type</label>
                      <select 
                        value={sourceType}
                        onChange={(e) => setSourceType(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-bold text-slate-600 bg-white"
                      >
                        <option value="blog">Blog Post</option>
                        <option value="podcast">Podcast Transcript</option>
                        <option value="video">Video Outline/Script</option>
                        <option value="webinar">Webinar Notes</option>
                        <option value="outline">Raw Notes/Outline</option>
                      </select>
                    </div>

                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    
                    <div className="space-y-2">
                      <label className="text-xs font-extrabold uppercase text-slate-400 tracking-wider">Target Voice Tone</label>
                      <select 
                        value={tone}
                        onChange={(e) => setTone(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-bold text-slate-600 bg-white"
                      >
                        <option value="professional">Professional & Direct</option>
                        <option value="casual">Casual & Story-driven</option>
                        <option value="witty">Witty, Bold & Direct</option>
                        <option value="academic">Academic & Analytical</option>
                        <option value="inspirational">Inspirational & Motivational</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-extrabold uppercase text-slate-400 tracking-wider">Target Audience (Optional)</label>
                      <input 
                        type="text" 
                        value={audience} 
                        onChange={(e) => setAudience(e.target.value)}
                        placeholder="e.g. Young professionals, Startup marketers"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-semibold"
                      />
                    </div>

                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-extrabold uppercase text-slate-400 tracking-wider flex justify-between">
                      <span>Source Content Text</span>
                      <span className="font-semibold text-slate-400 lowercase">{originalText.length} characters</span>
                    </label>
                    <textarea 
                      value={originalText}
                      onChange={(e) => setOriginalText(e.target.value)}
                      placeholder="Paste your blog post content, podcast transcripts, outline text, or notes here. The larger and more detailed the input, the better and more specific the platform-optimized assets will be..."
                      className="w-full h-64 px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium leading-relaxed"
                      required
                    />
                  </div>

                  <div className="flex justify-end gap-4 border-t border-slate-100 pt-6">
                    <button
                      type="button"
                      onClick={() => {
                        setTitle('');
                        setOriginalText('');
                        setAudience('');
                      }}
                      className="px-6 py-3 rounded-xl border border-slate-200 text-sm font-bold text-slate-500 hover:bg-slate-50 transition-all"
                    >
                      Clear Inputs
                    </button>
                    <button
                      type="submit"
                      className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-indigo-500 text-white px-8 py-3 rounded-xl text-sm font-extrabold hover:shadow-lg hover:shadow-indigo-600/20 active:scale-95 transition-all"
                    >
                      <Sparkles className="w-4 h-4 animate-pulse" />
                      Repurpose & Generate Assets
                    </button>
                  </div>

                </form>
              )}

            </div>
          )}

          {/* TAB 3: ASSET HUB */}
          {activeTab === 'assets' && (
            <div className="space-y-8 animate-fadeIn">
              
              {assets.length === 0 ? (
                // Empty state
                <div className="max-w-md mx-auto text-center py-20 bg-white border border-slate-200 rounded-3xl shadow-sm p-8 space-y-6">
                  <div className="w-20 h-20 bg-indigo-50 text-indigo-600 flex items-center justify-center rounded-2xl mx-auto shadow-inner">
                    <Files className="w-10 h-10" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-xl font-extrabold text-slate-800">No Assets Generated Yet</h4>
                    <p className="text-sm font-semibold text-slate-400">
                      Ingest your first source content or load the demo text to auto-generate platform copies.
                    </p>
                  </div>
                  <div className="flex justify-center gap-4">
                    <button
                      onClick={() => setActiveTab('ingest')}
                      className="bg-indigo-600 text-white font-bold px-6 py-2.5 rounded-xl text-sm hover:shadow-lg hover:shadow-indigo-600/20 active:scale-95 transition-all"
                    >
                      Go to Ingestion
                    </button>
                    <button
                      onClick={() => {
                        loadDemoData();
                        setActiveTab('ingest');
                      }}
                      className="bg-slate-100 hover:bg-slate-200 font-bold px-6 py-2.5 rounded-xl text-sm text-slate-600 transition-all"
                    >
                      Load Demo
                    </button>
                  </div>
                </div>
              ) : (
                // Asset Hub Interface
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
                  
                  {/* Left Column: Platform selection list */}
                  <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 space-y-2">
                    <h4 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest mb-4 px-2">Select Platform</h4>
                    {['linkedin', 'twitter', 'instagram', 'newsletter', 'blog_outline'].map((p) => {
                      const meta = getPlatformMeta(p);
                      const asset = assets.find(a => a.platform === p);
                      return (
                        <button
                          key={p}
                          onClick={() => setActivePlatform(p)}
                          className={`w-full flex items-center justify-between p-3 rounded-xl font-bold transition-all ${
                            activePlatform === p 
                              ? 'bg-slate-900 text-white shadow-md' 
                              : 'text-slate-600 hover:bg-slate-50'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <span className={`p-1.5 rounded-lg text-white ${meta.color}`}>{meta.icon}</span>
                            <span className="text-sm">{meta.name}</span>
                          </div>
                          {asset && (
                            <span className={`text-xs px-2.5 py-0.5 rounded-full font-extrabold ${activePlatform === p ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-indigo-600'}`}>
                              {asset.virality_score}%
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Middle Area: Rich Text Editor */}
                  {selectedAsset ? (
                    <div className="lg:col-span-2 space-y-6">
                      
                      {/* Editor Container */}
                      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col min-h-[500px]">
                        <div className="bg-slate-50 border-b border-slate-200 px-6 py-4 flex justify-between items-center">
                          <div className="flex items-center gap-2">
                            <span className={`p-1.5 rounded-lg text-white ${getPlatformMeta(selectedAsset.platform).color}`}>
                              {getPlatformMeta(selectedAsset.platform).icon}
                            </span>
                            <h4 className="font-extrabold text-slate-800">Generated Copy</h4>
                          </div>
                          
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => copyToClipboard(selectedAsset.content_text)}
                              className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-200 rounded-lg transition-all"
                              title="Copy to Clipboard"
                            >
                              <Copy className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => {
                                setAssetToSchedule(selectedAsset);
                                setScheduleDate(new Date().toISOString().split('T')[0]);
                                setShowScheduleModal(true);
                              }}
                              className="flex items-center gap-1 bg-indigo-50 border border-indigo-200 text-indigo-600 font-bold px-3 py-1.5 rounded-xl text-xs hover:bg-indigo-100 transition-all"
                            >
                              <CalendarIcon className="w-3.5 h-3.5" />
                              Schedule
                            </button>
                          </div>
                        </div>

                        <textarea
                          value={editText}
                          onChange={(e) => setEditText(e.target.value)}
                          className="flex-1 p-6 font-mono text-sm leading-relaxed border-none focus:outline-none resize-none min-h-[350px]"
                        />

                        <div className="bg-slate-50 border-t border-slate-200 px-6 py-4 flex justify-between items-center">
                          <p className="text-xs font-semibold text-slate-400">
                            *Editing text and saving automatically refines predictive virality scores.
                          </p>
                          <button
                            onClick={handleSaveAssetEdits}
                            disabled={isSavingAsset}
                            className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold px-5 py-2.5 rounded-xl shadow-md disabled:opacity-50 transition-all"
                          >
                            {isSavingAsset ? "Saving..." : "Save Edits"}
                          </button>
                        </div>
                      </div>
                      
                    </div>
                  ) : (
                    <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-8 text-center flex flex-col justify-center items-center min-h-[450px]">
                      <AlertCircle className="w-12 h-12 text-slate-300 mb-4" />
                      <p className="font-bold text-slate-500">Asset not found for this platform.</p>
                    </div>
                  )}

                  {/* Right Column: AI Insights */}
                  {selectedAsset && (
                    <div className="space-y-6">
                      
                      {/* Virality Score Card */}
                      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-6">
                        <h4 className="font-extrabold text-sm text-slate-800 uppercase tracking-widest flex items-center gap-2">
                          <TrendingUp className="w-4 h-4 text-indigo-500" />
                          Virality Analytics
                        </h4>
                        
                        <div className="flex items-center gap-4">
                          <div className="relative w-20 h-20 flex items-center justify-center">
                            {/* SVG Circle Gauge */}
                            <svg className="w-full h-full transform -rotate-90">
                              <circle 
                                cx="40" 
                                cy="40" 
                                r="34" 
                                stroke="#f1f5f9" 
                                strokeWidth="6" 
                                fill="transparent" 
                              />
                              <circle 
                                cx="40" 
                                cy="40" 
                                r="34" 
                                stroke="url(#scoreGrad)" 
                                strokeWidth="6" 
                                fill="transparent" 
                                strokeDasharray={2 * Math.PI * 34}
                                strokeDashoffset={2 * Math.PI * 34 * (1 - selectedAsset.virality_score / 100)}
                                strokeLinecap="round"
                              />
                              <defs>
                                <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                  <stop offset="0%" stopColor="#4f46e5" />
                                  <stop offset="100%" stopColor="#aa3bff" />
                                </linearGradient>
                              </defs>
                            </svg>
                            <span className="absolute font-black text-xl text-slate-800">{selectedAsset.virality_score}</span>
                          </div>
                          <div>
                            <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full">Score Rank</span>
                            <h5 className="font-bold text-sm text-slate-700 mt-1">High-Potential Asset</h5>
                            <p className="text-xs text-slate-400 font-semibold">Predicted top 15% in engagement</p>
                          </div>
                        </div>

                        {/* Breakdown Metrics */}
                        <div className="space-y-3 pt-2">
                          {[
                            { name: "Hook Strength", key: "hook" },
                            { name: "Readability", key: "readability" },
                            { name: "Trend Alignment", key: "trend_alignment" },
                            { name: "Shares Potential", key: "shares_potential" }
                          ].map((item) => {
                            const val = selectedAsset.virality_breakdown[item.key] || 75;
                            return (
                              <div key={item.key} className="space-y-1">
                                <div className="flex justify-between text-xs font-semibold text-slate-500">
                                  <span>{item.name}</span>
                                  <span className="font-bold text-slate-700">{val}%</span>
                                </div>
                                <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                                  <div className="bg-indigo-600 h-full rounded-full" style={{ width: `${val}%` }}></div>
                                </div>
                              </div>
                            );
                          })}
                        </div>

                        {/* Improvement points */}
                        <div className="border-t border-slate-100 pt-4 space-y-2">
                          <span className="text-xs font-extrabold text-slate-400 uppercase tracking-widest block">AI Refinement Tips</span>
                          <ul className="space-y-2">
                            {selectedAsset.virality_breakdown.reasons?.map((reason, idx) => (
                              <li key={idx} className="text-xs font-semibold text-slate-500 flex items-start gap-1.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5 flex-shrink-0"></span>
                                {reason}
                              </li>
                            )) || <li className="text-xs font-semibold text-slate-500">Refine content copy to increase readability.</li>}
                          </ul>
                        </div>
                      </div>

                      {/* Monetization Card */}
                      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
                        <h4 className="font-extrabold text-sm text-slate-800 uppercase tracking-widest flex items-center gap-2">
                          <DollarSign className="w-4 h-4 text-indigo-500" />
                          Monetization Guidance
                        </h4>

                        <div className="space-y-3">
                          <div>
                            <span className="text-xs font-bold text-indigo-500">Sponsorship Slot</span>
                            <p className="text-xs font-semibold text-slate-600 mt-0.5 leading-relaxed">
                              {selectedAsset.monetization_guidance.sponsorship_idea || "Suggest placing software tool reference mid-post."}
                            </p>
                          </div>
                          <div>
                            <span className="text-xs font-bold text-indigo-500">Product Mention Prompt</span>
                            <p className="text-xs font-semibold text-slate-600 mt-0.5 leading-relaxed">
                              {selectedAsset.monetization_guidance.product_mention || "Link natural leads to templates in bios."}
                            </p>
                          </div>
                          <div>
                            <span className="text-xs font-bold text-indigo-500 block mb-1">Recommended Revenue Paths</span>
                            <div className="flex flex-wrap gap-1.5">
                              {selectedAsset.monetization_guidance.revenue_paths?.map((path, idx) => (
                                <span key={idx} className="text-[10px] font-bold text-indigo-700 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded-md">
                                  {path}
                                </span>
                              )) || <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded-md">Affiliates</span>}
                            </div>
                          </div>
                        </div>
                      </div>

                    </div>
                  )}

                </div>
              )}

            </div>
          )}

          {/* TAB 4: CONTENT CALENDAR */}
          {activeTab === 'calendar' && (
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 space-y-6 animate-fadeIn">
              
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-xl font-bold text-slate-800">Content Schedule Queue</h3>
                  <p className="text-xs text-slate-400 font-semibold mt-1">Cross-platform timing cadence manager</p>
                </div>
                
                {assets.length > 0 && (
                  <button
                    onClick={() => {
                      setAssetToSchedule(assets[0]);
                      setScheduleDate(new Date().toISOString().split('T')[0]);
                      setShowScheduleModal(true);
                    }}
                    className="flex items-center gap-2 bg-indigo-50 border border-indigo-200 text-indigo-600 px-4 py-2 rounded-xl text-sm font-semibold hover:bg-indigo-100 transition-all animate-pulse"
                  >
                    <Plus className="w-4 h-4" />
                    Queue Post
                  </button>
                )}
              </div>

              {calendarEvents.length === 0 ? (
                <div className="text-center py-12 border-2 border-dashed border-slate-200 rounded-2xl p-6">
                  <CalendarIcon className="w-10 h-10 text-slate-300 mx-auto mb-3" />
                  <p className="text-sm font-bold text-slate-500">No events scheduled yet.</p>
                  <p className="text-xs text-slate-400 mt-1 mb-4">Go to the Asset Hub or click Queue Post to auto-schedule optimized outputs.</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 text-xs font-bold text-slate-400 uppercase">
                        <th className="py-3 px-4">Asset Title</th>
                        <th className="py-3 px-4">Channel</th>
                        <th className="py-3 px-4">Scheduled Date & Time</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {calendarEvents.map((evt) => {
                        const meta = getPlatformMeta(evt.asset?.platform || 'linkedin');
                        const scheduledTime = new Date(evt.scheduled_time);
                        return (
                          <tr key={evt.id} className="text-sm hover:bg-slate-50/50 transition-colors">
                            <td className="py-4 px-4 font-bold text-slate-700 max-w-xs truncate">
                              {evt.asset?.content_text || "Repurposed Content Asset"}
                            </td>
                            <td className="py-4 px-4">
                              <span className={`inline-flex items-center gap-1.5 text-xs font-extrabold px-2.5 py-0.5 rounded-full ${meta.light} ${meta.text}`}>
                                {meta.icon}
                                {meta.name}
                              </span>
                            </td>
                            <td className="py-4 px-4 font-semibold text-slate-500">
                              {scheduledTime.toLocaleDateString()} at {scheduledTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </td>
                            <td className="py-4 px-4">
                              <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                                evt.status === 'published' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                              }`}>
                                {evt.status}
                              </span>
                            </td>
                            <td className="py-4 px-4 text-right">
                              <div className="flex justify-end gap-2">
                                <button
                                  onClick={async () => {
                                    // Publish event
                                    try {
                                      const res = await fetch(`${API_BASE}/assets/${evt.asset_id}/schedule`, {
                                        method: "POST",
                                        headers: { "Content-Type": "application/json" },
                                        body: JSON.stringify({
                                          scheduled_time: evt.scheduled_time,
                                          status: "published"
                                        })
                                      });
                                      if (res.ok) {
                                        showToast("Post published successfully!");
                                        fetchCalendarEvents();
                                      }
                                    } catch (err) {
                                      console.error(err);
                                    }
                                  }}
                                  disabled={evt.status === 'published'}
                                  className="text-xs font-bold text-emerald-600 hover:text-emerald-800 disabled:opacity-50 transition-colors"
                                >
                                  Publish Now
                                </button>
                                <button
                                  onClick={() => handleDeleteEvent(evt.id)}
                                  className="text-slate-400 hover:text-red-600 p-1 hover:bg-slate-100 rounded transition-all"
                                  title="Delete Event"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Dynamic simulated calendar monthly grid view for visual wow */}
              <div className="border border-slate-200 rounded-2xl p-4 bg-slate-50">
                <span className="text-xs font-extrabold text-slate-400 uppercase tracking-widest block mb-4">Calendar Map Preview</span>
                <div className="grid grid-cols-7 gap-2 text-center text-xs font-bold text-slate-400 border-b border-slate-200 pb-2 mb-2">
                  <span>Sun</span><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span>
                </div>
                <div className="grid grid-cols-7 gap-2 h-48">
                  {Array.from({ length: 35 }).map((_, i) => {
                    const dayNum = (i % 30) + 1;
                    const isToday = dayNum === new Date().getDate();
                    // Check if any events schedule on this mock index day
                    const dayEvents = calendarEvents.filter(e => new Date(e.scheduled_time).getDate() === dayNum);
                    
                    return (
                      <div 
                        key={i} 
                        className={`p-1.5 rounded-lg border flex flex-col items-start justify-between min-h-[48px] text-[10px] ${
                          isToday ? 'bg-indigo-50 border-indigo-300 text-indigo-700 font-extrabold' : 'bg-white border-slate-200 text-slate-600'
                        }`}
                      >
                        <span>{dayNum}</span>
                        <div className="flex gap-0.5 flex-wrap w-full mt-1">
                          {dayEvents.map(e => (
                            <span key={e.id} className={`w-2 h-2 rounded-full ${getPlatformMeta(e.asset?.platform || 'linkedin').color}`} title={e.asset?.platform}></span>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>
          )}

          {/* TAB 5: PERFORMANCE ANALYTICS */}
          {activeTab === 'analytics' && (
            <div className="space-y-8 animate-fadeIn">
              
              {/* Aggregated Overview */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Impressions</span>
                    <Eye className="w-5 h-5 text-indigo-500" />
                  </div>
                  <h4 className="text-2xl font-black text-slate-800 mt-2">{analytics.summary.total_views.toLocaleString()}</h4>
                  <p className="text-xs font-semibold text-emerald-600 mt-1">▲ 14.5% compared to baseline</p>
                </div>
                
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Clickthroughs</span>
                    <MousePointerClick className="w-5 h-5 text-indigo-500" />
                  </div>
                  <h4 className="text-2xl font-black text-slate-800 mt-2">{analytics.summary.total_clicks.toLocaleString()}</h4>
                  <p className="text-xs font-semibold text-emerald-600 mt-1">▲ 8.2% click efficiency</p>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Revenue Conversions</span>
                    <Target className="w-5 h-5 text-indigo-500" />
                  </div>
                  <h4 className="text-2xl font-black text-slate-800 mt-2">{analytics.summary.total_conversions}</h4>
                  <p className="text-xs font-semibold text-slate-400 mt-1">Avg 12.1% sales conversions</p>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Calculated Time Saved</span>
                    <Clock className="w-5 h-5 text-indigo-500" />
                  </div>
                  <h4 className="text-2xl font-black text-slate-800 mt-2">{analytics.summary.time_saved_hours} hrs</h4>
                  <p className="text-xs font-semibold text-indigo-600 mt-1">80% automation multiplier</p>
                </div>
              </div>

              {/* High-Fidelity SVG Charts */}
              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-6">
                <div>
                  <h4 className="font-extrabold text-lg text-slate-800">7-Day Engagement Trend</h4>
                  <p className="text-xs text-slate-400 font-medium">Daily views comparison for repurposed distribution copies</p>
                </div>

                {/* SVG Line Chart */}
                <div className="h-64 w-full border border-slate-100 rounded-xl p-4 bg-slate-50 relative flex flex-col justify-between">
                  <svg className="w-full h-48 overflow-visible" viewBox="0 0 700 200">
                    <defs>
                      <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#6366f1" stopOpacity="0.3"/>
                        <stop offset="100%" stopColor="#6366f1" stopOpacity="0.0"/>
                      </linearGradient>
                    </defs>

                    {/* Grid lines */}
                    <line x1="0" y1="0" x2="700" y2="0" stroke="#e2e8f0" strokeDasharray="4 4" />
                    <line x1="0" y1="50" x2="700" y2="50" stroke="#e2e8f0" strokeDasharray="4 4" />
                    <line x1="0" y1="100" x2="700" y2="100" stroke="#e2e8f0" strokeDasharray="4 4" />
                    <line x1="0" y1="150" x2="700" y2="150" stroke="#e2e8f0" strokeDasharray="4 4" />
                    <line x1="0" y1="200" x2="700" y2="200" stroke="#cbd5e1" strokeWidth="1.5" />

                    {/* Chart path data */}
                    {/* Generates coordinate points from data: date, views */}
                    {analytics.trends.length > 0 && (() => {
                      const points = analytics.trends.map((item, idx) => {
                        const x = (idx * 116);
                        // Scale views value (assume max 10000 -> 200px height)
                        const y = 200 - (item.views / 10000) * 180;
                        return { x, y };
                      });
                      const d = points.reduce((acc, p, idx) => 
                        idx === 0 ? `M ${p.x} ${p.y}` : `${acc} L ${p.x} ${p.y}`, ""
                      );
                      const areaD = `${d} L ${points[points.length-1].x} 200 L ${points[0].x} 200 Z`;
                      
                      return (
                        <>
                          <path d={areaD} fill="url(#chartGrad)" />
                          <path d={d} fill="none" stroke="#4f46e5" strokeWidth="3.5" strokeLinecap="round" />
                          {points.map((p, idx) => (
                            <g key={idx} className="group cursor-pointer">
                              <circle cx={p.x} cy={p.y} r="5.5" fill="#4f46e5" stroke="#ffffff" strokeWidth="2.5" />
                              <circle cx={p.x} cy={p.y} r="10" fill="#4f46e5" fillOpacity="0.1" className="opacity-0 group-hover:opacity-100 transition-opacity" />
                              <text x={p.x - 20} y={p.y - 12} fill="#1e293b" className="text-[10px] font-bold opacity-0 group-hover:opacity-100 bg-white p-1 rounded transition-opacity pointer-events-none">
                                {analytics.trends[idx].views.toLocaleString()} views
                              </text>
                            </g>
                          ))}
                        </>
                      );
                    })()}
                  </svg>

                  {/* X axis labels */}
                  <div className="flex justify-between px-2 text-[10px] font-bold text-slate-400 uppercase">
                    {analytics.trends.map((item, idx) => (
                      <span key={idx} style={{ width: '100px', textAlign: idx === 0 ? 'left' : idx === analytics.trends.length - 1 ? 'right' : 'center' }}>
                        {item.date}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-4 flex items-center justify-between text-xs text-slate-400 font-semibold">
                  <span>*Data simulates views tracked across multiple platform redirects and cookies.</span>
                  <div className="flex gap-4">
                    <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-indigo-600"></span> Views</span>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* TAB 6: SETTINGS */}
          {activeTab === 'settings' && (
            <div className="max-w-2xl mx-auto space-y-8 animate-fadeIn">
              
              {/* API Configuration */}
              <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8 space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-slate-800">Gemini LLM Settings</h3>
                  <p className="text-xs text-slate-400 font-semibold mt-1">Integrate the real Google Gemini models to unlock advanced prompt adaptation</p>
                </div>

                <form onSubmit={handleSaveConfig} className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-xs font-extrabold uppercase text-slate-400 tracking-wider">Gemini API Key</label>
                    <input 
                      type="password" 
                      value={apiKey} 
                      onChange={(e) => setApiKey(e.target.value)}
                      placeholder="AIzaSy..."
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-semibold"
                    />
                  </div>

                  <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex gap-3 items-start text-xs font-medium text-slate-500 leading-relaxed">
                    <AlertCircle className="w-5 h-5 text-indigo-500 flex-shrink-0" />
                    <div>
                      <p className="font-bold text-slate-700">Where to find your API Key?</p>
                      <p className="mt-1">
                        Go to Google AI Studio, log in with your Google account, and click "Get API Key". The key will be stored securely in a local `.env` file for the backend server.
                      </p>
                    </div>
                  </div>

                  <div className="flex justify-end gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setEngineMode('mock');
                        setApiKey('');
                        showToast("Switched back to offline mock mode.");
                      }}
                      className="px-5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-500 hover:bg-slate-50 transition-all"
                    >
                      Use Offline Mock
                    </button>
                    <button
                      type="submit"
                      className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold px-6 py-2.5 rounded-xl shadow-md transition-all"
                    >
                      Save Configuration
                    </button>
                  </div>
                </form>
              </div>

              {/* Developer Team Credits */}
              <div className="bg-gradient-to-tr from-slate-900 to-indigo-950 rounded-3xl p-6 text-white shadow-md text-center space-y-4">
                <h4 className="font-extrabold text-sm uppercase tracking-widest text-indigo-300">About the Prototype</h4>
                <p className="text-xs text-slate-300 max-w-md mx-auto leading-relaxed font-semibold">
                  Built as a high-fidelity proof-of-concept for TriNova Content Repurposing Engine AI, satisfying all requirements of the product design brief.
                </p>
                <div className="text-[10px] text-slate-500 font-bold uppercase">
                  Version 1.0.0 • TriNova
                </div>
              </div>

            </div>
          )}

        </div>

      </main>

      {/* SCHEDULE MODAL (PORTAL SIMULATOR) */}
      {showScheduleModal && assetToSchedule && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-3xl border border-slate-200 w-full max-w-md p-6 space-y-6 shadow-2xl scale-in">
            <div className="flex justify-between items-center border-b border-slate-100 pb-4">
              <h4 className="font-extrabold text-slate-800 flex items-center gap-2">
                <CalendarIcon className="w-5 h-5 text-indigo-500" />
                Schedule Asset
              </h4>
              <button 
                onClick={() => setShowScheduleModal(false)}
                className="text-slate-400 hover:text-slate-600 text-lg font-bold"
              >
                &times;
              </button>
            </div>

            <div className="space-y-4">
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex gap-3 items-center">
                <span className={`p-1.5 rounded-lg text-white ${getPlatformMeta(assetToSchedule.platform).color}`}>
                  {getPlatformMeta(assetToSchedule.platform).icon}
                </span>
                <div className="overflow-hidden">
                  <span className="text-xs font-bold text-slate-400 block uppercase tracking-wider">Selected Platform</span>
                  <span className="text-sm font-bold text-slate-700 truncate block">{getPlatformMeta(assetToSchedule.platform).name} Copy</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-extrabold uppercase text-slate-400 tracking-wider">Date</label>
                  <input 
                    type="date" 
                    value={scheduleDate} 
                    onChange={(e) => setScheduleDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm font-bold text-slate-600"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-extrabold uppercase text-slate-400 tracking-wider">Optimal Time</label>
                  <input 
                    type="time" 
                    value={scheduleTime} 
                    onChange={(e) => setScheduleTime(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm font-bold text-slate-600"
                    required
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                onClick={() => setShowScheduleModal(false)}
                className="px-5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-500 hover:bg-slate-50 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleScheduleAsset}
                className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold px-6 py-2.5 rounded-xl shadow-md transition-all"
              >
                Confirm Schedule
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;
