import { useState } from "react";
import { useAuth, DEMO_CREDENTIALS, type UserRole } from "@/lib/auth-context";
import { Eye, EyeOff, LogIn, ShieldCheck, Stethoscope, UserCog, Crown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const ROLES: { key: UserRole; label: string; icon: typeof Crown; description: string }[] = [
  { key: "MD", label: "Managing Director", icon: Crown, description: "Full access to all modules" },
  { key: "MR", label: "Medical Rep", icon: UserCog, description: "Field operations & orders" },
  { key: "Doctor", label: "Doctor", icon: Stethoscope, description: "Prescriptions & reports" },
];

export default function Login() {
  const { login } = useAuth();
  const [selectedRole, setSelectedRole] = useState<UserRole>("MD");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const creds = DEMO_CREDENTIALS[selectedRole];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    await new Promise((r) => setTimeout(r, 800));

    const success = login(email, password, selectedRole);
    if (!success) {
      setError("Invalid email or password. Please try again.");
    }
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen flex font-sans">
      {/* Left panel — branding */}
      <div className="hidden lg:flex lg:w-[52%] relative overflow-hidden items-center justify-center bg-[#141A14]">
        {/* Decorative gradient orbs */}
        <div className="absolute top-[-120px] left-[-80px] w-[420px] h-[420px] rounded-full bg-[#4A8C42]/20 blur-[100px]" />
        <div className="absolute bottom-[-100px] right-[-60px] w-[360px] h-[360px] rounded-full bg-[#2D5A27]/25 blur-[90px]" />
        <div className="absolute top-[40%] left-[60%] w-[200px] h-[200px] rounded-full bg-[#4A8C42]/10 blur-[80px]" />

        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />

        <div className="relative z-10 flex flex-col items-center px-12 text-center max-w-lg">
          <img
            src="/Himeros%20pharma.png"
            alt="Himeros Pharma"
            className="h-[140px] w-auto object-contain drop-shadow-2xl mb-8 animate-fade-in"
          />
          <h1 className="text-[2rem] font-bold text-white leading-tight tracking-tight mb-4">
            Pharma Management
            <br />
            <span className="text-[#4A8C42]">Portal</span>
          </h1>
          <p className="text-[#9BAA9B] text-sm leading-relaxed max-w-sm">
            Streamline your pharmaceutical operations with real-time analytics,
            inventory management, and comprehensive reporting.
          </p>

          {/* Feature pills */}
          <div className="flex flex-wrap justify-center gap-2 mt-8">
            {["Inventory", "Analytics", "Orders", "CRM", "Reports"].map((f) => (
              <span
                key={f}
                className="px-3 py-1.5 rounded-full text-[11px] font-medium tracking-wide bg-white/5 text-[#9BAA9B] border border-white/5"
              >
                {f}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel — login form */}
      <div className="flex-1 flex items-center justify-center bg-[#F0F2EE] px-6 py-12">
        <div className="w-full max-w-[440px]">
          {/* Mobile logo */}
          <div className="flex lg:hidden justify-center mb-8">
            <img
              src="/Himeros%20pharma.png"
              alt="Himeros Pharma"
              className="h-[80px] w-auto object-contain"
            />
          </div>

          <div className="bg-white rounded-2xl shadow-lg shadow-black/[0.04] border border-[#E2E6DF] p-8 md:p-10">
            {/* Header */}
            <div className="mb-6">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-[#2D5A27] text-white">
                  <ShieldCheck className="w-[18px] h-[18px]" />
                </div>
                <h2 className="text-xl font-bold text-[#1A1F1A] tracking-tight">
                  Welcome back
                </h2>
              </div>
              <p className="text-[#6B7B6B] text-sm ml-[46px]">
                Select your role and sign in to continue
              </p>
            </div>

            {/* Role selector tabs */}
            <div className="grid grid-cols-3 gap-2 mb-6">
              {ROLES.map((role) => {
                const isActive = selectedRole === role.key;
                return (
                  <button
                    key={role.key}
                    type="button"
                    onClick={() => {
                      setSelectedRole(role.key);
                      setEmail("");
                      setPassword("");
                      setError("");
                    }}
                    className={`relative flex flex-col items-center gap-1.5 rounded-xl px-2 py-3 text-center transition-all duration-200 border-2 cursor-pointer ${
                      isActive
                        ? "border-[#2D5A27] bg-[#2D5A27]/5 shadow-sm"
                        : "border-[#E2E6DF] bg-[#F7F8F6] hover:border-[#9BAA9B] hover:bg-white"
                    }`}
                  >
                    <div
                      className={`flex items-center justify-center w-8 h-8 rounded-lg transition-colors ${
                        isActive
                          ? "bg-[#2D5A27] text-white"
                          : "bg-[#E2E6DF] text-[#6B7B6B]"
                      }`}
                    >
                      <role.icon className="w-4 h-4" />
                    </div>
                    <span
                      className={`text-xs font-semibold transition-colors ${
                        isActive ? "text-[#2D5A27]" : "text-[#6B7B6B]"
                      }`}
                    >
                      {role.key}
                    </span>
                    <span className="text-[9px] text-[#9BAA9B] leading-tight hidden sm:block">
                      {role.description}
                    </span>
                    {isActive && (
                      <motion.div
                        layoutId="activeRoleDot"
                        className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-[#4A8C42] border-2 border-white shadow"
                        transition={{ type: "spring", stiffness: 400, damping: 25 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.form
                key={selectedRole}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                onSubmit={handleSubmit}
                className="flex flex-col gap-5"
              >
                {/* Email */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="login-email"
                    className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6B7B6B]"
                  >
                    Email Address
                  </label>
                  <input
                    id="login-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={creds.email}
                    className="w-full h-11 rounded-[10px] border border-[#D8DDD5] bg-[#F7F8F6] px-4 text-sm text-[#1A1F1A] placeholder:text-[#9BAA9B] outline-none transition-all focus:border-[#4A8C42] focus:ring-2 focus:ring-[#4A8C42]/20"
                  />
                </div>

                {/* Password */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="login-password"
                    className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6B7B6B]"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <input
                      id="login-password"
                      type={showPassword ? "text" : "password"}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full h-11 rounded-[10px] border border-[#D8DDD5] bg-[#F7F8F6] px-4 pr-11 text-sm text-[#1A1F1A] placeholder:text-[#9BAA9B] outline-none transition-all focus:border-[#4A8C42] focus:ring-2 focus:ring-[#4A8C42]/20"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9BAA9B] hover:text-[#6B7B6B] transition-colors"
                      tabIndex={-1}
                    >
                      {showPassword ? (
                        <EyeOff className="w-[18px] h-[18px]" />
                      ) : (
                        <Eye className="w-[18px] h-[18px]" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Remember / Forgot */}
                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      className="h-4 w-4 rounded border-[#D8DDD5] text-[#4A8C42] focus:ring-[#4A8C42]/30 accent-[#4A8C42]"
                    />
                    <span className="text-xs text-[#6B7B6B]">Remember me</span>
                  </label>
                  <button
                    type="button"
                    className="text-xs text-[#4A8C42] font-medium hover:text-[#2D5A27] transition-colors"
                  >
                    Forgot password?
                  </button>
                </div>

                {/* Error message */}
                {error && (
                  <div className="flex items-center gap-2 bg-red-50 text-red-600 text-sm rounded-[10px] px-4 py-2.5 border border-red-100 animate-shake">
                    <span className="shrink-0 text-base">⚠</span>
                    {error}
                  </div>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="flex items-center justify-center gap-2 h-11 rounded-[10px] bg-[#2D5A27] text-white font-semibold text-sm
                    transition-all hover:bg-[#4A8C42] active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed
                    shadow-md shadow-[#2D5A27]/20"
                >
                  {isLoading ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Signing in…
                    </span>
                  ) : (
                    <>
                      <LogIn className="w-4 h-4" />
                      Sign In as {selectedRole}
                    </>
                  )}
                </button>
              </motion.form>
            </AnimatePresence>

            {/* Demo credentials hint */}
            <div className="mt-6 p-3.5 rounded-xl bg-[#F0F2EE] border border-[#E2E6DF]">
              <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#6B7B6B] mb-2">
                Demo Credentials — {selectedRole}
              </p>
              <div className="flex flex-col gap-1 text-xs text-[#1A1F1A] font-mono">
                <span>
                  <span className="text-[#9BAA9B]">Email:</span>{" "}
                  {creds.email}
                </span>
                <span>
                  <span className="text-[#9BAA9B]">Pass:</span>{" "}
                  {creds.password}
                </span>
              </div>
            </div>
          </div>

          <p className="text-center text-[11px] text-[#9BAA9B] mt-6">
            © 2026 Himeros Pharma. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}
