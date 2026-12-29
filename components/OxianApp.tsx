"use client";

import { useEffect, useRef, useState } from "react";
import {
  Check,
  Sun,
  Moon,
  Play,
  Pause,
  RotateCcw,
  Plus,
  Trash2,
  LogOut,
  Volume2,
  VolumeX,
  Sparkles,
} from "lucide-react";
import { getNeuStyles, SoftTree, ShareMenu } from "./NeumorphicUI";

type Screen = "welcome" | "signin" | "signup" | "dashboard";

interface UserProfile {
  name: string;
  email: string;
}

interface Task {
  id: string;
  title: string;
  completed: boolean;
}

const DEFAULT_TASKS: Task[] = [
  { id: "1", title: "Review project milestones", completed: true },
  { id: "2", title: "Complete one 25-minute deep focus session", completed: false },
  { id: "3", title: "Organise notes for tomorrow", completed: false },
];

export default function OxianApp() {
  const [dark, setDark] = useState(false);
  const [screen, setScreen] = useState<Screen>("welcome");
  const [user, setUser] = useState<UserProfile | null>(null);
  const [shareOpen, setShareOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Auth form state
  const [nameInput, setNameInput] = useState("");
  const [emailInput, setEmailInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [remember, setRemember] = useState(true);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  // Dashboard: Focus Timer state
  const [timerMode, setTimerMode] = useState<"focus" | "break">("focus");
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);

  // Dashboard: Tasks state
  const [tasks, setTasks] = useState<Task[]>(DEFAULT_TASKS);
  const [newTask, setNewTask] = useState("");
  const [taskFilter, setTaskFilter] = useState<"all" | "active" | "done">("all");

  // Dashboard: Web Audio Ambient Rain/Wind state
  const [ambientOn, setAmbientOn] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

  const neu = getNeuStyles(dark);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2400);
  };

  // Hydrate saved theme, session, and tasks safely on client
  useEffect(() => {
    const savedTheme = localStorage.getItem("oxian_theme");
    if (savedTheme === "dark") setDark(true);

    const savedTasks = localStorage.getItem("oxian_tasks");
    if (savedTasks) {
      try {
        setTasks(JSON.parse(savedTasks));
      } catch {
        // ignore invalid JSON
      }
    }

    const savedUser = localStorage.getItem("oxian_user");
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch {
        // ignore
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("oxian_theme", dark ? "dark" : "light");
  }, [dark]);

  useEffect(() => {
    localStorage.setItem("oxian_tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Countdown timer loop
  useEffect(() => {
    if (!isRunning) return;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          notify(
            timerMode === "focus"
              ? "Focus session complete! Take a short break."
              : "Break finished! Ready to focus again."
          );
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isRunning, timerMode]);

  // Clean up Web Audio on unmount
  useEffect(() => {
    return () => {
      audioCtxRef.current?.close();
    };
  }, []);

  const toggleAmbientSound = () => {
    if (ambientOn) {
      audioCtxRef.current?.close();
      audioCtxRef.current = null;
      setAmbientOn(false);
      return;
    }

    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      const bufferSize = ctx.sampleRate * 3;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = buffer.getChannelData(0);

      // Soft brown noise (sounds like gentle rain/wind)
      let lastOut = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        output[i] = (lastOut + 0.02 * white) / 1.02;
        lastOut = output[i];
        output[i] *= 2.5;
      }

      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 380;

      const gain = ctx.createGain();
      gain.gain.value = 0.14;

      source.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      source.start();

      audioCtxRef.current = ctx;
      gainNodeRef.current = gain;
      setAmbientOn(true);
      notify("Calm ambient rain enabled");
    } catch {
      notify("Audio not supported in this browser");
    }
  };

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const displayName = nameInput.trim() || "Explorer";
    const profile: UserProfile = {
      name: displayName,
      email: emailInput.trim() || `${displayName.toLowerCase().replace(/\s+/g, "")}@oxian.app`,
    };
    setUser(profile);
    if (remember) {
      localStorage.setItem("oxian_user", JSON.stringify(profile));
    }
    setPasswordInput("");
    setShareOpen(false);
    setScreen("dashboard");
    notify(`Welcome, ${profile.name}`);
  };

  const handleDemoLogin = () => {
    const demo: UserProfile = { name: "Alex", email: "alex@oxian.app" };
    setUser(demo);
    setShareOpen(false);
    setScreen("dashboard");
    notify("Entered Demo Workspace");
  };

  const handleLogout = () => {
    localStorage.removeItem("oxian_user");
    if (ambientOn) toggleAmbientSound();
    setIsRunning(false);
    setUser(null);
    setScreen("welcome");
    notify("Signed out");
  };

  const switchTimerMode = (mode: "focus" | "break") => {
    setTimerMode(mode);
    setIsRunning(false);
    setSecondsLeft(mode === "focus" ? 25 * 60 : 5 * 60);
  };

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    setTasks((prev) => [
      { id: Date.now().toString(), title: newTask.trim(), completed: false },
      ...prev,
    ]);
    setNewTask("");
  };

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (screen === "dashboard") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -y * 7, y: x * 7 });
  };

  // Timer formatting & SVG ring math
  const totalDuration = timerMode === "focus" ? 25 * 60 : 5 * 60;
  const progress = 1 - secondsLeft / totalDuration;
  const radius = 76;
  const circumference = 2 * Math.PI * radius;
  const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const seconds = String(secondsLeft % 60).padStart(2, "0");

  const completedCount = tasks.filter((t) => t.completed).length;
  const filteredTasks = tasks.filter((t) =>
    taskFilter === "all" ? true : taskFilter === "active" ? !t.completed : t.completed
  );

  const isWelcome = screen === "welcome";

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      className={`relative flex min-h-screen w-full flex-col items-center justify-center overflow-x-hidden px-4 py-8 transition-colors duration-500 ${neu.pageBg}`}
      style={{ perspective: "1200px" }}
    >
      {/* Floating Toast Notification */}
      <div
        className={`fixed top-6 left-1/2 z-50 -translate-x-1/2 rounded-full px-5 py-2.5 text-xs font-medium transition-all duration-300 ${neu.extrudedSm} ${
          toast ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-4 opacity-0"
        }`}
      >
        {toast}
      </div>

      {/* ======================= VIEW 1: WELCOME & AUTH CARD ======================= */}
      {screen !== "dashboard" ? (
        <div
          className="relative z-10 transition-transform duration-200 ease-out"
          style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
        >
          {/* Tilted 3D Back Plate when Share is open */}
          <div
            className={`pointer-events-none absolute inset-0 rounded-[40px] ${neu.extruded} transition-all duration-500 ${
              shareOpen ? "rotate-12 scale-105 opacity-100" : "rotate-0 scale-95 opacity-0"
            }`}
          />

          <div
            className={`relative h-[640px] w-[340px] rounded-[40px] transition-all duration-500 sm:w-[380px] ${neu.extruded}`}
          >
            {/* Sliding Sculpted Trees */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[40px]">
              <div
                className={`absolute bottom-0 left-1/2 flex -translate-x-1/2 items-end gap-4 transition-all duration-700 ease-in-out ${
                  isWelcome ? "translate-y-[-28px] opacity-100" : "translate-y-[62px] opacity-85"
                }`}
              >
                <SoftTree size="lg" dark={dark} />
                <SoftTree size="sm" dark={dark} />
                <SoftTree size="lg" dark={dark} />
                <SoftTree size="sm" dark={dark} />
              </div>
            </div>

            {/* WELCOME OVERLAY */}
            <div
              className={`absolute inset-0 z-10 flex flex-col items-center pt-24 transition-all duration-500 ease-out ${
                isWelcome
                  ? "pointer-events-auto translate-y-0 opacity-100"
                  : "pointer-events-none -translate-y-10 opacity-0"
              }`}
            >
              <button
                type="button"
                onClick={() => setScreen("signin")}
                aria-label="Open Sign In"
                className={`group flex h-20 w-20 cursor-pointer items-center justify-center rounded-full transition-all duration-300 hover:scale-105 active:scale-95 ${neu.extruded}`}
              >
                <div
                  className={`h-6 w-6 rounded-full border-[3.5px] transition-transform duration-300 group-hover:scale-110 ${
                    dark
                      ? "border-slate-300/80 shadow-[inset_2px_2px_4px_#0f131a]"
                      : "border-white shadow-[inset_2px_2px_4px_#cbd5e1]"
                  }`}
                />
              </button>

              <div className="mt-12 flex flex-col items-center gap-2.5 text-center">
                <span className={`text-lg font-semibold tracking-wide ${dark ? "text-slate-200" : "text-slate-600"}`}>
                  Welcome
                </span>
                <span className={`text-sm font-medium ${dark ? "text-slate-400" : "text-slate-500"}`}>
                  To
                </span>
                <span className={`text-2xl font-bold tracking-wider ${dark ? "text-white" : "text-slate-700"}`}>
                  Oxian
                </span>
                <p className="mt-2 max-w-[220px] text-xs text-slate-400">
                  A calm, soft-3D workspace for deep focus &amp; daily clarity.
                </p>
              </div>

              <button
                type="button"
                onClick={handleDemoLogin}
                className={`mt-7 flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition hover:scale-105 active:scale-95 ${neu.extrudedSm} ${neu.activePress}`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                Try Demo Workspace
              </button>
            </div>

            {/* SIGN IN / SIGN UP FORM */}
            <div
              className={`relative z-20 flex h-full flex-col justify-between px-7 pb-7 pt-7 transition-all duration-500 ease-out ${
                isWelcome
                  ? "pointer-events-none translate-y-10 opacity-0"
                  : "pointer-events-auto translate-y-0 opacity-100"
              }`}
            >
              <div>
                <div className="mb-6 flex justify-center">
                  <div className={`relative flex h-24 w-24 items-center justify-center rounded-[26px] ${neu.pressed}`}>
                    <button
                      type="button"
                      onClick={() => {
                        setShareOpen(false);
                        setScreen("welcome");
                      }}
                      title="Back to Welcome"
                      className={`flex h-12 w-12 cursor-pointer items-center justify-center rounded-full transition hover:scale-105 active:scale-95 ${neu.extrudedSm}`}
                    >
                      <div
                        className={`h-4 w-4 rounded-full border-[3px] ${
                          dark
                            ? "border-slate-300/80 shadow-[inset_2px_2px_4px_#0f131a]"
                            : "border-white shadow-[inset_2px_2px_4px_#cbd5e1]"
                        }`}
                      />
                    </button>
                  </div>
                </div>

                <form onSubmit={handleAuthSubmit} className="flex flex-col gap-4">
                  {screen === "signup" && (
                    <input
                      type="email"
                      required
                      value={emailInput}
                      onChange={(e) => setEmailInput(e.target.value)}
                      placeholder="Email Address"
                      className={`w-full rounded-full px-6 py-3.5 text-sm outline-none transition ${neu.pressed} ${neu.input}`}
                    />
                  )}

                  <input
                    type="text"
                    required
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    placeholder="User Name"
                    className={`w-full rounded-full px-6 py-3.5 text-sm outline-none transition ${neu.pressed} ${neu.input}`}
                  />

                  <input
                    type="password"
                    required
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    placeholder="Password"
                    className={`w-full rounded-full px-6 py-3.5 text-sm outline-none transition ${neu.pressed} ${neu.input}`}
                  />

                  <div className="flex items-center justify-between px-2 pt-1 text-xs text-slate-400">
                    <button
                      type="button"
                      onClick={() => notify("Use any username & password, or click Demo")}
                      className={`cursor-pointer transition ${dark ? "hover:text-slate-200" : "hover:text-slate-600"}`}
                    >
                      Forget Password?
                    </button>

                    <button
                      type="button"
                      onClick={() => setRemember((prev) => !prev)}
                      aria-label="Remember me"
                      className={`flex h-7 w-7 cursor-pointer items-center justify-center rounded-full transition-all ${
                        remember ? neu.pressed : neu.extrudedSm
                      }`}
                    >
                      <Check
                        className={`h-3.5 w-3.5 transition ${
                          remember
                            ? dark
                              ? "text-slate-100 opacity-100"
                              : "text-slate-700 opacity-100"
                            : "opacity-25"
                        }`}
                      />
                    </button>
                  </div>

                  <div className="mt-2 flex flex-col items-center gap-3">
                    <button
                      type="submit"
                      className={`w-44 cursor-pointer rounded-full py-3.5 text-sm font-semibold transition-all duration-150 hover:scale-[1.03] active:scale-[0.97] ${neu.extrudedSm} ${neu.activePress} ${
                        dark ? "text-slate-100" : "text-slate-700"
                      }`}
                    >
                      {screen === "signin" ? "Sign In" : "Sign Up"}
                    </button>

                    <button
                      type="button"
                      onClick={handleDemoLogin}
                      className="cursor-pointer text-[11px] text-slate-400 underline-offset-4 hover:underline"
                    >
                      Skip &amp; open Demo Workspace
                    </button>
                  </div>
                </form>
              </div>

              {/* Bottom Row: Mode Switch + Real Share Menu */}
              <div className="flex items-center justify-between px-1">
                <button
                  type="button"
                  onClick={() => setScreen((prev) => (prev === "signin" ? "signup" : "signin"))}
                  className={`cursor-pointer text-xs transition ${
                    dark ? "text-slate-400 hover:text-slate-200" : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  {screen === "signin" ? (
                    <span>
                      New here? <strong className={dark ? "text-slate-100" : "text-slate-700"}>Sign Up</strong>
                    </span>
                  ) : (
                    <span>
                      Already Registered? <strong className={dark ? "text-slate-100" : "text-slate-700"}>Sign In</strong>
                    </span>
                  )}
                </button>

                <ShareMenu dark={dark} direction="up" onNotify={notify} onToggle={setShareOpen} />
              </div>
            </div>

            {/* Dark / Light Mode Toggle (placed last at z-50 so it is always clickable) */}
            <button
              type="button"
              onClick={() => setDark((prev) => !prev)}
              aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
              className={`absolute right-6 top-6 z-50 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full transition-all duration-300 hover:scale-105 active:scale-95 ${neu.extrudedSm} ${
                dark ? "text-amber-300" : "text-slate-600"
              }`}
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      ) : (
        /* ======================= VIEW 2: FULL WORKSPACE DASHBOARD ======================= */
        <div className="w-full max-w-5xl space-y-8">
          {/* Top Soft-3D Header Bar */}
          <header
            className={`flex flex-wrap items-center justify-between gap-4 rounded-[32px] px-6 py-4 ${neu.extruded}`}
          >
            <div className="flex items-center gap-3.5">
              <div className={`flex h-11 w-11 items-center justify-center rounded-full ${neu.pressed}`}>
                <div
                  className={`h-4 w-4 rounded-full border-[3px] ${
                    dark ? "border-slate-300" : "border-white"
                  }`}
                />
              </div>
              <div>
                <h1 className={`text-base font-bold tracking-wide ${dark ? "text-white" : "text-slate-800"}`}>
                  Oxian Workspace
                </h1>
                <p className="text-xs text-slate-400">
                  Welcome back, {user?.name ?? "Explorer"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <ShareMenu dark={dark} direction="down" onNotify={notify} />

              <button
                type="button"
                onClick={() => setDark((prev) => !prev)}
                aria-label="Toggle theme"
                className={`flex h-10 w-10 cursor-pointer items-center justify-center rounded-full transition hover:scale-105 active:scale-95 ${neu.extrudedSm} ${
                  dark ? "text-amber-300" : "text-slate-600"
                }`}
              >
                {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>

              <button
                type="button"
                onClick={handleLogout}
                title="Sign out"
                className={`flex h-10 cursor-pointer items-center gap-2 rounded-full px-4 text-xs font-semibold transition hover:scale-105 active:scale-95 ${neu.extrudedSm} ${neu.activePress}`}
              >
                <LogOut className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Sign Out</span>
              </button>
            </div>
          </header>

          {/* Main 2-Column Soft-3D Bento Grid */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* LEFT COLUMN: Focus Timer + Ambient Rain */}
            <div className="flex flex-col gap-8 lg:col-span-5">
              {/* Focus Timer Card */}
              <section className={`flex flex-col items-center rounded-[36px] p-7 ${neu.extruded}`}>
                <div className={`mb-6 flex rounded-full p-1.5 ${neu.pressed}`}>
                  <button
                    type="button"
                    onClick={() => switchTimerMode("focus")}
                    className={`cursor-pointer rounded-full px-5 py-2 text-xs font-semibold transition ${
                      timerMode === "focus" ? neu.extrudedSm : "text-slate-400"
                    }`}
                  >
                    Focus 25m
                  </button>
                  <button
                    type="button"
                    onClick={() => switchTimerMode("break")}
                    className={`cursor-pointer rounded-full px-5 py-2 text-xs font-semibold transition ${
                      timerMode === "break" ? neu.extrudedSm : "text-slate-400"
                    }`}
                  >
                    Break 5m
                  </button>
                </div>

                {/* Circular 3D Dial */}
                <div className={`relative flex h-48 w-48 items-center justify-center rounded-full ${neu.pressed}`}>
                  <svg className="h-44 w-44 -rotate-90" viewBox="0 0 180 180">
                    <circle
                      cx="90"
                      cy="90"
                      r={radius}
                      fill="none"
                      stroke={dark ? "#2a3345" : "#dce3ee"}
                      strokeWidth="8"
                    />
                    <circle
                      cx="90"
                      cy="90"
                      r={radius}
                      fill="none"
                      stroke={dark ? "#94a3b8" : "#475569"}
                      strokeWidth="8"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      strokeDashoffset={circumference * (1 - progress)}
                      className="transition-all duration-500"
                    />
                  </svg>
                  <div className="absolute flex flex-col items-center">
                    <span className={`text-3xl font-bold tabular-nums tracking-wider ${dark ? "text-white" : "text-slate-800"}`}>
                      {minutes}:{seconds}
                    </span>
                    <span className="mt-1 text-[11px] uppercase tracking-widest text-slate-400">
                      {isRunning ? "In Session" : "Paused"}
                    </span>
                  </div>
                </div>

                {/* Timer Controls */}
                <div className="mt-7 flex items-center gap-5">
                  <button
                    type="button"
                    onClick={() => setIsRunning((prev) => !prev)}
                    className={`flex h-12 w-32 cursor-pointer items-center justify-center gap-2 rounded-full text-sm font-semibold transition hover:scale-105 active:scale-95 ${
                      isRunning ? neu.pressed : neu.extrudedSm
                    }`}
                  >
                    {isRunning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                    {isRunning ? "Pause" : "Start"}
                  </button>

                  <button
                    type="button"
                    onClick={() => switchTimerMode(timerMode)}
                    aria-label="Reset timer"
                    className={`flex h-12 w-12 cursor-pointer items-center justify-center rounded-full transition hover:scale-105 active:scale-95 ${neu.extrudedSm} ${neu.activePress}`}
                  >
                    <RotateCcw className="h-4 w-4" />
                  </button>
                </div>
              </section>

              {/* Ambient Rain Sound Card */}
              <section className={`flex items-center justify-between rounded-[30px] px-6 py-5 ${neu.extruded}`}>
                <div>
                  <h2 className={`text-sm font-semibold ${dark ? "text-white" : "text-slate-800"}`}>
                    Calm Rain Ambience
                  </h2>
                  <p className="text-xs text-slate-400">
                    {ambientOn ? "Playing gentle soft noise" : "Synthesised focus soundscape"}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={toggleAmbientSound}
                  aria-label="Toggle ambient rain sound"
                  className={`flex h-12 w-12 cursor-pointer items-center justify-center rounded-full transition hover:scale-105 active:scale-95 ${
                    ambientOn ? neu.pressed : neu.extrudedSm
                  }`}
                >
                  {ambientOn ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5 text-slate-400" />}
                </button>
              </section>
            </div>

            {/* RIGHT COLUMN: Daily Tasks + Sculpted Forest Progress */}
            <div className="flex flex-col justify-between gap-8 lg:col-span-7">
              <section className={`flex flex-1 flex-col rounded-[36px] p-7 ${neu.extruded}`}>
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className={`text-base font-bold ${dark ? "text-white" : "text-slate-800"}`}>
                      Daily Intentions
                    </h2>
                    <p className="text-xs text-slate-400">
                      {completedCount} of {tasks.length} completed
                    </p>
                  </div>

                  {/* Filter Pills */}
                  <div className={`flex rounded-full p-1 text-xs ${neu.pressed}`}>
                    {(["all", "active", "done"] as const).map((tab) => (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setTaskFilter(tab)}
                        className={`cursor-pointer rounded-full px-3.5 py-1.5 capitalize transition ${
                          taskFilter === tab ? `${neu.extrudedSm} font-semibold` : "text-slate-400"
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Add New Task Form */}
                <form onSubmit={addTask} className="mb-6 flex gap-3">
                  <input
                    type="text"
                    value={newTask}
                    onChange={(e) => setNewTask(e.target.value)}
                    placeholder="Add a calm focus task..."
                    className={`flex-1 rounded-full px-5 py-3 text-sm outline-none transition ${neu.pressed} ${neu.input}`}
                  />
                  <button
                    type="submit"
                    aria-label="Add task"
                    className={`flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full transition hover:scale-105 active:scale-95 ${neu.extrudedSm} ${neu.activePress}`}
                  >
                    <Plus className="h-5 w-5" />
                  </button>
                </form>

                {/* Task Items */}
                <div className="flex flex-1 flex-col gap-3.5">
                  {filteredTasks.length === 0 ? (
                    <div className={`flex flex-1 items-center justify-center rounded-3xl py-10 text-xs text-slate-400 ${neu.pressed}`}>
                      No tasks in this view.
                    </div>
                  ) : (
                    filteredTasks.map((task) => (
                      <div
                        key={task.id}
                        className={`flex items-center justify-between gap-3 rounded-2xl px-4 py-3.5 transition ${
                          task.completed ? neu.pressed : neu.extrudedSm
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => toggleTask(task.id)}
                          className="flex flex-1 cursor-pointer items-center gap-3.5 text-left"
                        >
                          <span
                            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition ${
                              task.completed ? neu.extrudedSm : neu.pressed
                            }`}
                          >
                            {task.completed && <Check className="h-3.5 w-3.5" />}
                          </span>
                          <span
                            className={`text-sm transition ${
                              task.completed ? "text-slate-400 line-through" : ""
                            }`}
                          >
                            {task.title}
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => deleteTask(task.id)}
                          aria-label="Delete task"
                          className="cursor-pointer p-1.5 text-slate-400 transition hover:text-rose-500"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))
                  )}
                </div>

                {/* Signature Oxian Sculpted Trees at Bottom of Workspace */}
                <div className="mt-8 flex items-end justify-center gap-6 border-t border-slate-400/15 pt-6">
                  <SoftTree size="md" dark={dark} highlighted={completedCount >= 1} />
                  <SoftTree size="sm" dark={dark} highlighted={completedCount >= 2} />
                  <SoftTree size="md" dark={dark} highlighted={completedCount >= 3} />
                  <SoftTree size="sm" dark={dark} highlighted={completedCount >= 4} />
                </div>
              </section>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}