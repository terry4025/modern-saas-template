import { useKindeAuth } from "@kinde-oss/kinde-auth-react";
import { ModeToggle } from "./components/mode-toggle";
import { Button } from "./components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./components/ui/card";
import { ArrowRight, Database, Layout, Lock, Zap, Activity, Users, CreditCard, Box, Globe, Cpu, Hexagon, CheckCircle2, Quote, Sparkles, Code2, Copy, Check, Github, Twitter, Linkedin, ChevronDown, Play, BarChart3, TrendingUp, Settings, Bell } from "lucide-react";
import { motion } from "motion/react";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useState, useEffect } from "react";

const fadeUpVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const chartData = [
  { name: "Jan", total: 1200 },
  { name: "Feb", total: 2100 },
  { name: "Mar", total: 1800 },
  { name: "Apr", total: 2400 },
  { name: "May", total: 2800 },
  { name: "Jun", total: 3200 },
  { name: "Jul", total: 3800 },
];

export default function App() {
  const { login, register, isAuthenticated, user, logout, isLoading } = useKindeAuth();
  const [showLoader, setShowLoader] = useState(true);
  const [isAnnual, setIsAnnual] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeMockupTab, setActiveMockupTab] = useState('dashboard');

  const faqs = [
    {
      question: "How does NextStack save me time?",
      answer: "NextStack comes pre-configured with authentication, database connections, and a beautiful UI component library. This eliminates weeks of boilerplate setup, allowing you to focus on your core business logic immediately."
    },
    {
      question: "Can I use this for commercial projects?",
      answer: "Absolutely. NextStack is designed to be the foundation for your commercial SaaS products, internal tools, and client projects. There are no restrictions on commercial use."
    },
    {
      question: "Do I need to know Prisma and MongoDB?",
      answer: "While helpful, it's not strictly required to start. We provide sensible defaults and extensive documentation. Prisma's intuitive API makes it easy to learn as you build."
    },
    {
      question: "How is authentication handled?",
      answer: "We integrate seamlessly with Kinde Auth, providing enterprise-grade security, social logins, and passwordless authentication out of the box with zero configuration required on your end."
    }
  ];

  const handleCopy = () => {
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  // Simulate an initial flashy loading sequence
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowLoader(false);
    }, 3500); // Increased duration for a more immersive loading experience
    return () => clearTimeout(timer);
  }, []);

  if (showLoader || isLoading) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white dark:bg-zinc-950 overflow-hidden">
        <div className="absolute inset-0 -z-10 h-full w-full bg-white dark:bg-zinc-950 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(#1f2937_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>
        
        <motion.div
          initial={{ scale: 0.8, opacity: 0, rotate: -10 }}
          animate={{ scale: [0.8, 1.1, 1], opacity: 1, rotate: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative flex items-center justify-center mb-8"
        >
          <motion.div 
            animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.1, 0.3] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-0 rounded-full blur-2xl bg-emerald-500"
          ></motion.div>
          <div className="h-24 w-24 rounded-2xl bg-zinc-900 dark:bg-zinc-50 flex items-center justify-center shadow-2xl relative z-10 border border-zinc-800 dark:border-zinc-200">
            <Zap className="h-12 w-12 text-white dark:text-zinc-900" />
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="flex flex-col items-center"
        >
          <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">NextStack</h2>
          <div className="mt-4 flex gap-1.5">
            <motion.div animate={{ y: [0, -6, 0], opacity: [0.5, 1, 0.5] }} transition={{ duration: 0.8, repeat: Infinity, delay: 0 }} className="w-2.5 h-2.5 rounded-full bg-emerald-500"></motion.div>
            <motion.div animate={{ y: [0, -6, 0], opacity: [0.5, 1, 0.5] }} transition={{ duration: 0.8, repeat: Infinity, delay: 0.15 }} className="w-2.5 h-2.5 rounded-full bg-emerald-500"></motion.div>
            <motion.div animate={{ y: [0, -6, 0], opacity: [0.5, 1, 0.5] }} transition={{ duration: 0.8, repeat: Infinity, delay: 0.3 }} className="w-2.5 h-2.5 rounded-full bg-emerald-500"></motion.div>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col font-sans relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 -z-10 h-full w-full bg-white dark:bg-zinc-950 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(#1f2937_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>

      {/* Navigation */}
      <motion.header 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="sticky top-0 z-50 w-full border-b border-zinc-200/50 bg-white/80 backdrop-blur-xl dark:border-zinc-800/50 dark:bg-zinc-950/80 transition-all"
      >
        <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-2 font-bold text-xl tracking-tight">
            <div className="h-8 w-8 rounded-lg bg-emerald-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <Zap className="h-5 w-5 text-white" />
            </div>
            <span>NextStack</span>
          </div>
          
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-600 dark:text-zinc-400">
            <a href="#features" className="hover:text-emerald-500 transition-colors">Features</a>
            <a href="#developers" className="hover:text-emerald-500 transition-colors">Developers</a>
            <a href="#pricing" className="hover:text-emerald-500 transition-colors">Pricing</a>
            <a href="#faq" className="hover:text-emerald-500 transition-colors">FAQ</a>
          </nav>
          
          <div className="flex items-center gap-4">
            <ModeToggle />
            
            {isAuthenticated ? (
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium hidden sm:inline-block">
                  {user?.givenName || user?.email}
                </span>
                <Button variant="outline" size="sm" onClick={() => logout()}>
                  Sign Out
                </Button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm" onClick={() => login()}>
                  Log In
                </Button>
                <Button size="sm" onClick={() => register()} className="shadow-sm">
                  Sign Up
                </Button>
              </div>
            )}
          </div>
        </div>
      </motion.header>

      <main className="flex-1">
        {!isAuthenticated ? (
          <>
            {/* Hero Section */}
            <section className="w-full py-24 md:py-32 lg:py-40 flex flex-col items-center justify-center text-center px-4 relative">
              <motion.div 
                animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.8, 0.5] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-emerald-500/20 dark:bg-emerald-500/10 blur-[120px] rounded-full pointer-events-none"
              ></motion.div>
              
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-6xl md:text-8xl lg:text-[7rem] font-extrabold tracking-tighter max-w-5xl mb-8 text-balance leading-[1.1]"
              >
                Build faster with the <br className="hidden md:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-500 dark:from-emerald-400 dark:via-teal-300 dark:to-emerald-400 bg-[length:200%_auto] animate-gradient">modern web stack.</span>
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-xl md:text-2xl text-zinc-600 dark:text-zinc-400 max-w-3xl mb-12 text-balance leading-relaxed"
              >
                A complete template featuring React, Tailwind CSS, Shadcn UI, Prisma, MongoDB, and Kinde Authentication.
              </motion.p>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex flex-col sm:flex-row gap-4 mb-8"
              >
                <Button size="lg" className="gap-2 h-12 px-8 text-base bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white border-0 shadow-[0_0_40px_-10px_rgba(16,185,129,0.5)] transition-all hover:scale-105" onClick={() => register()}>
                  Get Started <ArrowRight className="h-4 w-4" />
                </Button>
                <Button size="lg" variant="outline" className="h-12 px-8 text-base bg-white/50 dark:bg-zinc-950/50 backdrop-blur-sm transition-transform hover:scale-105">
                  <Play className="w-4 h-4 mr-2" /> Watch Demo
                </Button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="flex flex-col items-center gap-4"
              >
                <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Or continue with</p>
                <div className="flex gap-3">
                  <Button variant="outline" size="icon" className="h-10 w-10 rounded-full bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors shadow-sm" onClick={() => login()}>
                    <Github className="h-4 w-4" />
                    <span className="sr-only">GitHub</span>
                  </Button>
                  <Button variant="outline" size="icon" className="h-10 w-10 rounded-full bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors shadow-sm" onClick={() => login()}>
                    <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.43.987 3.96.948 1.567-.026 2.559-1.48 3.55-2.94 1.153-1.682 1.629-3.313 1.65-3.398-.035-.015-3.182-1.22-3.216-4.85-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" />
                    </svg>
                    <span className="sr-only">Apple</span>
                  </Button>
                  <Button variant="outline" size="icon" className="h-10 w-10 rounded-full bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors shadow-sm" onClick={() => login()}>
                    <svg className="h-4 w-4" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                    </svg>
                    <span className="sr-only">Google</span>
                  </Button>
                </div>
              </motion.div>

              {/* Hero Dashboard Mockup */}
              <motion.div
                initial={{ opacity: 0, y: 40, rotateX: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
                className="mt-16 w-full max-w-5xl mx-auto relative hidden md:block"
                style={{ perspective: "1000px" }}
              >
                <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl blur-xl opacity-20 animate-pulse"></div>
                <div className="relative rounded-2xl border border-zinc-200/50 dark:border-zinc-800/50 bg-white/40 dark:bg-zinc-950/40 backdrop-blur-xl shadow-2xl overflow-hidden">
                  {/* Mockup Header */}
                  <div className="h-12 border-b border-zinc-200/50 dark:border-zinc-800/50 flex items-center px-4 gap-2 bg-white/50 dark:bg-zinc-900/50">
                    <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                    <div className="mx-auto px-3 py-1 rounded-md bg-zinc-100/50 dark:bg-zinc-800/50 text-xs text-zinc-500 font-mono flex items-center gap-2">
                      <Lock className="w-3 h-3" /> app.nextstack.dev
                    </div>
                  </div>
                  {/* Mockup Body */}
                  <div className="p-6 grid grid-cols-4 gap-6 bg-zinc-50/80 dark:bg-zinc-900/80 h-[450px]">
                    {/* Sidebar */}
                    <div className="col-span-1 border-r border-zinc-200/50 dark:border-zinc-800/50 pr-6 flex flex-col gap-2">
                      <div className="flex items-center gap-3 mb-8 px-2">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white font-bold text-sm shadow-sm">
                          NS
                        </div>
                        <div className="flex flex-col">
                          <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 leading-none">NextStack</span>
                          <span className="text-xs text-zinc-500 mt-1">Pro Plan</span>
                        </div>
                      </div>
                      <div className="space-y-1">
                        <div 
                          onClick={() => setActiveMockupTab('dashboard')}
                          className={`h-9 rounded-lg flex items-center px-3 text-sm font-medium transition-colors cursor-pointer ${activeMockupTab === 'dashboard' ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 shadow-sm border border-emerald-500/20' : 'hover:bg-zinc-200/50 dark:hover:bg-zinc-800/50 text-zinc-600 dark:text-zinc-400'}`}
                        >
                          <BarChart3 className="w-4 h-4 mr-3"/> Dashboard
                        </div>
                        <div 
                          onClick={() => setActiveMockupTab('users')}
                          className={`h-9 rounded-lg flex items-center px-3 text-sm font-medium transition-colors cursor-pointer ${activeMockupTab === 'users' ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 shadow-sm border border-emerald-500/20' : 'hover:bg-zinc-200/50 dark:hover:bg-zinc-800/50 text-zinc-600 dark:text-zinc-400'}`}
                        >
                          <Users className="w-4 h-4 mr-3"/> Users
                        </div>
                        <div 
                          onClick={() => setActiveMockupTab('billing')}
                          className={`h-9 rounded-lg flex items-center px-3 text-sm font-medium transition-colors cursor-pointer ${activeMockupTab === 'billing' ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 shadow-sm border border-emerald-500/20' : 'hover:bg-zinc-200/50 dark:hover:bg-zinc-800/50 text-zinc-600 dark:text-zinc-400'}`}
                        >
                          <CreditCard className="w-4 h-4 mr-3"/> Billing
                        </div>
                        <div 
                          onClick={() => setActiveMockupTab('settings')}
                          className={`h-9 rounded-lg flex items-center px-3 text-sm font-medium transition-colors cursor-pointer ${activeMockupTab === 'settings' ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 shadow-sm border border-emerald-500/20' : 'hover:bg-zinc-200/50 dark:hover:bg-zinc-800/50 text-zinc-600 dark:text-zinc-400'}`}
                        >
                          <Settings className="w-4 h-4 mr-3"/> Settings
                        </div>
                      </div>
                    </div>
                    {/* Main Content */}
                    <div className="col-span-3 flex flex-col gap-6">
                      <div className="flex items-center justify-between">
                        <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 capitalize">{activeMockupTab}</h3>
                        <div className="flex items-center gap-3">
                          <button className="p-2 rounded-full hover:bg-zinc-200/50 dark:hover:bg-zinc-800/50 text-zinc-500 transition-colors">
                            <Bell className="w-4 h-4" />
                          </button>
                          <div className="w-8 h-8 rounded-full bg-zinc-200 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 overflow-hidden">
                            <img src="https://picsum.photos/seed/avatar/32/32" alt="Avatar" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                          </div>
                        </div>
                      </div>
                      
                      {activeMockupTab === 'dashboard' && (
                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-6 h-full">
                          <div className="flex gap-4">
                            <div className="h-28 rounded-xl bg-white dark:bg-zinc-950 border border-zinc-200/80 dark:border-zinc-800/80 flex-1 p-5 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
                              <div className="absolute top-0 right-0 w-16 h-16 bg-emerald-500/5 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>
                              <div className="flex justify-between items-start">
                                <div className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Total Revenue</div>
                                <div className="p-1.5 rounded-md bg-emerald-500/10 text-emerald-500"><Activity className="w-4 h-4" /></div>
                              </div>
                              <div className="flex items-baseline gap-2">
                                <div className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">$45,231</div>
                                <div className="text-xs font-medium text-emerald-500 flex items-center"><TrendingUp className="w-3 h-3 mr-0.5"/> +12.5%</div>
                              </div>
                            </div>
                            <div className="h-28 rounded-xl bg-white dark:bg-zinc-950 border border-zinc-200/80 dark:border-zinc-800/80 flex-1 p-5 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
                              <div className="absolute top-0 right-0 w-16 h-16 bg-blue-500/5 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>
                              <div className="flex justify-between items-start">
                                <div className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Active Users</div>
                                <div className="p-1.5 rounded-md bg-blue-500/10 text-blue-500"><Users className="w-4 h-4" /></div>
                              </div>
                              <div className="flex items-baseline gap-2">
                                <div className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">2,405</div>
                                <div className="text-xs font-medium text-emerald-500 flex items-center"><TrendingUp className="w-3 h-3 mr-0.5"/> +4.2%</div>
                              </div>
                            </div>
                            <div className="h-28 rounded-xl bg-white dark:bg-zinc-950 border border-zinc-200/80 dark:border-zinc-800/80 flex-1 p-5 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
                              <div className="absolute top-0 right-0 w-16 h-16 bg-purple-500/5 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>
                              <div className="flex justify-between items-start">
                                <div className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Conversion</div>
                                <div className="p-1.5 rounded-md bg-purple-500/10 text-purple-500"><Zap className="w-4 h-4" /></div>
                              </div>
                              <div className="flex items-baseline gap-2">
                                <div className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">4.3%</div>
                                <div className="text-xs font-medium text-emerald-500 flex items-center"><TrendingUp className="w-3 h-3 mr-0.5"/> +1.1%</div>
                              </div>
                            </div>
                          </div>
                          <div className="flex-1 rounded-xl bg-white dark:bg-zinc-950 border border-zinc-200/80 dark:border-zinc-800/80 p-5 shadow-sm flex flex-col">
                            <div className="text-sm font-medium text-zinc-900 dark:text-zinc-100 mb-4">Revenue Overview</div>
                            <div className="flex-1 w-full h-full min-h-[120px]">
                              <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={chartData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                                  <defs>
                                    <linearGradient id="colorRevenueMock" x1="0" y1="0" x2="0" y2="1">
                                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                                    </linearGradient>
                                  </defs>
                                  <XAxis dataKey="name" stroke="#52525b" fontSize={10} tickLine={false} axisLine={false} />
                                  <YAxis stroke="#52525b" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                                  <Tooltip 
                                    contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', borderRadius: '8px', fontSize: '12px' }}
                                    itemStyle={{ color: '#10b981' }}
                                  />
                                  <Area type="monotone" dataKey="value" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorRevenueMock)" />
                                </AreaChart>
                              </ResponsiveContainer>
                            </div>
                          </div>
                        </motion.div>
                      )}

                      {activeMockupTab === 'users' && (
                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex-1 rounded-xl bg-white dark:bg-zinc-950 border border-zinc-200/80 dark:border-zinc-800/80 shadow-sm overflow-hidden flex flex-col">
                          <div className="p-4 border-b border-zinc-200/80 dark:border-zinc-800/80 flex justify-between items-center">
                            <div className="text-sm font-medium text-zinc-900 dark:text-zinc-100">User Management</div>
                            <Button size="sm" className="h-8 text-xs bg-emerald-500 hover:bg-emerald-600 text-white">Add User</Button>
                          </div>
                          <div className="flex-1 p-0">
                            <table className="w-full text-sm text-left">
                              <thead className="text-xs text-zinc-500 bg-zinc-50 dark:bg-zinc-900/50 border-b border-zinc-200/80 dark:border-zinc-800/80">
                                <tr>
                                  <th className="px-4 py-3 font-medium">Name</th>
                                  <th className="px-4 py-3 font-medium">Email</th>
                                  <th className="px-4 py-3 font-medium">Role</th>
                                  <th className="px-4 py-3 font-medium">Status</th>
                                </tr>
                              </thead>
                              <tbody>
                                {[
                                  { name: "Alice Smith", email: "alice@example.com", role: "Admin", status: "Active" },
                                  { name: "Bob Jones", email: "bob@example.com", role: "Editor", status: "Active" },
                                  { name: "Charlie Brown", email: "charlie@example.com", role: "Viewer", status: "Offline" },
                                  { name: "Diana Prince", email: "diana@example.com", role: "Editor", status: "Active" }
                                ].map((user, i) => (
                                  <tr key={i} className="border-b border-zinc-100 dark:border-zinc-800/50 hover:bg-zinc-50 dark:hover:bg-zinc-900/50">
                                    <td className="px-4 py-3 font-medium text-zinc-900 dark:text-zinc-100">{user.name}</td>
                                    <td className="px-4 py-3 text-zinc-500">{user.email}</td>
                                    <td className="px-4 py-3 text-zinc-500">{user.role}</td>
                                    <td className="px-4 py-3">
                                      <span className={`px-2 py-1 rounded-full text-[10px] font-medium ${user.status === 'Active' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-zinc-500/10 text-zinc-500'}`}>
                                        {user.status}
                                      </span>
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </motion.div>
                      )}

                      {activeMockupTab === 'billing' && (
                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-4 h-full">
                          <div className="rounded-xl bg-white dark:bg-zinc-950 border border-zinc-200/80 dark:border-zinc-800/80 p-5 shadow-sm">
                            <div className="flex justify-between items-start mb-4">
                              <div>
                                <h4 className="text-sm font-medium text-zinc-900 dark:text-zinc-100">Current Plan</h4>
                                <p className="text-xs text-zinc-500 mt-1">You are currently on the Pro plan.</p>
                              </div>
                              <div className="text-right">
                                <div className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">$49<span className="text-sm text-zinc-500 font-normal">/mo</span></div>
                              </div>
                            </div>
                            <div className="w-full bg-zinc-100 dark:bg-zinc-800 rounded-full h-2 mb-2">
                              <div className="bg-emerald-500 h-2 rounded-full" style={{ width: '70%' }}></div>
                            </div>
                            <div className="text-xs text-zinc-500 flex justify-between">
                              <span>7,000 / 10,000 API calls used</span>
                              <span>Resets in 12 days</span>
                            </div>
                          </div>
                          
                          <div className="flex-1 rounded-xl bg-white dark:bg-zinc-950 border border-zinc-200/80 dark:border-zinc-800/80 shadow-sm overflow-hidden flex flex-col">
                            <div className="p-4 border-b border-zinc-200/80 dark:border-zinc-800/80">
                              <div className="text-sm font-medium text-zinc-900 dark:text-zinc-100">Recent Invoices</div>
                            </div>
                            <div className="flex-1 p-0">
                              <table className="w-full text-sm text-left">
                                <tbody>
                                  {[
                                    { date: "Oct 1, 2023", amount: "$49.00", status: "Paid", invoice: "INV-2023-010" },
                                    { date: "Sep 1, 2023", amount: "$49.00", status: "Paid", invoice: "INV-2023-009" },
                                    { date: "Aug 1, 2023", amount: "$49.00", status: "Paid", invoice: "INV-2023-008" }
                                  ].map((inv, i) => (
                                    <tr key={i} className="border-b border-zinc-100 dark:border-zinc-800/50 hover:bg-zinc-50 dark:hover:bg-zinc-900/50">
                                      <td className="px-4 py-3 font-medium text-zinc-900 dark:text-zinc-100">{inv.invoice}</td>
                                      <td className="px-4 py-3 text-zinc-500">{inv.date}</td>
                                      <td className="px-4 py-3 text-zinc-900 dark:text-zinc-100">{inv.amount}</td>
                                      <td className="px-4 py-3 text-right">
                                        <span className="px-2 py-1 rounded-full text-[10px] font-medium bg-emerald-500/10 text-emerald-500">
                                          {inv.status}
                                        </span>
                                      </td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          </div>
                        </motion.div>
                      )}

                      {activeMockupTab === 'settings' && (
                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex-1 rounded-xl bg-white dark:bg-zinc-950 border border-zinc-200/80 dark:border-zinc-800/80 p-5 shadow-sm flex flex-col gap-6">
                          <div>
                            <h4 className="text-sm font-medium text-zinc-900 dark:text-zinc-100 mb-4">Profile Settings</h4>
                            <div className="flex items-center gap-4 mb-6">
                              <div className="w-16 h-16 rounded-full bg-zinc-200 dark:bg-zinc-800 border-2 border-white dark:border-zinc-900 overflow-hidden">
                                <img src="https://picsum.photos/seed/avatar/64/64" alt="Avatar" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                              </div>
                              <div>
                                <Button size="sm" variant="outline" className="h-8 text-xs mb-1">Upload New</Button>
                                <p className="text-[10px] text-zinc-500">JPG, GIF or PNG. Max size of 800K</p>
                              </div>
                            </div>
                            
                            <div className="grid grid-cols-2 gap-4">
                              <div className="space-y-1.5">
                                <label className="text-xs font-medium text-zinc-700 dark:text-zinc-300">First Name</label>
                                <div className="w-full h-9 rounded-md border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 px-3 flex items-center text-sm text-zinc-500">Admin</div>
                              </div>
                              <div className="space-y-1.5">
                                <label className="text-xs font-medium text-zinc-700 dark:text-zinc-300">Last Name</label>
                                <div className="w-full h-9 rounded-md border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 px-3 flex items-center text-sm text-zinc-500">User</div>
                              </div>
                              <div className="space-y-1.5 col-span-2">
                                <label className="text-xs font-medium text-zinc-700 dark:text-zinc-300">Email Address</label>
                                <div className="w-full h-9 rounded-md border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 px-3 flex items-center text-sm text-zinc-500">admin@nextstack.dev</div>
                              </div>
                            </div>
                          </div>
                          <div className="mt-auto pt-4 border-t border-zinc-200/80 dark:border-zinc-800/80 flex justify-end">
                            <Button size="sm" className="bg-emerald-500 hover:bg-emerald-600 text-white">Save Changes</Button>
                          </div>
                        </motion.div>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            </section>

            {/* Logo Cloud Section */}
            <motion.section 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeUpVariants}
              className="w-full py-12 border-y border-zinc-200/50 dark:border-zinc-800/50 bg-zinc-50/30 dark:bg-zinc-900/10 overflow-hidden"
            >
              <div className="container mx-auto px-4 text-center">
                <p className="text-sm font-medium text-zinc-500 mb-8 tracking-wider">TRUSTED BY INNOVATIVE TEAMS WORLDWIDE</p>
                <div className="relative flex overflow-hidden w-full [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
                  <motion.div 
                    animate={{ x: ["0%", "-50%"] }}
                    transition={{ repeat: Infinity, ease: "linear", duration: 20 }}
                    className="flex whitespace-nowrap items-center gap-16 pr-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500 w-max"
                  >
                    {[1, 2].map((set) => (
                      <div key={set} className="flex items-center gap-16">
                        <div className="flex items-center gap-2 font-bold text-xl text-zinc-800 dark:text-zinc-200 hover:text-emerald-500 transition-colors"><Box className="h-6 w-6"/> Acme Corp</div>
                        <div className="flex items-center gap-2 font-bold text-xl text-zinc-800 dark:text-zinc-200 hover:text-emerald-500 transition-colors"><Globe className="h-6 w-6"/> GlobalNet</div>
                        <div className="flex items-center gap-2 font-bold text-xl text-zinc-800 dark:text-zinc-200 hover:text-emerald-500 transition-colors"><Cpu className="h-6 w-6"/> TechSys</div>
                        <div className="flex items-center gap-2 font-bold text-xl text-zinc-800 dark:text-zinc-200 hover:text-emerald-500 transition-colors"><Hexagon className="h-6 w-6"/> Polymath</div>
                        <div className="flex items-center gap-2 font-bold text-xl text-zinc-800 dark:text-zinc-200 hover:text-emerald-500 transition-colors"><Activity className="h-6 w-6"/> Pulse</div>
                      </div>
                    ))}
                  </motion.div>
                </div>
              </div>
            </motion.section>

            {/* Features Section (Bento Grid) */}
            <section className="w-full py-24 bg-zinc-50/50 dark:bg-zinc-900/20 border-t border-zinc-200/50 dark:border-zinc-800/50">
              <div className="container mx-auto px-4 md:px-6">
                <motion.div 
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  variants={fadeUpVariants}
                  className="flex flex-col items-center justify-center text-center mb-16"
                >
                  <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Everything you need</h2>
                  <p className="text-zinc-500 dark:text-zinc-400 max-w-[600px] text-lg">
                    We've configured the best tools in the ecosystem so you can focus on building your product.
                  </p>
                </motion.div>

                <motion.div 
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto"
                >
                  <motion.div variants={fadeUpVariants} className="md:col-span-2">
                    <Card className="group h-full bg-white/60 dark:bg-zinc-950/60 backdrop-blur-xl border-zinc-200/60 dark:border-zinc-800/60 hover:shadow-2xl hover:shadow-emerald-500/20 hover:border-emerald-500/50 transition-all duration-500 relative overflow-hidden rounded-3xl">
                      <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <div className="absolute -right-20 -top-20 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl group-hover:bg-emerald-500/20 transition-colors duration-500"></div>
                      <CardHeader className="relative z-10 p-8">
                        <div className="h-14 w-14 rounded-2xl bg-emerald-500/10 flex items-center justify-center mb-6 transform group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-500">
                          <Layout className="h-7 w-7 text-emerald-500" />
                        </div>
                        <CardTitle className="text-3xl font-bold mb-3">Beautiful UI Components</CardTitle>
                        <CardDescription className="text-lg text-zinc-500 dark:text-zinc-400">
                          Built with Tailwind CSS and Shadcn UI components. Fully responsive, accessible, and easy to customize for your brand.
                        </CardDescription>
                      </CardHeader>
                    </Card>
                  </motion.div>
                  
                  <motion.div variants={fadeUpVariants}>
                    <Card className="group h-full bg-white/60 dark:bg-zinc-950/60 backdrop-blur-xl border-zinc-200/60 dark:border-zinc-800/60 hover:shadow-2xl hover:shadow-blue-500/20 hover:border-blue-500/50 transition-all duration-500 relative overflow-hidden rounded-3xl">
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <div className="absolute -right-20 -top-20 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl group-hover:bg-blue-500/20 transition-colors duration-500"></div>
                      <CardHeader className="relative z-10 p-8">
                        <div className="h-14 w-14 rounded-2xl bg-blue-500/10 flex items-center justify-center mb-6 transform group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500">
                          <Lock className="h-7 w-7 text-blue-500" />
                        </div>
                        <CardTitle className="text-2xl font-bold mb-3">Authentication</CardTitle>
                        <CardDescription className="text-base text-zinc-500 dark:text-zinc-400">
                          Secure passwordless and social login powered by Kinde Auth.
                        </CardDescription>
                      </CardHeader>
                    </Card>
                  </motion.div>

                  <motion.div variants={fadeUpVariants}>
                    <Card className="group h-full bg-white/60 dark:bg-zinc-950/60 backdrop-blur-xl border-zinc-200/60 dark:border-zinc-800/60 hover:shadow-2xl hover:shadow-purple-500/20 hover:border-purple-500/50 transition-all duration-500 relative overflow-hidden rounded-3xl">
                      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <div className="absolute -right-20 -top-20 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl group-hover:bg-purple-500/20 transition-colors duration-500"></div>
                      <CardHeader className="relative z-10 p-8">
                        <div className="h-14 w-14 rounded-2xl bg-purple-500/10 flex items-center justify-center mb-6 transform group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-500">
                          <Database className="h-7 w-7 text-purple-500" />
                        </div>
                        <CardTitle className="text-2xl font-bold mb-3">Database & ORM</CardTitle>
                        <CardDescription className="text-base text-zinc-500 dark:text-zinc-400">
                          Type-safe database access with Prisma ORM connected to MongoDB Atlas.
                        </CardDescription>
                      </CardHeader>
                    </Card>
                  </motion.div>

                  <motion.div variants={fadeUpVariants} className="md:col-span-2">
                    <Card className="group h-full bg-white/60 dark:bg-zinc-950/60 backdrop-blur-xl border-zinc-200/60 dark:border-zinc-800/60 hover:shadow-2xl hover:shadow-orange-500/20 hover:border-orange-500/50 transition-all duration-500 overflow-hidden relative rounded-3xl">
                      <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0"></div>
                      <div className="absolute -right-20 -top-20 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl group-hover:bg-orange-500/20 transition-colors duration-500"></div>
                      <div className="absolute right-0 bottom-0 w-64 h-64 bg-zinc-100 dark:bg-zinc-900 rounded-tl-full -z-10 opacity-50 group-hover:scale-110 transition-transform duration-700"></div>
                      <CardHeader className="relative z-10 p-8">
                        <div className="h-14 w-14 rounded-2xl bg-orange-500/10 flex items-center justify-center mb-6 transform group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500">
                          <Activity className="h-7 w-7 text-orange-500" />
                        </div>
                        <CardTitle className="text-3xl font-bold mb-3">Ready for Production</CardTitle>
                        <CardDescription className="text-lg text-zinc-500 dark:text-zinc-400">
                          Optimized build process with Vite, full TypeScript support, and a scalable Express backend architecture.
                        </CardDescription>
                      </CardHeader>
                    </Card>
                  </motion.div>
                </motion.div>
              </div>
            </section>

            {/* Developer Experience Section */}
            <section id="developers" className="w-full py-24 overflow-hidden">
              <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={fadeUpVariants}
                  >
                    <div className="inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-sm font-medium text-emerald-600 dark:text-emerald-400 mb-6">
                      Developer First
                    </div>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-6">Write code, not configuration.</h2>
                    <p className="text-lg text-zinc-500 dark:text-zinc-400 mb-8">
                      NextStack comes with a pre-configured Prisma schema, Kinde Auth integration, and Tailwind CSS setup. You get type safety from database to frontend out of the box.
                    </p>
                    <ul className="space-y-4 mb-8">
                      {['End-to-end type safety with TypeScript', 'Auto-generated API clients via Prisma', 'Zero-config deployment ready'].map((item, i) => (
                        <motion.li 
                          key={i} 
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.1 + 0.3 }}
                          className="flex items-center gap-3 text-zinc-700 dark:text-zinc-300 font-medium"
                        >
                          <CheckCircle2 className="h-5 w-5 text-emerald-500 flex-shrink-0" />
                          {item}
                        </motion.li>
                      ))}
                    </ul>
                    <Button variant="outline" className="gap-2 transition-transform hover:scale-105">
                      Explore the Docs <ArrowRight className="h-4 w-4" />
                    </Button>
                  </motion.div>
                  
                  <motion.div 
                    initial={{ opacity: 0, x: 50, rotateY: 10 }}
                    whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="relative rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-950 shadow-2xl overflow-hidden lg:ml-auto w-full max-w-[550px] min-h-[400px] flex flex-col"
                  >
                    <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-800 bg-zinc-900/80 backdrop-blur-sm">
                      <div className="flex items-center">
                        <div className="flex gap-2">
                          <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                          <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                          <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                        </div>
                        <div className="ml-4 text-xs text-zinc-400 font-mono flex items-center gap-2">
                          <Code2 className="w-3 h-3" /> schema.prisma
                        </div>
                      </div>
                      <button onClick={handleCopy} className="text-zinc-500 hover:text-zinc-300 transition-colors" aria-label="Copy code">
                        {isCopied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                      </button>
                    </div>
                    <div className="p-6 text-sm font-mono text-zinc-300 leading-relaxed overflow-y-auto flex-1 custom-scrollbar">
                      <pre className="whitespace-pre-wrap break-words"><code>
<span className="text-purple-400">generator</span> <span className="text-yellow-300">client</span> {'{'}
  provider = <span className="text-emerald-400">"prisma-client-js"</span>
{'}'}

<span className="text-purple-400">datasource</span> <span className="text-yellow-300">db</span> {'{'}
  provider = <span className="text-emerald-400">"mongodb"</span>
  url      = <span className="text-emerald-400">env("DATABASE_URL")</span>
{'}'}

<span className="text-purple-400">model</span> <span className="text-yellow-300">User</span> {'{'}
  id        <span className="text-emerald-400">String</span>   <span className="text-zinc-500">@id @default(cuid()) @map("_id")</span>
  email     <span className="text-emerald-400">String</span>   <span className="text-zinc-500">@unique</span>
  name      <span className="text-emerald-400">String?</span>
  role      <span className="text-emerald-400">Role</span>     <span className="text-zinc-500">@default(USER)</span>
  createdAt <span className="text-emerald-400">DateTime</span> <span className="text-zinc-500">@default(now())</span>
  posts     <span className="text-yellow-300">Post</span>[]
{'}'}

<span className="text-purple-400">enum</span> <span className="text-yellow-300">Role</span> {'{'}
  USER
  ADMIN
{'}'}
                      </code></pre>
                    </div>
                  </motion.div>
                </div>
              </div>
            </section>

            {/* How It Works Section */}
            <section className="w-full py-32 bg-zinc-50/50 dark:bg-zinc-900/20 border-t border-zinc-200/50 dark:border-zinc-800/50 relative overflow-hidden">
              {/* Background decorative elements */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-emerald-500/5 dark:bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none"></div>
              
              <div className="container mx-auto px-4 md:px-6 relative z-10">
                <motion.div 
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  variants={fadeUpVariants}
                  className="flex flex-col items-center justify-center text-center mb-20"
                >
                  <div className="inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-sm font-medium text-emerald-600 dark:text-emerald-400 mb-6">
                    Workflow
                  </div>
                  <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">How it works</h2>
                  <p className="text-zinc-500 dark:text-zinc-400 max-w-[600px] text-xl">
                    From zero to production in three simple steps.
                  </p>
                </motion.div>

                <div className="max-w-6xl mx-auto">
                  <motion.div 
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-12 relative"
                  >
                    {/* Connecting Line (Desktop only) */}
                    <div className="hidden md:block absolute top-[4.5rem] left-[15%] right-[15%] h-0.5 bg-gradient-to-r from-emerald-500/10 via-emerald-500/50 to-emerald-500/10 -z-10"></div>

                    {[
                      {
                        step: "01",
                        title: "Clone & Install",
                        description: "Clone the repository and run npm install. All dependencies including Prisma and Tailwind are ready to go.",
                        icon: <Box className="h-8 w-8 text-emerald-500" />,
                        color: "from-emerald-500/20 to-teal-500/20"
                      },
                      {
                        step: "02",
                        title: "Configure Environment",
                        description: "Set up your MongoDB URI and Kinde Auth credentials in the .env file. We provide a clear .env.example.",
                        icon: <Lock className="h-8 w-8 text-blue-500" />,
                        color: "from-blue-500/20 to-indigo-500/20"
                      },
                      {
                        step: "03",
                        title: "Deploy to Production",
                        description: "Push to Vercel, Render, or your favorite platform. The build script automatically handles Prisma generation.",
                        icon: <Globe className="h-8 w-8 text-purple-500" />,
                        color: "from-purple-500/20 to-pink-500/20"
                      }
                    ].map((item, i) => (
                      <motion.div key={i} variants={fadeUpVariants} className="flex flex-col items-center text-center relative group">
                        <div className="relative mb-8">
                          <div className={`absolute inset-0 bg-gradient-to-br ${item.color} blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                          <div className="w-36 h-36 rounded-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 shadow-xl flex items-center justify-center relative z-10 group-hover:-translate-y-2 transition-transform duration-500">
                            <div className="absolute inset-2 rounded-full border border-dashed border-zinc-200 dark:border-zinc-800 flex items-center justify-center">
                              {item.icon}
                            </div>
                            <div className="absolute -top-3 -right-3 w-10 h-10 rounded-full bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 flex items-center justify-center font-bold text-sm shadow-lg">
                              {item.step}
                            </div>
                          </div>
                        </div>
                        <h3 className="text-2xl font-bold mb-4 text-zinc-900 dark:text-zinc-50">{item.title}</h3>
                        <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed text-lg">{item.description}</p>
                      </motion.div>
                    ))}
                  </motion.div>
                </div>
              </div>
            </section>

            {/* Testimonials Section */}
            <section className="w-full py-32 relative overflow-hidden bg-zinc-950 text-zinc-50">
              {/* Background Glow */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-emerald-500/10 blur-[150px] rounded-full pointer-events-none"></div>
              
              <div className="container mx-auto px-4 md:px-6 relative z-10">
                <motion.div 
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  variants={fadeUpVariants}
                  className="flex flex-col items-center justify-center text-center mb-20"
                >
                  <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Loved by builders</h2>
                  <p className="text-zinc-400 max-w-[600px] text-xl">
                    Don't just take our word for it. Here's what developers are saying about NextStack.
                  </p>
                </motion.div>
                
                <motion.div 
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto"
                >
                  {[
                    {
                      quote: "This template saved me weeks of setup time. The integration between Kinde Auth and Prisma is seamless.",
                      author: "Sarah Jenkins",
                      role: "CTO at TechFlow",
                      initials: "SJ",
                      gradient: "from-emerald-500/20 to-teal-500/20"
                    },
                    {
                      quote: "The Shadcn UI components combined with Tailwind make it incredibly easy to build beautiful interfaces fast.",
                      author: "Marcus Chen",
                      role: "Frontend Engineer",
                      initials: "MC",
                      gradient: "from-blue-500/20 to-indigo-500/20"
                    },
                    {
                      quote: "Finally, a full-stack template that doesn't feel bloated. It has exactly what you need to ship to production.",
                      author: "Elena Rodriguez",
                      role: "Indie Hacker",
                      initials: "ER",
                      gradient: "from-purple-500/20 to-pink-500/20"
                    }
                  ].map((testimonial, i) => (
                    <motion.div key={i} variants={fadeUpVariants}>
                      <div className="group relative h-full">
                        <div className={`absolute -inset-0.5 bg-gradient-to-br ${testimonial.gradient} rounded-2xl blur opacity-50 group-hover:opacity-100 transition duration-500`}></div>
                        <Card className="relative bg-zinc-900/90 backdrop-blur-xl border-zinc-800 shadow-2xl h-full flex flex-col overflow-hidden hover:-translate-y-1 transition-transform duration-500 rounded-2xl">
                          <Quote className="absolute -top-4 -right-4 w-24 h-24 text-zinc-800/50 -z-0 rotate-12 transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500" />
                          <CardContent className="pt-8 px-8 pb-8 flex flex-col h-full relative z-10">
                            <div className="flex gap-1 mb-6 text-emerald-400">
                              {[1, 2, 3, 4, 5].map((star) => (
                                <svg key={star} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                                  <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" />
                                </svg>
                              ))}
                            </div>
                            <p className="text-zinc-300 mb-8 text-lg leading-relaxed flex-grow">"{testimonial.quote}"</p>
                            <div className="flex items-center gap-4 mt-auto pt-6 border-t border-zinc-800/50">
                              <div className="h-12 w-12 rounded-full bg-zinc-800 flex items-center justify-center font-bold text-zinc-100 shadow-inner">
                                {testimonial.initials}
                              </div>
                              <div>
                                <p className="font-bold text-zinc-100">{testimonial.author}</p>
                                <p className="text-sm text-zinc-500">{testimonial.role}</p>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </section>

            {/* Pricing Section */}
            <section className="w-full py-32 bg-zinc-50/50 dark:bg-zinc-900/20 border-t border-zinc-200/50 dark:border-zinc-800/50">
              <div className="container mx-auto px-4 md:px-6">
                <motion.div 
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  variants={fadeUpVariants}
                  className="flex flex-col items-center justify-center text-center mb-20"
                >
                  <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Simple, transparent pricing</h2>
                  <p className="text-zinc-500 dark:text-zinc-400 max-w-[600px] text-xl mb-10">
                    Start for free, upgrade when you need more power.
                  </p>
                  
                  <div className="flex items-center justify-center gap-4 bg-white dark:bg-zinc-950 p-2 rounded-full border border-zinc-200 dark:border-zinc-800 shadow-sm">
                    <button 
                      onClick={() => setIsAnnual(false)}
                      className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${!isAnnual ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 shadow-md' : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100'}`}
                    >
                      Monthly
                    </button>
                    <button 
                      onClick={() => setIsAnnual(true)}
                      className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 flex items-center gap-2 ${isAnnual ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 shadow-md' : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100'}`}
                    >
                      Annually 
                      <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${isAnnual ? 'bg-emerald-500/20 text-emerald-300' : 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'}`}>Save 20%</span>
                    </button>
                  </div>
                </motion.div>
                
                <motion.div 
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto items-center"
                >
                  {/* Free Plan */}
                  <motion.div variants={fadeUpVariants} className="h-full">
                    <Card className="border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-lg relative overflow-hidden h-full flex flex-col hover:shadow-xl transition-shadow rounded-3xl">
                      <CardHeader className="pb-6 pt-8 px-8">
                        <CardTitle className="text-2xl font-bold">Hobby</CardTitle>
                        <CardDescription className="text-base mt-2 text-zinc-500">Perfect for side projects and testing.</CardDescription>
                        <div className="mt-6 flex items-baseline text-5xl font-extrabold text-zinc-900 dark:text-zinc-50">
                          $0
                          <span className="ml-2 text-lg font-medium text-zinc-500 dark:text-zinc-400">/mo</span>
                        </div>
                      </CardHeader>
                      <CardContent className="flex-grow flex flex-col px-8 pb-8">
                        <ul className="space-y-4 mb-8 flex-grow">
                          {['Up to 1,000 users', 'Community support', 'Basic analytics', '1 project'].map((feature, i) => (
                            <li key={i} className="flex items-center gap-3 text-zinc-600 dark:text-zinc-300 text-base">
                              <CheckCircle2 className="h-5 w-5 text-emerald-500 flex-shrink-0" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                        <Button className="w-full h-12 text-base rounded-xl mt-auto" variant="outline" onClick={() => register()}>Get Started</Button>
                      </CardContent>
                    </Card>
                  </motion.div>

                  {/* Pro Plan */}
                  <motion.div variants={fadeUpVariants} className="relative h-full">
                    <div className="absolute -inset-1 rounded-[2rem] bg-gradient-to-b from-emerald-500 to-teal-400 opacity-50 blur-lg -z-10"></div>
                    <Card className="border-emerald-500/50 dark:border-emerald-500/50 bg-zinc-900 dark:bg-zinc-950 shadow-2xl shadow-emerald-500/20 relative overflow-hidden md:scale-105 z-10 h-full flex flex-col rounded-3xl text-zinc-50">
                      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-emerald-400 to-teal-400"></div>
                      <div className="absolute top-5 right-5 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                        Most Popular
                      </div>
                      <CardHeader className="pb-6 pt-8 px-8">
                        <CardTitle className="text-2xl font-bold text-white">Pro</CardTitle>
                        <CardDescription className="text-base mt-2 text-zinc-400">For serious founders and growing startups.</CardDescription>
                        <div className="mt-6 flex items-baseline text-5xl font-extrabold text-white transition-all">
                          ${isAnnual ? "24" : "29"}
                          <span className="ml-2 text-lg font-medium text-zinc-400">/mo</span>
                        </div>
                      </CardHeader>
                      <CardContent className="flex-grow flex flex-col px-8 pb-8">
                        <ul className="space-y-4 mb-8 flex-grow">
                          {['Unlimited users', 'Priority email support', 'Advanced analytics', 'Unlimited projects', 'Custom domains'].map((feature, i) => (
                            <li key={i} className="flex items-center gap-3 text-zinc-300 text-base">
                              <CheckCircle2 className="h-5 w-5 text-emerald-400 flex-shrink-0" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                        <Button className="w-full h-12 text-base rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white mt-auto transition-transform hover:scale-105 shadow-lg shadow-emerald-500/25" onClick={() => register()}>Upgrade to Pro</Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                </motion.div>
              </div>
            </section>

            {/* FAQ Section */}
            <section className="w-full py-24">
              <div className="container mx-auto px-4 md:px-6 max-w-4xl">
                <motion.div 
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  variants={fadeUpVariants}
                  className="text-center mb-16"
                >
                  <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Frequently asked questions</h2>
                  <p className="text-zinc-500 dark:text-zinc-400 text-lg">Everything you need to know about the product and billing.</p>
                </motion.div>
                <motion.div 
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12"
                >
                  {[
                    { q: "Is there a free trial?", a: "Yes, you can try us for free for 30 days. If you want, we'll provide you with a free, personalized 30-minute onboarding call to get you up and running as soon as possible." },
                    { q: "Can I change my plan later?", a: "Of course. Our pricing scales with your company. Chat to our friendly team to find a solution that works for you." },
                    { q: "What is your cancellation policy?", a: "We understand that things change. You can cancel your plan at any time and we'll refund you the difference already paid." },
                    { q: "How does billing work?", a: "Plans are per workspace, not per account. You can upgrade one workspace, and still have any number of free workspaces." },
                    { q: "Do you offer custom enterprise plans?", a: "Yes, we offer custom plans for large organizations with specific security, compliance, and support needs. Contact our sales team." },
                    { q: "Can I self-host NextStack?", a: "Currently, NextStack is a managed cloud solution. However, we provide export tools so you always own your data." }
                  ].map((faq, i) => (
                    <motion.div key={i} variants={fadeUpVariants} className="space-y-3">
                      <h3 className="font-bold text-lg leading-tight">{faq.q}</h3>
                      <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed">{faq.a}</p>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </section>

            {/* FAQ Section */}
            <section id="faq" className="w-full py-32 bg-zinc-50/50 dark:bg-zinc-900/20 border-t border-zinc-200/50 dark:border-zinc-800/50">
              <div className="container mx-auto px-4 max-w-4xl">
                <motion.div 
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  variants={fadeUpVariants}
                  className="text-center mb-16"
                >
                  <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Frequently Asked Questions</h2>
                  <p className="text-zinc-500 dark:text-zinc-400 text-xl">Everything you need to know about the product and billing.</p>
                </motion.div>

                <div className="space-y-4">
                  {faqs.map((faq, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className={`border ${openFaq === i ? 'border-emerald-500/50 shadow-md dark:bg-zinc-900' : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950'} rounded-2xl overflow-hidden transition-all duration-300`}
                    >
                      <button 
                        onClick={() => setOpenFaq(openFaq === i ? null : i)}
                        className="w-full flex items-center justify-between p-6 md:p-8 text-left focus:outline-none group"
                      >
                        <span className={`font-semibold text-lg ${openFaq === i ? 'text-emerald-600 dark:text-emerald-400' : 'text-zinc-900 dark:text-zinc-100 group-hover:text-emerald-500 transition-colors'}`}>{faq.question}</span>
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${openFaq === i ? 'bg-emerald-500/10 text-emerald-500' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500 group-hover:bg-zinc-200 dark:group-hover:bg-zinc-700'}`}>
                          <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${openFaq === i ? 'rotate-180' : ''}`} />
                        </div>
                      </button>
                      <div 
                        className={`overflow-hidden transition-all duration-300 ease-in-out ${openFaq === i ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
                      >
                        <div className="p-6 md:p-8 pt-0 text-zinc-600 dark:text-zinc-400 leading-relaxed text-lg">
                          {faq.answer}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>

            {/* CTA Section */}
            <section className="w-full py-32 relative overflow-hidden border-t border-zinc-200/50 dark:border-zinc-800/50">
              <div className="absolute inset-0 bg-zinc-950 -z-20"></div>
              <motion.div 
                animate={{ 
                  scale: [1, 1.2, 1],
                  rotate: [0, 90, 0],
                }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-emerald-500/20 blur-[120px] rounded-full pointer-events-none -z-10"
              ></motion.div>
              
              <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay -z-10"></div>
              
              <motion.div 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={fadeUpVariants}
                className="container mx-auto px-4 md:px-6 flex flex-col items-center text-center relative z-10"
              >
                <h2 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 text-white max-w-4xl leading-tight">
                  Ready to ship your next <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">big idea?</span>
                </h2>
                <p className="text-xl md:text-2xl text-zinc-400 max-w-2xl mb-12 leading-relaxed">
                  Join thousands of developers building the future with NextStack. Stop configuring and start coding today.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg" className="h-14 px-10 text-lg bg-emerald-500 hover:bg-emerald-600 text-white transition-transform hover:scale-105 shadow-lg shadow-emerald-500/25 rounded-xl" onClick={() => register()}>
                    Start Building for Free
                  </Button>
                  <Button size="lg" variant="outline" className="h-14 px-10 text-lg bg-zinc-900/50 border-zinc-700 text-white hover:bg-zinc-800 transition-transform hover:scale-105 backdrop-blur-sm rounded-xl">
                    View Documentation
                  </Button>
                </div>
              </motion.div>
            </section>
          </>
        ) : (
          /* Dashboard Preview (Visible when logged in) */
          <motion.section 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full py-12"
          >
            <div className="container mx-auto px-4 md:px-6 max-w-6xl">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-3xl font-bold tracking-tight">Overview</h2>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">Download Report</Button>
                </div>
              </div>
              
              <motion.div 
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
              >
                <motion.div variants={fadeUpVariants}>
                  <Card className="group shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0 relative z-10">
                      <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                      <CreditCard className="h-4 w-4 text-zinc-500 dark:text-zinc-400 group-hover:text-emerald-500 transition-colors" />
                    </CardHeader>
                    <CardContent className="relative z-10">
                      <div className="text-2xl font-bold">$45,231.89</div>
                      <p className="text-xs text-emerald-500 font-medium mt-1 flex items-center">
                        <ArrowRight className="h-3 w-3 -rotate-45 mr-1" />
                        +20.1% from last month
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
                <motion.div variants={fadeUpVariants}>
                  <Card className="group shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0 relative z-10">
                      <CardTitle className="text-sm font-medium">Subscriptions</CardTitle>
                      <Users className="h-4 w-4 text-zinc-500 dark:text-zinc-400 group-hover:text-emerald-500 transition-colors" />
                    </CardHeader>
                    <CardContent className="relative z-10">
                      <div className="text-2xl font-bold">+2350</div>
                      <p className="text-xs text-emerald-500 font-medium mt-1 flex items-center">
                        <ArrowRight className="h-3 w-3 -rotate-45 mr-1" />
                        +180.1% from last month
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
                <motion.div variants={fadeUpVariants}>
                  <Card className="group shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0 relative z-10">
                      <CardTitle className="text-sm font-medium">Sales</CardTitle>
                      <CreditCard className="h-4 w-4 text-zinc-500 dark:text-zinc-400 group-hover:text-emerald-500 transition-colors" />
                    </CardHeader>
                    <CardContent className="relative z-10">
                      <div className="text-2xl font-bold">+12,234</div>
                      <p className="text-xs text-emerald-500 font-medium mt-1 flex items-center">
                        <ArrowRight className="h-3 w-3 -rotate-45 mr-1" />
                        +19% from last month
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
                <motion.div variants={fadeUpVariants}>
                  <Card className="group shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0 relative z-10">
                      <CardTitle className="text-sm font-medium">Active Now</CardTitle>
                      <Activity className="h-4 w-4 text-zinc-500 dark:text-zinc-400 group-hover:text-emerald-500 transition-colors" />
                    </CardHeader>
                    <CardContent className="relative z-10">
                      <div className="text-2xl font-bold">+573</div>
                      <p className="text-xs text-emerald-500 font-medium mt-1 flex items-center">
                        <ArrowRight className="h-3 w-3 -rotate-45 mr-1" />
                        +201 since last hour
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              </motion.div>
              
              <motion.div 
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 lg:grid-cols-7 gap-6"
              >
                <motion.div variants={fadeUpVariants} className="col-span-1 lg:col-span-4">
                  <Card className="shadow-sm h-full">
                    <CardHeader>
                      <CardTitle>Revenue Overview</CardTitle>
                      <CardDescription>Monthly revenue for the current year.</CardDescription>
                    </CardHeader>
                    <CardContent className="pl-0">
                      <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                            <defs>
                              <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                                <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                              </linearGradient>
                            </defs>
                            <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                            <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                            <Tooltip 
                              contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.8)', borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                              itemStyle={{ color: '#10b981', fontWeight: 'bold' }}
                            />
                            <Area type="monotone" dataKey="total" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorTotal)" />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                <motion.div variants={fadeUpVariants} className="col-span-1 lg:col-span-3">
                  <Card className="shadow-sm h-full">
                    <CardHeader>
                      <CardTitle>Recent Sales</CardTitle>
                      <CardDescription>You made 265 sales this month.</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-8">
                        {[
                          { name: "Olivia Martin", email: "olivia.martin@email.com", amount: "+$1,999.00", initials: "OM" },
                          { name: "Jackson Lee", email: "jackson.lee@email.com", amount: "+$39.00", initials: "JL" },
                          { name: "Isabella Nguyen", email: "isabella.nguyen@email.com", amount: "+$299.00", initials: "IN" },
                          { name: "William Kim", email: "will@email.com", amount: "+$99.00", initials: "WK" },
                          { name: "Sofia Davis", email: "sofia.davis@email.com", amount: "+$39.00", initials: "SD" },
                        ].map((person, i) => (
                          <div key={i} className="flex items-center">
                            <div className="h-9 w-9 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center">
                              <span className="text-sm font-medium">{person.initials}</span>
                            </div>
                            <div className="ml-4 space-y-1">
                              <p className="text-sm font-medium leading-none">{person.name}</p>
                              <p className="text-sm text-zinc-500 dark:text-zinc-400">{person.email}</p>
                            </div>
                            <div className="ml-auto font-medium">{person.amount}</div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </motion.div>
            </div>
          </motion.section>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-200/50 dark:border-zinc-800/50 pt-16 pb-8 bg-white/50 dark:bg-zinc-950/50 backdrop-blur-sm mt-auto">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
            <div className="col-span-2 lg:col-span-2">
              <div className="flex items-center gap-2 font-bold text-xl tracking-tight mb-4">
                <div className="h-8 w-8 rounded-lg bg-zinc-900 dark:bg-zinc-50 flex items-center justify-center shadow-sm">
                  <Zap className="h-5 w-5 text-white dark:text-zinc-900" />
                </div>
                <span>NextStack</span>
              </div>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-xs mb-6">
                The modern web stack for ambitious developers. Build, deploy, and scale faster than ever before.
              </p>
              <div className="flex gap-4 text-zinc-400">
                <a href="#" className="hover:text-emerald-500 transition-colors"><Twitter className="h-5 w-5" /></a>
                <a href="#" className="hover:text-emerald-500 transition-colors"><Github className="h-5 w-5" /></a>
                <a href="#" className="hover:text-emerald-500 transition-colors"><Linkedin className="h-5 w-5" /></a>
              </div>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-zinc-900 dark:text-zinc-50">Product</h3>
              <ul className="space-y-3 text-sm text-zinc-500 dark:text-zinc-400">
                <li><a href="#" className="hover:text-emerald-500 transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-emerald-500 transition-colors">Integrations</a></li>
                <li><a href="#" className="hover:text-emerald-500 transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-emerald-500 transition-colors">Changelog</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-zinc-900 dark:text-zinc-50">Company</h3>
              <ul className="space-y-3 text-sm text-zinc-500 dark:text-zinc-400">
                <li><a href="#" className="hover:text-emerald-500 transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-emerald-500 transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-emerald-500 transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-emerald-500 transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-zinc-900 dark:text-zinc-50">Legal</h3>
              <ul className="space-y-3 text-sm text-zinc-500 dark:text-zinc-400">
                <li><a href="#" className="hover:text-emerald-500 transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-emerald-500 transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-emerald-500 transition-colors">Cookie Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-zinc-200/50 dark:border-zinc-800/50 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              © {new Date().getFullYear()} NextStack Inc. All rights reserved.
            </p>
            <div className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
              All systems operational
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
