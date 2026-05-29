import { useState, useEffect, useRef } from "react";
import {
  LayoutDashboard, Users, CheckSquare, Inbox, Settings,
  LogOut, Bell, Search, TrendingUp, BarChart2, Activity,
  Calendar, Plus, ChevronRight, MoreHorizontal, Eye, EyeOff,
  ArrowUpRight, Briefcase, Clock, AlertCircle, CheckCircle2,
  XCircle, Menu, X, FileText, HelpCircle, User, Camera,
  Save, Edit3, Phone, MapPin, Building2, Sparkles, Zap,
  Target, Award, Shield, ChevronDown, Filter, Download,
  RefreshCw, Star, TrendingDown, Layers
} from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  PieChart as RechartsPie, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend, RadialBarChart, RadialBar
} from "recharts";

// ─── DATA ─────────────────────────────────────────────────────
const areaData = [
  { day: "Mon", tasks: 12, done: 9 },
  { day: "Tue", tasks: 18, done: 15 },
  { day: "Wed", tasks: 14, done: 10 },
  { day: "Thu", tasks: 22, done: 20 },
  { day: "Fri", tasks: 16, done: 14 },
  { day: "Sat", tasks: 8,  done: 7  },
  { day: "Sun", tasks: 5,  done: 5  },
];

const revenueData = [
  { month: "Jan", revenue: 28000, expenses: 18000 },
  { month: "Feb", revenue: 34000, expenses: 21000 },
  { month: "Mar", revenue: 29000, expenses: 19000 },
  { month: "Apr", revenue: 41000, expenses: 24000 },
  { month: "May", revenue: 38000, expenses: 22000 },
  { month: "Jun", revenue: 52000, expenses: 28000 },
];

const lineData = [
  { week: "W1", completed: 32, assigned: 40 },
  { week: "W2", completed: 28, assigned: 35 },
  { week: "W3", completed: 45, assigned: 50 },
  { week: "W4", completed: 38, assigned: 42 },
  { week: "W5", completed: 52, assigned: 58 },
  { week: "W6", completed: 48, assigned: 55 },
];

const pieData = [
  { name: "On Track", value: 58, color: "#6366f1" },
  { name: "At Risk",  value: 24, color: "#f59e0b" },
  { name: "Off Track",value: 18, color: "#ef4444" },
];

const PROJECTS_DATA = [
  { id:1, name:"Marketing Page Redesign", status:"On Track",  progress:100, owner:"Faith",   due:"14 Mar", team:["FA","KE"], desc:"Full redesign of the marketing site." },
  { id:2, name:"Mobile App v2.0",         status:"In Progress",progress:68, owner:"Kelvin",  due:"22 Mar", team:["KE","PR"], desc:"Second version of the mobile app."   },
  { id:3, name:"Pitch Deck",              status:"At Risk",   progress:70,  owner:"Precious",due:"19 Mar", team:["PR","FA"], desc:"Q2 investor pitch deck."              },
  { id:4, name:"New iOS Development",     status:"Off Track", progress:85,  owner:"James",   due:"25 Mar", team:["JA","KE"], desc:"Native iOS app development."          },
  { id:5, name:"Brand Identity",          status:"On Track",  progress:45,  owner:"Faith",   due:"30 Mar", team:["FA","PR"], desc:"Full brand identity refresh."         },
];

const TASKS_DATA = [
  { id:1, title:"Design Homepage",    due:"Thu, Nov 23", done:false, avatar:"FA", priority:"High",   tag:"Design"    },
  { id:2, title:"Sketsa Ilustrasi",   due:"Mon, Nov 15", done:true,  avatar:"KW", priority:"Medium", tag:"Design"    },
  { id:3, title:"Onboarding Design",  due:"Wed, Nov 15", done:false, avatar:"SW", priority:"High",   tag:"UX"        },
  { id:4, title:"Write API Docs",     due:"Fri, Nov 17", done:false, avatar:"AH", priority:"Low",    tag:"Dev"       },
  { id:5, title:"QA Testing Sprint",  due:"Mon, Nov 20", done:false, avatar:"JA", priority:"High",   tag:"QA"        },
  { id:6, title:"Deploy to Staging",  due:"Tue, Nov 21", done:true,  avatar:"KE", priority:"Medium", tag:"Dev"       },
];

const MEMBERS_DATA = [
  { name:"Faith",   role:"Owner",           avatar:"FA", color:"#6366f1", online:true,  tasks:24, projects:8  },
  { name:"Precious",role:"Web Designer",    avatar:"PR", color:"#8b5cf6", online:true,  tasks:18, projects:5  },
  { name:"Kelvin",  role:"Developer",       avatar:"KE", color:"#f59e0b", online:false, tasks:31, projects:7  },
  { name:"James",   role:"Project Manager", avatar:"JA", color:"#10b981", online:true,  tasks:15, projects:6  },
  { name:"Angela",  role:"QA Engineer",     avatar:"AN", color:"#06b6d4", online:false, tasks:22, projects:4  },
];

const NOTIFS_DATA = [
  { avatar:"FA", color:"#6366f1", text:"Faith joined team developers",    time:"2m ago",  unread:true  },
  { avatar:"PR", color:"#8b5cf6", text:"Precious joined team Designers",  time:"15m ago", unread:true  },
  { avatar:"JA", color:"#10b981", text:"James completed his task",        time:"1h ago",  unread:false },
  { avatar:"KE", color:"#f59e0b", text:"Kelvin yet to complete task",     time:"3h ago",  unread:false },
  { avatar:"FA", color:"#6366f1", text:"Faith joined team design",        time:"5h ago",  unread:false },
  { avatar:"AN", color:"#06b6d4", text:"Angela flagged a QA issue",       time:"6h ago",  unread:false },
];

const ACTIVITY_LOG = [
  { avatar:"FA", color:"#6366f1", action:"created project",  target:"Brand Identity",          time:"Today, 9:14 AM",   type:"create" },
  { avatar:"KE", color:"#f59e0b", action:"completed task",   target:"API Integration",         time:"Today, 8:50 AM",   type:"done"   },
  { avatar:"PR", color:"#8b5cf6", action:"updated design",   target:"Marketing Page Redesign", time:"Yesterday, 5:30 PM",type:"edit"  },
  { avatar:"JA", color:"#10b981", action:"added member",     target:"Angela Smith",            time:"Yesterday, 3:10 PM",type:"member"},
  { avatar:"FA", color:"#6366f1", action:"left a comment",   target:"Pitch Deck",              time:"Yesterday, 1:45 PM",type:"comment"},
  { avatar:"KE", color:"#f59e0b", action:"pushed code",      target:"Mobile App v2.0",         time:"Nov 18, 11:20 AM", type:"code"  },
  { avatar:"PR", color:"#8b5cf6", action:"uploaded assets",  target:"Brand Identity",          time:"Nov 17, 4:00 PM",  type:"upload"},
  { avatar:"AN", color:"#06b6d4", action:"filed a bug",      target:"iOS Development",         time:"Nov 17, 2:30 PM",  type:"bug"   },
];

