import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button, Input } from '../components';
import { authService } from '../utils/auth';
import { validateEmail, validatePassword, VALID_CREDENTIALS } from '../utils/validation';

export const LoginPage = () => {
  const navigate = useNavigate();
  const rememberedEmail = useMemo(() => authService.getRememberedEmail(), []);
  const remembered = useMemo(() => authService.isRemembered(), []);

  const [email, setEmail] = useState(rememberedEmail ?? '');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(remembered);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (rememberedEmail) {
      setEmail(rememberedEmail);
    }
  }, [rememberedEmail]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!validateEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (!validatePassword(password)) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setIsLoading(true);

    const isValid =
      email.trim().toLowerCase() === VALID_CREDENTIALS.email &&
      password === VALID_CREDENTIALS.password;

    if (!isValid) {
      setIsLoading(false);
      setError('Invalid credentials. Please try again.');
      return;
    }

    authService.login();
    authService.setRememberMe(email, rememberMe);
    setIsLoading(false);
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f8fafc] via-[#f6f8fb] to-[#eef2f7] flex items-center justify-center px-4 sm:px-6 py-8 relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(59,130,246,0.08),transparent_60%)]"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="w-full max-w-md relative z-10"
      >
        <div className="bg-white/92 backdrop-blur-md border border-slate-200/50 rounded-3xl shadow-[0_16px_50px_rgba(15,23,42,0.12)] p-8 sm:p-9 md:p-10">
          <div className="text-center mb-8">
            <h1 className="text-2xl md:text-3xl font-bold text-slate-900">Welcome Back</h1>
            <p className="text-sm text-slate-500/80 mt-2">Sign in to continue to your Task Board</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <Input
              label="Email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              icon={
                <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8m-18 8h18a2 2 0 002-2V8a2 2 0 00-2-2H3a2 2 0 00-2 2v6a2 2 0 002 2z"
                  />
                </svg>
              }
            />

            <Input
              label="Password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              icon={
                <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 11c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 20a8 8 0 0116 0"
                  />
                </svg>
              }
            />

            {error && (
              <div className="text-sm text-red-600 bg-red-50 border border-red-200/60 rounded-xl px-3 py-2">
                {error}
              </div>
            )}

            <div className="flex items-center justify-between gap-4">
              <label className="flex items-center gap-2.5 text-sm text-slate-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-slate-300 accent-slate-900"
                />
                Remember me
              </label>
              <button
                type="button"
                className="text-sm text-slate-500 hover:text-slate-900 underline-offset-4 hover:underline transition-colors"
              >
                Forgot password?
              </button>
            </div>

            <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.98 }} className="pt-1">
              <Button
                type="submit"
                size="lg"
                isLoading={isLoading}
                disabled={isLoading}
                className="w-full rounded-xl h-11 bg-gradient-to-r from-slate-900 to-slate-700 text-white shadow-[0_10px_24px_rgba(15,23,42,0.2)] hover:shadow-[0_12px_30px_rgba(15,23,42,0.25)] transition-all duration-200"
              >
                Sign In
              </Button>
            </motion.div>
          </form>

          <div className="mt-7 pt-4 border-t border-slate-200/60">
            <div className="text-[11px] text-slate-500 mb-2">Demo credentials</div>
            <div className="text-xs font-mono text-slate-600">intern@demo.com</div>
            <div className="text-xs font-mono text-slate-600">intern123</div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
