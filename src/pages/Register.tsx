import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Mail, Lock, ArrowRight, Loader2, CheckCircle2, User } from 'lucide-react';
import { supabase } from '../supabaseClient';
import { Button, Input, Badge } from '../components/UI';

export const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    if (!name || !email || !password) {
      setError('Please fill in all fields');
      setLoading(false);
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      setLoading(false);
      return;
    }

    try {
      const { data, error: signUpError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: name,
          },
          emailRedirectTo: `${window.location.origin}/login`,
        },
      });

      if (signUpError) throw signUpError;

      if (data.user && data.session) {
        // Auto-logged in (confirmation disabled)
        navigate('/');
      } else {
        // Confirmation enabled
        setSuccess(true);
      }
    } catch (err: any) {
      console.error('Registration error:', err);
      if (err.message?.includes('User already registered')) {
        setError('This email is already registered. Please try logging in.');
      } else if (err.message?.includes('Network request failed') || err.message?.includes('Failed to fetch')) {
        setError('Network error. Please check your connection and try again.');
      } else {
        setError('Unable to create account. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-32 pb-20 flex items-center justify-center bg-brand-background px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md"
      >
        <div className="bg-white rounded-[2.5rem] shadow-premium p-10 md:p-12 border border-zinc-100 relative overflow-hidden">
          {/* Decorative background element */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-brand-secondary/20 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none opacity-50"></div>
          
          <div className="text-center mb-10 relative z-10">
            <Badge variant="primary" className="mb-4">Join Magnova</Badge>
            <h1 className="text-4xl font-display font-bold text-brand-primary mb-3">Create Account</h1>
            <p className="text-zinc-500 font-light">Start preserving your premium memories today.</p>
          </div>

          {success ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center space-y-8 py-4 relative z-10"
            >
              <div className="w-20 h-20 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 size={40} />
              </div>
              <div className="space-y-3">
                <h3 className="text-2xl font-display font-bold text-brand-primary">Verify your email</h3>
                <p className="text-zinc-500 font-light leading-relaxed">
                  We've sent a confirmation link to <br />
                  <span className="font-medium text-brand-primary">{email}</span>. <br />
                  Please check your inbox to activate your account.
                </p>
              </div>
              <div className="pt-4">
                <Button variant="outline" className="w-full" onClick={() => navigate('/login')}>
                  Back to Login
                </Button>
              </div>
            </motion.div>
          ) : (
            <form onSubmit={handleRegister} className="space-y-6 relative z-10">
              {error && (
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="p-4 bg-red-50 border border-red-100 rounded-2xl text-red-600 text-sm font-medium flex items-center gap-3"
                >
                  <div className="w-1.5 h-1.5 bg-red-500 rounded-full" />
                  {error}
                </motion.div>
              )}

              <div className="space-y-5">
                <Input
                  label="Full Name"
                  type="text"
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  icon={<User size={18} />}
                />
                <Input
                  label="Email Address"
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  icon={<Mail size={18} />}
                />
                <Input
                  label="Password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  icon={<Lock size={18} />}
                />
              </div>

              <div className="pt-2">
                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full py-5 text-lg bg-brand-primary hover:bg-brand-button-hover text-white rounded-full shadow-xl shadow-zinc-900/20"
                >
                  {loading ? (
                    <Loader2 className="animate-spin mr-2" size={20} />
                  ) : (
                    <span className="flex items-center justify-center">
                      Create Account <ArrowRight size={20} className="ml-2" />
                    </span>
                  )}
                </Button>
              </div>

              <div className="text-center pt-4">
                <p className="text-zinc-500 font-light">
                  Already have an account?{' '}
                  <Link to="/login" className="text-brand-primary font-bold hover:text-brand-primary/80 transition-colors ml-1">
                    Sign in
                  </Link>
                </p>
              </div>
            </form>
          )}
        </div>

        <p className="text-center mt-10 text-zinc-400 text-[10px] font-bold tracking-[0.2em] uppercase">
          &copy; 2024 Magnova Premium Keepsakes
        </p>
      </motion.div>
    </div>
  );
};