const navItems = [
  { icon: LayoutDashboard, label:"Dashboard", id:"dashboard", section:"main" },
  { icon: Activity,        label:"Activity",  id:"activity",  section:"main" },
  { icon: CheckSquare,     label:"Tasks",     id:"tasks",     section:"main" },
  { icon: Users,           label:"Teams",     id:"teams",     section:"main" },
  { icon: Inbox,           label:"Inbox",     id:"inbox",     section:"main" },
  { icon: FileText,        label:"Reports",   id:"reports",   section:"other"},
  { icon: Settings,        label:"Settings",  id:"settings",  section:"other"},
  { icon: HelpCircle,      label:"Support",   id:"support",   section:"other"},
];

// ─── HELPERS ──────────────────────────────────────────────────
const getInitials = (name="") => name.split(" ").map(n=>n[0]).join("").slice(0,2).toUpperCase()||"?";
const statusColor = (s) => ({
  "On Track":   { text:"text-emerald-600", bg:"bg-emerald-50",   bar:"bg-emerald-500", dot:"bg-emerald-500" },
  "In Progress":{ text:"text-indigo-600",  bg:"bg-indigo-50",    bar:"bg-indigo-500",  dot:"bg-indigo-500"  },
  "At Risk":    { text:"text-amber-600",   bg:"bg-amber-50",     bar:"bg-amber-500",   dot:"bg-amber-500"   },
  "Off Track":  { text:"text-red-600",     bg:"bg-red-50",       bar:"bg-red-400",     dot:"bg-red-400"     },
}[s] || { text:"text-slate-600", bg:"bg-slate-50", bar:"bg-slate-400", dot:"bg-slate-400" });

const priorityColor = (p) => ({
  High:   "text-red-600 bg-red-50",
  Medium: "text-amber-600 bg-amber-50",
  Low:    "text-emerald-600 bg-emerald-50",
}[p] || "text-slate-600 bg-slate-50");

// ─── TOOLTIP ──────────────────────────────────────────────────
const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-slate-100 rounded-2xl p-3 shadow-xl text-xs min-w-[120px]">
      <p className="font-bold text-slate-700 mb-2">{label}</p>
      {payload.map((p,i) => (
        <div key={i} className="flex items-center justify-between gap-3">
          <span className="flex items-center gap-1.5 text-slate-500">
            <span className="w-2 h-2 rounded-full" style={{background:p.color}}/>
            {p.name}
          </span>
          <span className="font-bold text-slate-800">
            {p.name?.toLowerCase().includes("rev") || p.name?.toLowerCase().includes("exp")
              ? `$${(p.value/1000).toFixed(0)}k` : p.value}
          </span>
        </div>
      ))}
    </div>
  );
};

// ─── AUTH — SHARED LAYOUT ─────────────────────────────────────
function AuthLayout({ children }) {
  return (
    <div className="min-h-screen flex overflow-hidden">
      {/* Left Panel */}
      <div className="hidden lg:flex flex-col justify-between w-[42%] bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-700 p-12 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{backgroundImage:"radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 20%, white 1px, transparent 1px)", backgroundSize:"40px 40px"}}/>
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-white/10 blur-3xl"/>
        <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-white/10 blur-3xl"/>
        <div className="relative flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center">
            <BarChart2 size={20} className="text-white"/>
          </div>
          <span className="text-white font-black text-xl tracking-tight">Arova</span>
        </div>
        <div className="relative">
          <p className="text-white/60 text-sm font-semibold tracking-widest uppercase mb-4">Project Intelligence</p>
          <h2 className="text-white font-black text-4xl leading-tight mb-5">
            Manage projects.<br/>Track progress.<br/>
            <span className="text-white/70">Ship faster.</span>
          </h2>
          <p className="text-white/60 text-base leading-relaxed mb-8">
            One platform for teams to collaborate, stay aligned, and get things done effortlessly.
          </p>
          <div className="flex gap-3">
            {[["24","Projects"],["148","Tasks"],["16","Members"]].map(([v,l])=>(
              <div key={l} className="bg-white/10 backdrop-blur rounded-2xl px-4 py-3 border border-white/20">
                <p className="text-white font-black text-xl">{v}</p>
                <p className="text-white/60 text-xs">{l}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="relative flex items-center gap-3">
          {MEMBERS_DATA.slice(0,4).map((m,i)=>(
            <div key={i} className="w-9 h-9 rounded-full border-2 border-white/40 flex items-center justify-center text-white text-xs font-bold" style={{background:m.color, marginLeft:i?"-8px":"0"}}>
              {m.avatar}
            </div>
          ))}
          <p className="text-white/70 text-sm ml-2">+12 team members</p>
        </div>
      </div>
      {/* Right Panel */}
      <div className="flex-1 flex items-center justify-center p-6 bg-slate-50">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="flex lg:hidden items-center gap-2 mb-8 justify-center">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center">
              <BarChart2 size={18} className="text-white"/>
            </div>
            <span className="font-black text-xl text-slate-800">Arova</span>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}

// ─── LOGIN ────────────────────────────────────────────────────
function LoginPage({ onLogin, onGoSignup }) {
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = (e) => {
    e.preventDefault(); setError("");
    if (!email||!pw) { setError("Please fill in all fields."); return; }
    setLoading(true);
    setTimeout(()=>{
      const users = JSON.parse(localStorage.getItem("arova_users")||"{}");
      const u = users[email];
      if (u && u.password===pw) { localStorage.setItem("arova_session",JSON.stringify(u)); onLogin(u); }
      else { setError("Incorrect email or password."); setLoading(false); }
    },700);
  };

  return (
    <AuthLayout>
      <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/80 border border-slate-100 p-8">
        <h1 className="text-2xl font-black text-slate-800 mb-1">Welcome back! 👋</h1>
        <p className="text-slate-500 text-sm mb-7">Sign in to your Arova workspace.</p>
        {error && <div className="mb-4 px-4 py-3 rounded-xl bg-red-50 border border-red-100 text-red-600 text-sm flex items-center gap-2"><AlertCircle size={14}/>{error}</div>}
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Email</label>
            <input value={email} onChange={e=>setEmail(e.target.value)} type="email" placeholder="you@company.com"
              className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 bg-slate-50 text-slate-800 text-sm placeholder-slate-400 focus:outline-none focus:border-indigo-400 focus:bg-white transition"/>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Password</label>
            <div className="relative">
              <input value={pw} onChange={e=>setPw(e.target.value)} type={showPw?"text":"password"} placeholder="••••••••"
                className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 bg-slate-50 text-slate-800 text-sm placeholder-slate-400 focus:outline-none focus:border-indigo-400 focus:bg-white transition pr-11"/>
              <button type="button" onClick={()=>setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                {showPw?<EyeOff size={16}/>:<Eye size={16}/>}
              </button>
            </div>
          </div>
          <button type="submit" disabled={loading}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 text-white font-bold text-sm shadow-lg shadow-indigo-200 hover:shadow-indigo-300 hover:from-indigo-600 hover:to-violet-700 transition-all disabled:opacity-60 mt-1">
            {loading?<span className="flex items-center justify-center gap-2"><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"/>Signing in…</span>:"Sign In"}
          </button>
        </form>
        <p className="text-center text-sm text-slate-500 mt-6">
          Don't have an account? <button onClick={onGoSignup} className="text-indigo-600 font-bold hover:text-indigo-700">Create one</button>
        </p>
      </div>
    </AuthLayout>
  );
}

// ─── SIGNUP ───────────────────────────────────────────────────
function SignupPage({ onSignup, onGoLogin }) {
  const [form, setForm] = useState({ name:"",email:"",phone:"",location:"",role:"",company:"",pw:"",confirm:"" });
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const set = (k,v) => setForm(f=>({...f,[k]:v}));

  const submit = (e) => {
    e.preventDefault(); setError("");
    if (!form.name||!form.email||!form.pw) { setError("Name, email and password are required."); return; }
    if (!/\S+@\S+\.\S+/.test(form.email)) { setError("Enter a valid email address."); return; }
    if (form.pw.length<6) { setError("Password must be at least 6 characters."); return; }
    if (form.pw!==form.confirm) { setError("Passwords do not match."); return; }
    setLoading(true);
    setTimeout(()=>{
      const users = JSON.parse(localStorage.getItem("arova_users")||"{}");
      if (users[form.email]) { setError("Email already registered."); setLoading(false); return; }
      const u = { name:form.name, email:form.email, phone:form.phone, location:form.location, role:form.role, company:form.company, password:form.pw, bio:"", createdAt:new Date().toISOString() };
      users[form.email]=u; localStorage.setItem("arova_users",JSON.stringify(users));
      localStorage.setItem("arova_session",JSON.stringify(u)); onSignup(u);
    },700);
  };

  const inp = "w-full px-4 py-3 rounded-xl border-2 border-slate-200 bg-slate-50 text-slate-800 text-sm placeholder-slate-400 focus:outline-none focus:border-indigo-400 focus:bg-white transition";
  const lbl = "block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5";

  return (
    <AuthLayout>
      <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/80 border border-slate-100 p-8">
        <h1 className="text-2xl font-black text-slate-800 mb-1">Create account ✨</h1>
        <p className="text-slate-500 text-sm mb-6">Join your team's workspace today.</p>
        {error && <div className="mb-4 px-4 py-3 rounded-xl bg-red-50 border border-red-100 text-red-600 text-sm flex items-center gap-2"><AlertCircle size={14}/>{error}</div>}
        <form onSubmit={submit} className="space-y-3">
          <div><label className={lbl}>Full Name *</label><input value={form.name} onChange={e=>set("name",e.target.value)} placeholder="Tosin Apapa" className={inp}/></div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className={lbl}>Phone</label><input value={form.phone} onChange={e=>set("phone",e.target.value)} placeholder="+234 800 0000" className={inp}/></div>
            <div><label className={lbl}>Location</label><input value={form.location} onChange={e=>set("location",e.target.value)} placeholder="Ibadan, NG" className={inp}/></div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className={lbl}>Role</label><input value={form.role} onChange={e=>set("role",e.target.value)} placeholder="Frontend Dev" className={inp}/></div>
            <div><label className={lbl}>Company</label><input value={form.company} onChange={e=>set("company",e.target.value)} placeholder="Acme Inc." className={inp}/></div>
          </div>
          <div><label className={lbl}>Email *</label><input value={form.email} onChange={e=>set("email",e.target.value)} type="email" placeholder="you@company.com" className={inp}/></div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={lbl}>Password *</label>
              <div className="relative">
                <input value={form.pw} onChange={e=>set("pw",e.target.value)} type={showPw?"text":"password"} placeholder="Min. 6 chars" className={inp+" pr-10"}/>
                <button type="button" onClick={()=>setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"><Eye size={14}/></button>
              </div>
            </div>
            <div><label className={lbl}>Confirm *</label><input value={form.confirm} onChange={e=>set("confirm",e.target.value)} type="password" placeholder="Repeat" className={inp}/></div>
          </div>
          <button type="submit" disabled={loading}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 text-white font-bold text-sm shadow-lg shadow-indigo-200 hover:from-indigo-600 hover:to-violet-700 transition-all disabled:opacity-60 mt-1">
            {loading?<span className="flex items-center justify-center gap-2"><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"/>Creating…</span>:"Create Account"}
          </button>
        </form>
        <p className="text-center text-sm text-slate-500 mt-5">
          Already have an account? <button onClick={onGoLogin} className="text-indigo-600 font-bold hover:text-indigo-700">Sign in</button>
        </p>
      </div>
    </AuthLayout>
  );
}

// ─── SIDEBAR ──────────────────────────────────────────────────
function Sidebar({ user, onLogout, activeNav, setActiveNav, collapsed, setCollapsed }) {
  const main = navItems.filter(n=>n.section==="main");
  const other = navItems.filter(n=>n.section==="other");

  return (
    <aside className={`${collapsed?"w-[72px]":"w-[230px]"} transition-all duration-300 flex flex-col bg-white border-r border-slate-100 h-screen flex-shrink-0 shadow-sm relative overflow-hidden`}>
      {/* Brand */}
      <div className="flex items-center gap-3 px-4 h-16 border-b border-slate-100 flex-shrink-0 overflow-hidden">
        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center flex-shrink-0 shadow-md shadow-indigo-200">
          <BarChart2 size={16} className="text-white"/>
        </div>
        {!collapsed && <span className="font-black text-lg text-slate-800 tracking-tight whitespace-nowrap">Arova</span>}
      </div>

      {/* Toggle btn */}
      <button onClick={()=>setCollapsed(!collapsed)}
        className="absolute top-5 -right-3 w-6 h-6 rounded-full bg-white border-2 border-slate-200 flex items-center justify-center z-10 shadow-sm hover:border-indigo-300 transition">
        <ChevronRight size={11} className={`text-indigo-500 transition-transform ${collapsed?"":"rotate-180"}`}/>
      </button>

      {/* Search */}
      {!collapsed && (
        <div className="mx-3 my-3 flex items-center gap-2 bg-slate-50 rounded-xl px-3 py-2 border border-slate-200">
          <Search size={13} className="text-slate-400 flex-shrink-0"/>
          <input placeholder="Search…" className="bg-transparent text-xs text-slate-600 placeholder-slate-400 outline-none w-full"/>
        </div>
      )}

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-2 py-1">
        {!collapsed && <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-3 py-2">Main Menu</p>}
        {main.map(({icon:Icon,label,id})=>(
          <button key={id} onClick={()=>setActiveNav(id)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all mb-0.5
              ${activeNav===id?"bg-indigo-600 text-white shadow-md shadow-indigo-200":"text-slate-500 hover:bg-slate-100 hover:text-slate-800"}
              ${collapsed?"justify-center":""}`}>
            <Icon size={17} className="flex-shrink-0"/>
            {!collapsed && <span>{label}</span>}
            {!collapsed && activeNav===id && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-white/60"/>}
          </button>
        ))}
        {!collapsed && <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-3 py-2 mt-2">Other</p>}
        {collapsed && <div className="my-2 h-px bg-slate-100 mx-2"/>}
        {other.map(({icon:Icon,label,id})=>(
          <button key={id} onClick={()=>setActiveNav(id)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all mb-0.5
              ${activeNav===id?"bg-indigo-600 text-white shadow-md shadow-indigo-200":"text-slate-500 hover:bg-slate-100 hover:text-slate-800"}
              ${collapsed?"justify-center":""}`}>
            <Icon size={17} className="flex-shrink-0"/>
            {!collapsed && <span>{label}</span>}
          </button>
        ))}
      </nav>

      {/* Upgrade card */}
      {!collapsed && (
        <div className="mx-3 mb-3 p-4 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles size={14}/>
            <span className="text-xs font-black">Used Capacity</span>
          </div>
          <div className="w-full bg-white/20 rounded-full h-1.5 mb-2">
            <div className="bg-white h-1.5 rounded-full w-[60%]"/>
          </div>
          <p className="text-[11px] opacity-70 mb-3">60 GB of 100 GB used</p>
          <button className="w-full text-xs font-bold py-1.5 rounded-lg bg-white/20 hover:bg-white/30 transition">Upgrade Plan</button>
        </div>
      )}

      {/* Profile */}
      <div className={`border-t border-slate-100 p-3 flex items-center gap-3 ${collapsed?"justify-center flex-col":""}`}>
        <button onClick={()=>setActiveNav("profile")}
          className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-400 to-violet-500 flex items-center justify-center text-white text-xs font-black flex-shrink-0 hover:ring-2 hover:ring-indigo-300 transition">
          {getInitials(user.name)}
        </button>
        {!collapsed && (
          <>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-slate-700 truncate">{user.name}</p>
              <p className="text-[11px] text-slate-400 truncate">{user.email}</p>
            </div>
            <button onClick={onLogout} title="Log out" className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 transition">
              <LogOut size={15}/>
            </button>
          </>
        )}
        {collapsed && (
          <button onClick={onLogout} title="Log out" className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 transition">
            <LogOut size={15}/>
          </button>
        )}
      </div>
    </aside>
  );
}

// ─── STAT CARD ────────────────────────────────────────────────
function StatCard({ label, value, change, up, icon:Icon, gradient }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center shadow-lg`}>
          <Icon size={19} className="text-white"/>
        </div>
        <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${up?"bg-emerald-50 text-emerald-600":"bg-red-50 text-red-500"}`}>
          {up?"↑":"↓"} {change}
        </span>
      </div>
      <p className="text-2xl font-black text-slate-800">{value}</p>
      <p className="text-xs text-slate-500 mt-1 font-medium">{label}</p>
    </div>
  );
}

// ─── DASHBOARD ────────────────────────────────────────────────
function Dashboard({ user, setActiveNav }) {
  const [tasks, setTasks] = useState(TASKS_DATA.map(t=>({...t})));
  const toggleTask = (id) => setTasks(ts=>ts.map(t=>t.id===id?{...t,done:!t.done}:t));
  const greeting = () => { const h=new Date().getHours(); return h<12?"morning":h<17?"afternoon":"evening"; };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-start justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-black text-slate-800">Good {greeting()}, {user.name.split(" ")[0]} 👋</h1>
          <p className="text-slate-500 text-sm mt-1">Here's what's happening with your projects today.</p>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-500 bg-white border border-slate-200 rounded-xl px-3 py-2 shadow-sm font-semibold">
          <Calendar size={13} className="text-indigo-400"/>
          {new Date().toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric"})}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard label="Total Projects"  value="24"      change="12%"      up icon={Briefcase}    gradient="from-indigo-500 to-indigo-600"/>
        <StatCard label="Tasks Completed" value="148"     change="8%"       up icon={CheckCircle2} gradient="from-violet-500 to-violet-600"/>
        <StatCard label="Team Members"    value="16"      change="+3 new"   up icon={Users}        gradient="from-purple-500 to-purple-600"/>
        <StatCard label="At Risk"         value="3"       change="+1"      up={false} icon={AlertCircle} gradient="from-amber-500 to-orange-500"/>
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-black text-slate-800 text-sm">Weekly Overview</h3>
              <p className="text-xs text-slate-400 mt-0.5">Nov 7 – 14, 2024</p>
            </div>
            <span className="text-xs font-bold px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full">This Week</span>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={areaData}>
              <defs>
                <linearGradient id="gT" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#6366f1" stopOpacity={0.18}/>
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="gD" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#10b981" stopOpacity={0.15}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9"/>
              <XAxis dataKey="day"  tick={{fontSize:11,fill:"#94a3b8"}} axisLine={false} tickLine={false}/>
              <YAxis               tick={{fontSize:11,fill:"#94a3b8"}} axisLine={false} tickLine={false}/>
              <Tooltip content={<CustomTooltip/>}/>
              <Legend wrapperStyle={{fontSize:11,color:"#64748b"}} iconType="circle" iconSize={8}/>
              <Area type="monotone" dataKey="tasks" name="Assigned" stroke="#6366f1" strokeWidth={2.5} fill="url(#gT)" dot={false}/>
              <Area type="monotone" dataKey="done"  name="Completed" stroke="#10b981" strokeWidth={2.5} fill="url(#gD)" dot={false}/>
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
          <h3 className="font-black text-slate-800 text-sm mb-1">Project Status</h3>
          <ResponsiveContainer width="100%" height={160}>
            <RechartsPie>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={48} outerRadius={72} paddingAngle={3} dataKey="value">
                {pieData.map((d,i)=><Cell key={i} fill={d.color}/>)}
              </Pie>
              <Tooltip formatter={v=>`${v}%`}/>
            </RechartsPie>
          </ResponsiveContainer>
          <div className="space-y-2 mt-1">
            {pieData.map((d,i)=>(
              <div key={i} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-1.5 text-slate-600 font-medium">
                  <span className="w-2 h-2 rounded-full" style={{background:d.color}}/>
                  {d.name}
                </span>
                <span className="font-black text-slate-700">{d.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tasks + Projects */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        <div className="lg:col-span-2 bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-black text-slate-800 text-sm">My Tasks</h3>
            <button onClick={()=>setActiveNav("tasks")} className="w-7 h-7 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-500 hover:bg-indigo-100 transition">
              <Plus size={14}/>
            </button>
          </div>
          <div className="space-y-2.5">
            {tasks.slice(0,5).map(t=>(
              <div key={t.id} className="flex items-center gap-3">
                <button onClick={()=>toggleTask(t.id)}
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition ${t.done?"bg-indigo-500 border-indigo-500":"border-slate-300 hover:border-indigo-400"}`}>
                  {t.done && <CheckCircle2 size={10} className="text-white"/>}
                </button>
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-semibold truncate ${t.done?"line-through text-slate-400":"text-slate-700"}`}>{t.title}</p>
                  <p className="text-xs text-slate-400">{t.due}</p>
                </div>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full flex-shrink-0 ${priorityColor(t.priority)}`}>{t.priority}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="lg:col-span-3 bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-black text-slate-800 text-sm">Project Overview</h3>
            <Search size={14} className="text-slate-300"/>
          </div>
          <div className="space-y-3.5">
            {PROJECTS_DATA.slice(0,4).map(p=>{
              const sc = statusColor(p.status);
              return (
                <div key={p.id} className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 min-w-0 flex-1 mr-2">
                      <span className={`text-sm font-bold text-slate-700 truncate`}>{p.name}</span>
                    </div>
                    <span className={`text-[10px] font-black px-2 py-0.5 rounded-full whitespace-nowrap ${sc.text} ${sc.bg}`}>{p.status}</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-1.5">
                    <div className={`h-1.5 rounded-full ${sc.bar}`} style={{width:`${p.progress}%`}}/>
                  </div>
                  <div className="flex justify-between text-[11px] text-slate-400 font-medium">
                    <span>Due {p.due}</span><span>{p.progress}%</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Members + Notifications */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-black text-slate-800 text-sm">Project Members</h3>
            <MoreHorizontal size={16} className="text-slate-300"/>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {MEMBERS_DATA.slice(0,4).map((m,i)=>(
              <div key={i} className="flex items-center gap-2.5 bg-slate-50 rounded-xl p-2.5 border border-slate-100">
                <div className="relative flex-shrink-0">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center text-white text-xs font-black" style={{background:m.color}}>{m.avatar}</div>
                  {m.online && <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-white"/>}
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-slate-700 truncate">{m.name}</p>
                  <p className="text-[11px] text-slate-400 truncate">{m.role}</p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-3 py-2 rounded-xl border-2 border-dashed border-slate-200 text-xs font-bold text-slate-400 hover:border-indigo-300 hover:text-indigo-500 transition flex items-center justify-center gap-1.5">
            <Plus size={12}/> Add member
          </button>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-black text-slate-800 text-sm">Notifications</h3>
            <button className="text-xs text-indigo-500 font-bold hover:text-indigo-700">View All</button>
          </div>
          <div className="space-y-3">
            {NOTIFS_DATA.slice(0,5).map((n,i)=>(
              <div key={i} className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center text-white text-[10px] font-black flex-shrink-0" style={{background:n.color}}>{n.avatar}</div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-slate-700 font-semibold leading-snug">{n.text}</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">{n.time}</p>
                </div>
                {n.unread && <div className="w-2 h-2 rounded-full bg-indigo-500 mt-1 flex-shrink-0"/>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── ACTIVITY PAGE ────────────────────────────────────────────
function ActivityPage() {
  const typeIcon = (t) => ({
    create:  { icon:Plus,       color:"bg-indigo-100 text-indigo-600"  },
    done:    { icon:CheckCircle2,color:"bg-emerald-100 text-emerald-600"},
    edit:    { icon:Edit3,      color:"bg-violet-100 text-violet-600"  },
    member:  { icon:Users,      color:"bg-cyan-100 text-cyan-600"      },
    comment: { icon:Inbox,      color:"bg-amber-100 text-amber-600"    },
    code:    { icon:Layers,     color:"bg-purple-100 text-purple-600"  },
    upload:  { icon:Download,   color:"bg-pink-100 text-pink-600"      },
    bug:     { icon:AlertCircle,color:"bg-red-100 text-red-600"        },
  }[t] || { icon:Activity, color:"bg-slate-100 text-slate-600" });

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-slate-800">Activity</h1>
          <p className="text-slate-500 text-sm mt-1">Track all team actions and project changes.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50 shadow-sm transition">
          <Filter size={13}/> Filter
        </button>
      </div>

      {/* Chart row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
          <h3 className="font-black text-slate-800 text-sm mb-4">Monthly Revenue</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={revenueData} barSize={22}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false}/>
              <XAxis dataKey="month" tick={{fontSize:11,fill:"#94a3b8"}} axisLine={false} tickLine={false}/>
              <YAxis tick={{fontSize:11,fill:"#94a3b8"}} axisLine={false} tickLine={false} tickFormatter={v=>`$${v/1000}k`}/>
              <Tooltip content={<CustomTooltip/>}/>
              <Legend wrapperStyle={{fontSize:11,color:"#64748b"}} iconType="circle" iconSize={8}/>
              <Bar dataKey="revenue"  name="Revenue"  fill="#6366f1" radius={[6,6,0,0]}/>
              <Bar dataKey="expenses" name="Expenses" fill="#e0e7ff" radius={[6,6,0,0]}/>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
          <h3 className="font-black text-slate-800 text-sm mb-4">Task Completion Trend</h3>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={lineData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9"/>
              <XAxis dataKey="week" tick={{fontSize:11,fill:"#94a3b8"}} axisLine={false} tickLine={false}/>
              <YAxis tick={{fontSize:11,fill:"#94a3b8"}} axisLine={false} tickLine={false}/>
              <Tooltip content={<CustomTooltip/>}/>
              <Legend wrapperStyle={{fontSize:11,color:"#64748b"}} iconType="circle" iconSize={8}/>
              <Line type="monotone" dataKey="assigned"  name="Assigned"  stroke="#6366f1" strokeWidth={2.5} dot={{r:4,fill:"#6366f1"}}/>
              <Line type="monotone" dataKey="completed" name="Completed" stroke="#10b981" strokeWidth={2.5} dot={{r:4,fill:"#10b981"}}/>
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Activity Log */}
      <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-black text-slate-800 text-sm">Recent Activity Log</h3>
          <button className="flex items-center gap-1.5 text-xs text-slate-500 font-semibold hover:text-indigo-600 transition">
            <RefreshCw size={12}/> Refresh
          </button>
        </div>
        <div className="space-y-1">
          {ACTIVITY_LOG.map((a,i)=>{
            const {icon:Icon, color} = typeIcon(a.type);
            return (
              <div key={i} className={`flex items-center gap-4 p-3 rounded-xl hover:bg-slate-50 transition ${i!==ACTIVITY_LOG.length-1?"border-b border-slate-50":""}`}>
                <div className="relative flex-shrink-0">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center text-white text-xs font-black" style={{background:a.color}}>{a.avatar}</div>
                </div>
                <div className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 ${color}`}>
                  <Icon size={13}/>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-slate-700">
                    <span className="font-black">{a.avatar}</span> {a.action} <span className="font-bold text-indigo-600">{a.target}</span>
                  </p>
                </div>
                <span className="text-xs text-slate-400 font-medium whitespace-nowrap">{a.time}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ─── TASKS PAGE ───────────────────────────────────────────────
function TasksPage() {
  const [tasks, setTasks] = useState(TASKS_DATA.map(t=>({...t})));
  const [filter, setFilter] = useState("All");
  const filters = ["All","Pending","Done","High"];
  const toggle = (id) => setTasks(ts=>ts.map(t=>t.id===id?{...t,done:!t.done}:t));
  const filtered = tasks.filter(t=>{
    if (filter==="Pending") return !t.done;
    if (filter==="Done") return t.done;
    if (filter==="High") return t.priority==="High";
    return true;
  });
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-black text-slate-800">Tasks</h1>
          <p className="text-slate-500 text-sm mt-1">{tasks.filter(t=>t.done).length} of {tasks.length} tasks completed.</p>
        </div>
        <div className="flex items-center gap-2">
          {filters.map(f=>(
            <button key={f} onClick={()=>setFilter(f)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${filter===f?"bg-indigo-600 text-white shadow-md shadow-indigo-200":"bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"}`}>
              {f}
            </button>
          ))}
        </div>
      </div>
      {/* Progress */}
      <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-black text-slate-700">Overall Progress</span>
          <span className="text-sm font-black text-indigo-600">{Math.round((tasks.filter(t=>t.done).length/tasks.length)*100)}%</span>
        </div>
        <div className="w-full bg-slate-100 rounded-full h-2.5">
          <div className="h-2.5 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all duration-700"
            style={{width:`${Math.round((tasks.filter(t=>t.done).length/tasks.length)*100)}%`}}/>
        </div>
      </div>
      {/* Task list */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="grid grid-cols-[auto_1fr_auto_auto_auto] gap-4 px-5 py-3 border-b border-slate-100 bg-slate-50 text-[11px] font-black text-slate-500 uppercase tracking-wider">
          <span/>
          <span>Task</span>
          <span className="hidden sm:block">Tag</span>
          <span className="hidden sm:block">Priority</span>
          <span>Due</span>
        </div>
        {filtered.map(t=>(
          <div key={t.id} className={`grid grid-cols-[auto_1fr_auto_auto_auto] gap-4 px-5 py-4 border-b border-slate-50 last:border-0 items-center hover:bg-slate-50/60 transition ${t.done?"opacity-60":""}`}>
            <button onClick={()=>toggle(t.id)}
              className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition ${t.done?"bg-indigo-500 border-indigo-500":"border-slate-300 hover:border-indigo-400"}`}>
              {t.done && <CheckCircle2 size={10} className="text-white"/>}
            </button>
            <div className="min-w-0">
              <p className={`text-sm font-bold truncate ${t.done?"line-through text-slate-400":"text-slate-700"}`}>{t.title}</p>
            </div>
            <span className="hidden sm:block text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-600">{t.tag}</span>
            <span className={`hidden sm:block text-[10px] font-bold px-2 py-0.5 rounded-full ${priorityColor(t.priority)}`}>{t.priority}</span>
            <span className="text-xs text-slate-400 font-medium whitespace-nowrap">{t.due}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── TEAMS PAGE ───────────────────────────────────────────────
function TeamsPage() {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-black text-slate-800">Teams</h1>
        <p className="text-slate-500 text-sm mt-1">Manage your team members and their roles.</p>
      </div>
      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[["16","Total Members"],["5","Online Now"],["8","Projects Active"]].map(([v,l])=>(
          <div key={l} className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm text-center">
            <p className="text-3xl font-black text-indigo-600">{v}</p>
            <p className="text-xs text-slate-500 font-semibold mt-1">{l}</p>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {MEMBERS_DATA.map((m,i)=>(
          <div key={i} className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="relative">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-white text-lg font-black shadow-lg" style={{background:m.color}}>{m.avatar}</div>
                {m.online && <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-white"/>}
              </div>
              <span className={`text-[10px] font-black px-2.5 py-1 rounded-full ${m.online?"bg-emerald-50 text-emerald-600":"bg-slate-100 text-slate-500"}`}>
                {m.online?"Online":"Offline"}
              </span>
            </div>
            <h3 className="font-black text-slate-800">{m.name}</h3>
            <p className="text-xs text-slate-500 font-semibold mt-0.5">{m.role}</p>
            <div className="flex gap-3 mt-4 pt-4 border-t border-slate-100">
              <div className="text-center flex-1">
                <p className="font-black text-slate-800 text-lg">{m.tasks}</p>
                <p className="text-[10px] text-slate-400 font-semibold">Tasks</p>
              </div>
              <div className="text-center flex-1">
                <p className="font-black text-slate-800 text-lg">{m.projects}</p>
                <p className="text-[10px] text-slate-400 font-semibold">Projects</p>
              </div>
            </div>
          </div>
        ))}
        {/* Add member card */}
        <div className="bg-slate-50 rounded-2xl p-5 border-2 border-dashed border-slate-200 flex flex-col items-center justify-center gap-3 cursor-pointer hover:border-indigo-300 hover:bg-indigo-50/30 transition group min-h-[180px]">
          <div className="w-14 h-14 rounded-2xl bg-slate-200 group-hover:bg-indigo-100 flex items-center justify-center transition">
            <Plus size={22} className="text-slate-400 group-hover:text-indigo-500 transition"/>
          </div>
          <p className="text-sm font-bold text-slate-400 group-hover:text-indigo-500 transition">Add Member</p>
        </div>
      </div>
    </div>
  );
}

// ─── PROFILE PAGE ─────────────────────────────────────────────
function ProfilePage({ user, onUpdateUser }) {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name:user.name||"", phone:user.phone||"", location:user.location||"", role:user.role||"", company:user.company||"", bio:user.bio||"" });
  const [saved, setSaved] = useState(false);
  const set = (k,v) => setForm(f=>({...f,[k]:v}));

  const save = () => {
    const updated = {...user,...form};
    const users = JSON.parse(localStorage.getItem("arova_users")||"{}");
    users[user.email]=updated;
    localStorage.setItem("arova_users",JSON.stringify(users));
    localStorage.setItem("arova_session",JSON.stringify(updated));
    onUpdateUser(updated);
    setEditing(false);
    setSaved(true);
    setTimeout(()=>setSaved(false),3000);
  };

  const cancel = () => { setForm({name:user.name||"",phone:user.phone||"",location:user.location||"",role:user.role||"",company:user.company||"",bio:user.bio||""}); setEditing(false); };
  const inp = (extra="") => `w-full px-4 py-3 rounded-xl border-2 text-sm font-medium transition ${editing?"border-slate-200 bg-white text-slate-800 focus:outline-none focus:border-indigo-400":"border-slate-100 bg-slate-50 text-slate-600 cursor-default"} ${extra}`;

  return (
    <div className="space-y-5 max-w-3xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-slate-800">My Profile</h1>
          <p className="text-slate-500 text-sm mt-1">Manage your personal information.</p>
        </div>
        {saved && (
          <div className="flex items-center gap-2 px-4 py-2 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-600 text-sm font-bold">
            <CheckCircle2 size={14}/> Changes saved!
          </div>
        )}
      </div>

      {/* Header card */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="h-24 bg-gradient-to-r from-indigo-500 via-violet-500 to-purple-600"/>
        <div className="px-6 pb-6">
          <div className="flex items-end justify-between -mt-10 mb-4">
            <div className="relative">
              <div className="w-20 h-20 rounded-2xl border-4 border-white bg-gradient-to-br from-indigo-400 to-violet-500 flex items-center justify-center text-white text-2xl font-black shadow-xl">
                {getInitials(user.name)}
              </div>
              <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-400 border-2 border-white"/>
            </div>
            <button onClick={()=>editing?save():setEditing(true)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition shadow-sm ${editing?"bg-indigo-600 text-white shadow-indigo-200":"bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"}`}>
              {editing?<><Save size={14}/>Save Changes</>:<><Edit3 size={14}/>Edit Profile</>}
            </button>
          </div>
          <h2 className="text-xl font-black text-slate-800">{user.name}</h2>
          <p className="text-sm text-slate-500 font-semibold mt-0.5">{[user.role,user.company?`at ${user.company}`:""].filter(Boolean).join(" ")||"Team Member"}</p>
          <p className="text-xs text-slate-400 mt-1">{user.email}</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[["24","Projects","from-indigo-500 to-indigo-600"],["148","Tasks Done","from-violet-500 to-violet-600"],["16","Team Members","from-purple-500 to-purple-600"]].map(([v,l,g])=>(
          <div key={l} className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm text-center">
            <p className={`text-3xl font-black bg-gradient-to-br ${g} bg-clip-text text-transparent`}>{v}</p>
            <p className="text-xs text-slate-500 font-semibold mt-1">{l}</p>
          </div>
        ))}
      </div>

      {/* Form */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
        <h3 className="font-black text-slate-800 mb-5">Personal Information</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-black text-slate-500 uppercase tracking-wider mb-1.5">Full Name</label>
            <input value={form.name} onChange={e=>set("name",e.target.value)} readOnly={!editing} className={inp()} placeholder="Your full name"/>
          </div>
          <div>
            <label className="block text-xs font-black text-slate-500 uppercase tracking-wider mb-1.5">Email Address</label>
            <input value={user.email} readOnly className={inp()} placeholder="Email"/>
          </div>
          <div>
            <label className="block text-xs font-black text-slate-500 uppercase tracking-wider mb-1.5">Phone</label>
            <input value={form.phone} onChange={e=>set("phone",e.target.value)} readOnly={!editing} className={inp()} placeholder="Phone number"/>
          </div>
          <div>
            <label className="block text-xs font-black text-slate-500 uppercase tracking-wider mb-1.5">Location</label>
            <input value={form.location} onChange={e=>set("location",e.target.value)} readOnly={!editing} className={inp()} placeholder="City, Country"/>
          </div>
          <div>
            <label className="block text-xs font-black text-slate-500 uppercase tracking-wider mb-1.5">Role / Title</label>
            <input value={form.role} onChange={e=>set("role",e.target.value)} readOnly={!editing} className={inp()} placeholder="Your role"/>
          </div>
          <div>
            <label className="block text-xs font-black text-slate-500 uppercase tracking-wider mb-1.5">Company</label>
            <input value={form.company} onChange={e=>set("company",e.target.value)} readOnly={!editing} className={inp()} placeholder="Company name"/>
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-black text-slate-500 uppercase tracking-wider mb-1.5">Bio</label>
            <textarea value={form.bio} onChange={e=>set("bio",e.target.value)} readOnly={!editing} rows={3}
              placeholder="Tell us a little about yourself…"
              className={`${inp()} resize-none w-full`}/>
          </div>
        </div>
        {editing && (
          <div className="flex gap-3 mt-5">
            <button onClick={save} className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition text-sm shadow-md shadow-indigo-200">
              <Save size={14}/> Save Changes
            </button>
            <button onClick={cancel} className="px-5 py-2.5 bg-slate-100 text-slate-600 font-bold rounded-xl hover:bg-slate-200 transition text-sm">
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── INBOX PAGE ───────────────────────────────────────────────
function InboxPage() {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-black text-slate-800">Inbox</h1>
        <p className="text-slate-500 text-sm mt-1">You have {NOTIFS_DATA.filter(n=>n.unread).length} unread notifications.</p>
      </div>
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        {NOTIFS_DATA.map((n,i)=>(
          <div key={i} className={`flex items-center gap-4 px-5 py-4 border-b border-slate-50 last:border-0 hover:bg-slate-50/60 transition ${n.unread?"bg-indigo-50/30":""}`}>
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white text-xs font-black flex-shrink-0" style={{background:n.color}}>{n.avatar}</div>
            <div className="flex-1 min-w-0">
              <p className={`text-sm text-slate-700 leading-snug ${n.unread?"font-bold":"font-semibold"}`}>{n.text}</p>
              <p className="text-xs text-slate-400 mt-0.5">{n.time}</p>
            </div>
            {n.unread && <div className="w-2.5 h-2.5 rounded-full bg-indigo-500 flex-shrink-0"/>}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── REPORTS PAGE ─────────────────────────────────────────────
function ReportsPage() {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-black text-slate-800">Reports</h1>
        <p className="text-slate-500 text-sm mt-1">Performance summaries and analytics.</p>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {label:"Total Revenue",value:"$222k",change:"↑ 14%",up:true,color:"from-indigo-500 to-indigo-600"},
          {label:"Avg Completion",value:"87%",change:"↑ 5%",up:true,color:"from-violet-500 to-violet-600"},
          {label:"Overdue Tasks",value:"7",change:"↓ 3",up:false,color:"from-red-400 to-red-500"},
          {label:"Client Satisfaction",value:"4.8★",change:"↑ 0.2",up:true,color:"from-amber-400 to-amber-500"},
        ].map((s,i)=><StatCard key={i} {...s} icon={TrendingUp}/>)}
      </div>
      <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
        <h3 className="font-black text-slate-800 text-sm mb-4">6-Month Revenue vs Expenses</h3>
        <ResponsiveContainer width="100%" height={240}>
          <AreaChart data={revenueData}>
            <defs>
              <linearGradient id="gRev" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2}/><stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="gExp" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.15}/><stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9"/>
            <XAxis dataKey="month" tick={{fontSize:11,fill:"#94a3b8"}} axisLine={false} tickLine={false}/>
            <YAxis tick={{fontSize:11,fill:"#94a3b8"}} axisLine={false} tickLine={false} tickFormatter={v=>`$${v/1000}k`}/>
            <Tooltip content={<CustomTooltip/>}/>
            <Legend wrapperStyle={{fontSize:11,color:"#64748b"}} iconType="circle" iconSize={8}/>
            <Area type="monotone" dataKey="revenue"  name="Revenue"  stroke="#6366f1" strokeWidth={2.5} fill="url(#gRev)"/>
            <Area type="monotone" dataKey="expenses" name="Expenses" stroke="#f59e0b" strokeWidth={2.5} fill="url(#gExp)"/>
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {PROJECTS_DATA.map(p=>{
          const sc=statusColor(p.status);
          return (
            <div key={p.id} className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm flex items-center gap-4">
              <div className={`w-2 self-stretch rounded-full ${sc.bar} flex-shrink-0`}/>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-2">
                  <p className="font-bold text-slate-800 text-sm truncate">{p.name}</p>
                  <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ml-2 ${sc.text} ${sc.bg}`}>{p.status}</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2">
                  <div className={`h-2 rounded-full ${sc.bar}`} style={{width:`${p.progress}%`}}/>
                </div>
                <div className="flex justify-between mt-1 text-[11px] text-slate-400 font-medium">
                  <span>Due {p.due}</span><span>{p.progress}%</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── SETTINGS / SUPPORT (simple) ─────────────────────────────
function PlaceholderPage({ icon:Icon, title, desc }) {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-black text-slate-800">{title}</h1>
        <p className="text-slate-500 text-sm mt-1">{desc}</p>
      </div>
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm flex flex-col items-center justify-center py-20 gap-4">
        <div className="w-20 h-20 rounded-3xl bg-indigo-50 flex items-center justify-center">
          <Icon size={32} className="text-indigo-400"/>
        </div>
        <div className="text-center">
          <p className="font-black text-slate-700 text-lg">{title}</p>
          <p className="text-slate-400 text-sm mt-1">This section is coming soon.</p>
        </div>
        <button className="px-5 py-2.5 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition text-sm shadow-md shadow-indigo-200 mt-2">
          Get Notified
        </button>
      </div>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────
export default function App() {
  const [screen, setScreen] = useState("login");
  const [user, setUser] = useState(null);
  const [activeNav, setActiveNav] = useState("dashboard");
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(()=>{
    const s = localStorage.getItem("arova_session");
    if (s) { try { const u=JSON.parse(s); setUser(u); setScreen("app"); } catch {} }
  },[]);

  const handleLogin  = (u) => { setUser(u); setScreen("app"); };
  const handleSignup = (u) => { setUser(u); setScreen("app"); };
  const handleLogout = () => { localStorage.removeItem("arova_session"); setUser(null); setScreen("login"); setActiveNav("dashboard"); };
  const handleUpdateUser = (u) => setUser(u);

  if (screen==="login")  return <LoginPage  onLogin={handleLogin}   onGoSignup={()=>setScreen("signup")}/>;
  if (screen==="signup") return <SignupPage onSignup={handleSignup} onGoLogin={()=>setScreen("login")}/>;

  const pages = {
    dashboard: <Dashboard user={user} setActiveNav={setActiveNav}/>,
    activity:  <ActivityPage/>,
    tasks:     <TasksPage/>,
    teams:     <TeamsPage/>,
    inbox:     <InboxPage/>,
    profile:   <ProfilePage user={user} onUpdateUser={handleUpdateUser}/>,
    reports:   <ReportsPage/>,
    settings:  <PlaceholderPage icon={Settings} title="Settings"  desc="Configure your workspace preferences."/>,
    support:   <PlaceholderPage icon={HelpCircle} title="Support" desc="Get help from our team or browse docs."/>,
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Mobile overlay */}
      {mobileOpen && <div className="fixed inset-0 bg-black/30 z-30 lg:hidden" onClick={()=>setMobileOpen(false)}/>}

      {/* Sidebar */}
      <div className={`${mobileOpen?"translate-x-0":"-translate-x-full"} lg:translate-x-0 fixed lg:relative z-40 transition-transform duration-300 lg:transition-none h-screen`}>
        <Sidebar user={user} onLogout={handleLogout} activeNav={activeNav}
          setActiveNav={id=>{setActiveNav(id);setMobileOpen(false);}}
          collapsed={collapsed} setCollapsed={setCollapsed}/>
      </div>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Topbar */}
        <header className="bg-white border-b border-slate-100 px-5 h-16 flex items-center justify-between shadow-sm flex-shrink-0">
          <div className="flex items-center gap-3">
            <button onClick={()=>setMobileOpen(true)} className="lg:hidden text-slate-400 hover:text-slate-600 transition p-1">
              <Menu size={20}/>
            </button>
            <div className="hidden sm:flex items-center gap-2 bg-slate-50 rounded-xl px-3 py-2 w-60 border border-slate-200">
              <Search size={13} className="text-slate-400 flex-shrink-0"/>
              <input type="search" placeholder="Search everything…" className="bg-transparent text-xs text-slate-600 placeholder-slate-400 outline-none w-full font-medium"/>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <button onClick={()=>setActiveNav("inbox")}
              className="relative w-9 h-9 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-indigo-50 hover:text-indigo-500 transition">
              <Bell size={16}/>
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-indigo-500 border-2 border-white"/>
            </button>
            <button onClick={()=>setActiveNav("profile")} className="flex items-center gap-2.5 pl-1 pr-3 py-1 rounded-xl hover:bg-slate-50 transition">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-400 to-violet-500 flex items-center justify-center text-white text-xs font-black">
                {getInitials(user.name)}
              </div>
              <div className="hidden sm:block text-left">
                <p className="text-xs font-bold text-slate-700 leading-tight">{user.name}</p>
                <p className="text-[10px] text-slate-400">{user.role||"Member"}</p>
              </div>
            </button>
          </div>
        </header>

        {/* Page */}
        <main className="flex-1 overflow-y-auto p-5 lg:p-6">
          {pages[activeNav] || pages.dashboard}
        </main>
      </div>
    </div>
  );
}
