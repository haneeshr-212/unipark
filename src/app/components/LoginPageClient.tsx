'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import AppLogo from '@/components/ui/AppLogo';
import {
  Eye, EyeOff, Copy, Check, ChevronRight, Car,
  GraduationCap, Users, ShieldCheck, Mail, Lock,
  User, Hash, Phone, Loader2, AlertCircle, CheckCircle2,
} from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


type Role = 'student' | 'faculty' | 'visitor' | 'admin';

interface LoginForm {
  email: string;
  password: string;
  rememberMe: boolean;
}

interface RegisterForm {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: Role;
  universityId: string;
  department: string;
  vehiclePlate: string;
  vehicleModel: string;
  password: string;
  confirmPassword: string;
  agreeTerms: boolean;
}

interface DemoCredential {
  role: Role;
  label: string;
  email: string;
  password: string;
  icon: React.ElementType;
  color: string;
  bg: string;
}

const demoCredentials: DemoCredential[] = [
  {
    role: 'student',
    label: 'Student',
    email: 'maya.chen@state.edu',
    password: 'Student#2026',
    icon: GraduationCap,
    color: '#0F4C81',
    bg: '#E0EDF8',
  },
  {
    role: 'faculty',
    label: 'Faculty',
    email: 'prof.williams@state.edu',
    password: 'Faculty#2026',
    icon: Users,
    color: '#065F46',
    bg: '#ECFDF5',
  },
  {
    role: 'admin',
    label: 'Admin',
    email: 'admin@unipark.edu',
    password: 'Admin#UniPark26',
    icon: ShieldCheck,
    color: '#7C3AED',
    bg: '#EDE9FE',
  },
  {
    role: 'visitor',
    label: 'Visitor',
    email: 'visitor@gmail.com',
    password: 'Visitor#2026',
    icon: Car,
    color: '#92400E',
    bg: '#FFFBEB',
  },
];

export default function LoginPageClient() {
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loginLoading, setLoginLoading] = useState(false);
  const [registerLoading, setRegisterLoading] = useState(false);
  const [loginSuccess, setLoginSuccess] = useState(false);
  const [registerSuccess, setRegisterSuccess] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [selectedRole, setSelectedRole] = useState<Role>('student');

  const loginForm = useForm<LoginForm>({ defaultValues: { rememberMe: false } });
  const registerForm = useForm<RegisterForm>({ defaultValues: { role: 'student' } });

  const watchedRole = registerForm.watch('role', 'student');

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text).catch(() => {});
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const autofillCredential = (cred: DemoCredential) => {
    loginForm.setValue('email', cred.email);
    loginForm.setValue('password', cred.password);
    setLoginError('');
  };

  const onLogin = async (data: LoginForm) => {
    setLoginLoading(true);
    setLoginError('');
    // BACKEND INTEGRATION: POST /api/auth/login with { email, password }
    await new Promise((r) => setTimeout(r, 1400));
    const valid = demoCredentials.find(
      (c) => c.email === data.email && c.password === data.password
    );
    setLoginLoading(false);
    if (!valid) {
      setLoginError('Invalid credentials — use the demo accounts below to sign in.');
      return;
    }
    setLoginSuccess(true);
    setTimeout(() => {
      if (valid.role === 'admin') {
        window.location.href = '/admin-dashboard';
      } else {
        window.location.href = '/slot-availability-booking';
      }
    }, 800);
  };

  const onRegister = async (data: RegisterForm) => {
    if (data.password !== data.confirmPassword) {
      registerForm.setError('confirmPassword', { message: 'Passwords do not match' });
      return;
    }
    if (!data.agreeTerms) {
      registerForm.setError('agreeTerms', { message: 'You must agree to the terms' });
      return;
    }
    setRegisterLoading(true);
    // BACKEND INTEGRATION: POST /api/auth/register with full user + vehicle data
    await new Promise((r) => setTimeout(r, 1600));
    setRegisterLoading(false);
    setRegisterSuccess(true);
    setTimeout(() => {
      setActiveTab('login');
      setRegisterSuccess(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen flex" style={{ backgroundColor: 'var(--background)' }}>
      {/* Left brand panel */}
      <div
        className="hidden lg:flex flex-col justify-between w-[480px] xl:w-[540px] flex-shrink-0 relative overflow-hidden p-10"
        style={{ backgroundColor: 'var(--primary)' }}
      >
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10" aria-hidden="true">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="parking-grid" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
                <rect x="10" y="8" width="16" height="44" rx="3" fill="white" opacity="0.4" />
                <rect x="34" y="8" width="16" height="44" rx="3" fill="white" opacity="0.4" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#parking-grid)" />
          </svg>
        </div>

        {/* Logo */}
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: 'rgba(255,255,255,0.15)' }}>
              <AppLogo size={28} />
            </div>
            <span className="text-white font-semibold text-xl">UniPark</span>
          </div>

          <h1 className="text-white font-bold text-4xl leading-tight mb-4">
            Campus Parking,<br />
            <span style={{ color: '#7DD3C8' }}>Intelligently Managed.</span>
          </h1>
          <p className="text-blue-200 text-base leading-relaxed">
            Reserve your spot before you leave home. Real-time availability, instant confirmation, and contactless entry — all in one place.
          </p>
        </div>

        {/* Stats */}
        <div className="relative z-10 grid grid-cols-3 gap-4">
          {[
            { value: '1,240', label: 'Total Slots' },
            { value: '94%', label: 'Uptime' },
            { value: '8.2k', label: 'Active Users' },
          ].map((stat) => (
            <div
              key={`stat-${stat.label}`}
              className="rounded-xl p-4"
              style={{ backgroundColor: 'rgba(255,255,255,0.1)' }}
            >
              <p className="text-white font-bold text-2xl tabular-nums">{stat.value}</p>
              <p className="text-blue-200 text-xs mt-0.5">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Lots preview */}
        <div className="relative z-10 mt-6">
          <p className="text-blue-200 text-xs mb-3 uppercase tracking-wider font-medium">Live Lot Occupancy</p>
          <div className="space-y-2">
            {[
              { name: 'Lot A — North Campus', pct: 78, color: '#F59E0B' },
              { name: 'Lot B — Engineering', pct: 42, color: '#10B981' },
              { name: 'Lot C — Library', pct: 91, color: '#EF4444' },
            ].map((lot) => (
              <div key={`lot-${lot.name}`}>
                <div className="flex justify-between text-xs text-blue-200 mb-1">
                  <span>{lot.name}</span>
                  <span className="tabular-nums">{lot.pct}%</span>
                </div>
                <div className="h-1.5 rounded-full" style={{ backgroundColor: 'rgba(255,255,255,0.15)' }}>
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${lot.pct}%`, backgroundColor: lot.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right form panel */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-10 overflow-y-auto">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="flex items-center gap-2 mb-8 lg:hidden">
            <AppLogo size={36} />
            <span className="font-semibold text-xl" style={{ color: 'var(--primary)' }}>UniPark</span>
          </div>

          {/* Tabs */}
          <div className="flex rounded-xl p-1 mb-8" style={{ backgroundColor: 'var(--muted)' }}>
            {(['login', 'register'] as const).map((tab) => (
              <button
                key={`tab-${tab}`}
                onClick={() => { setActiveTab(tab); setLoginError(''); }}
                className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 capitalize ${
                  activeTab === tab ? 'shadow-card' : ''
                }`}
                style={{
                  backgroundColor: activeTab === tab ? 'var(--card)' : 'transparent',
                  color: activeTab === tab ? 'var(--foreground)' : 'var(--muted-foreground)',
                }}
              >
                {tab === 'login' ? 'Sign In' : 'Create Account'}
              </button>
            ))}
          </div>

          {/* Login form */}
          {activeTab === 'login' && (
            <div className="animate-fade-in">
              <div className="mb-6">
                <h2 className="text-2xl font-semibold" style={{ color: 'var(--foreground)' }}>Welcome back</h2>
                <p className="text-sm mt-1" style={{ color: 'var(--muted-foreground)' }}>Sign in to access your parking account</p>
              </div>

              {loginSuccess && (
                <div className="flex items-center gap-2 p-3 rounded-lg mb-4 animate-slide-up" style={{ backgroundColor: '#ECFDF5', color: '#065F46' }}>
                  <CheckCircle2 size={16} />
                  <span className="text-sm font-medium">Signed in successfully — redirecting...</span>
                </div>
              )}

              {loginError && (
                <div className="flex items-start gap-2 p-3 rounded-lg mb-4 animate-slide-up" style={{ backgroundColor: '#FEF2F2', color: '#991B1B' }}>
                  <AlertCircle size={16} className="flex-shrink-0 mt-0.5" />
                  <span className="text-sm">{loginError}</span>
                </div>
              )}

              <form onSubmit={loginForm.handleSubmit(onLogin)} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--foreground)' }}>
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--muted-foreground)' }} />
                    <input
                      type="email"
                      placeholder="your.email@state.edu"
                      className="input-field pl-9"
                      {...loginForm.register('email', {
                        required: 'Email is required',
                        pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email' },
                      })}
                    />
                  </div>
                  {loginForm.formState.errors.email && (
                    <p className="text-xs mt-1.5" style={{ color: 'var(--danger)' }}>{loginForm.formState.errors.email.message}</p>
                  )}
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-sm font-medium" style={{ color: 'var(--foreground)' }}>Password</label>
                    <button type="button" className="text-xs font-medium hover:underline" style={{ color: 'var(--accent)' }}>
                      Forgot password?
                    </button>
                  </div>
                  <div className="relative">
                    <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--muted-foreground)' }} />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Enter your password"
                      className="input-field pl-9 pr-10"
                      {...loginForm.register('password', { required: 'Password is required', minLength: { value: 6, message: 'Minimum 6 characters' } })}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff size={16} style={{ color: 'var(--muted-foreground)' }} /> : <Eye size={16} style={{ color: 'var(--muted-foreground)' }} />}
                    </button>
                  </div>
                  {loginForm.formState.errors.password && (
                    <p className="text-xs mt-1.5" style={{ color: 'var(--danger)' }}>{loginForm.formState.errors.password.message}</p>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="rememberMe"
                    className="w-4 h-4 rounded cursor-pointer"
                    {...loginForm.register('rememberMe')}
                  />
                  <label htmlFor="rememberMe" className="text-sm cursor-pointer" style={{ color: 'var(--muted-foreground)' }}>
                    Keep me signed in for 30 days
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={loginLoading || loginSuccess}
                  className="btn-primary w-full h-11"
                  style={{ minWidth: '100%' }}
                >
                  {loginLoading ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      <span>Signing in...</span>
                    </>
                  ) : loginSuccess ? (
                    <>
                      <CheckCircle2 size={16} />
                      <span>Signed in!</span>
                    </>
                  ) : (
                    <>
                      <span>Sign In</span>
                      <ChevronRight size={16} />
                    </>
                  )}
                </button>
              </form>

              {/* Demo credentials */}
              <div className="mt-6">
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex-1 border-t" style={{ borderColor: 'var(--border)' }} />
                  <span className="text-xs font-medium px-2" style={{ color: 'var(--muted-foreground)' }}>Demo Accounts</span>
                  <div className="flex-1 border-t" style={{ borderColor: 'var(--border)' }} />
                </div>
                <div className="rounded-xl border overflow-hidden" style={{ borderColor: 'var(--border)' }}>
                  <table className="w-full">
                    <thead>
                      <tr style={{ backgroundColor: 'var(--muted)' }}>
                        <th className="text-left px-3 py-2 text-xs font-semibold" style={{ color: 'var(--muted-foreground)' }}>Role</th>
                        <th className="text-left px-3 py-2 text-xs font-semibold" style={{ color: 'var(--muted-foreground)' }}>Email</th>
                        <th className="px-3 py-2 text-xs font-semibold text-right" style={{ color: 'var(--muted-foreground)' }}>Use</th>
                      </tr>
                    </thead>
                    <tbody>
                      {demoCredentials.map((cred) => {
                        const Icon = cred.icon;
                        return (
                          <tr
                            key={`cred-${cred.role}`}
                            className="border-t hover:bg-muted/50 transition-colors cursor-pointer"
                            style={{ borderColor: 'var(--border)' }}
                            onClick={() => autofillCredential(cred)}
                          >
                            <td className="px-3 py-2.5">
                              <div className="flex items-center gap-2">
                                <div className="w-6 h-6 rounded-md flex items-center justify-center flex-shrink-0" style={{ backgroundColor: cred.bg }}>
                                  <Icon size={13} style={{ color: cred.color }} />
                                </div>
                                <span className="text-xs font-medium" style={{ color: 'var(--foreground)' }}>{cred.label}</span>
                              </div>
                            </td>
                            <td className="px-3 py-2.5">
                              <span className="text-xs font-mono" style={{ color: 'var(--muted-foreground)' }}>{cred.email}</span>
                            </td>
                            <td className="px-3 py-2.5 text-right">
                              <button
                                type="button"
                                onClick={(e) => { e.stopPropagation(); autofillCredential(cred); }}
                                className="text-xs font-medium px-2 py-1 rounded-md transition-colors hover:opacity-80"
                                style={{ backgroundColor: cred.bg, color: cred.color }}
                              >
                                Autofill
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
                <p className="text-xs mt-2 text-center" style={{ color: 'var(--muted-foreground)' }}>
                  Click any row to autofill credentials
                </p>
              </div>
            </div>
          )}

          {/* Register form */}
          {activeTab === 'register' && (
            <div className="animate-fade-in">
              <div className="mb-6">
                <h2 className="text-2xl font-semibold" style={{ color: 'var(--foreground)' }}>Create your account</h2>
                <p className="text-sm mt-1" style={{ color: 'var(--muted-foreground)' }}>Register to reserve campus parking</p>
              </div>

              {registerSuccess && (
                <div className="flex items-center gap-2 p-3 rounded-lg mb-4 animate-slide-up" style={{ backgroundColor: '#ECFDF5', color: '#065F46' }}>
                  <CheckCircle2 size={16} />
                  <span className="text-sm font-medium">Account created! Redirecting to sign in...</span>
                </div>
              )}

              {/* Role selector */}
              <div className="mb-5">
                <label className="block text-sm font-medium mb-2" style={{ color: 'var(--foreground)' }}>I am a...</label>
                <div className="grid grid-cols-4 gap-2">
                  {([
                    { value: 'student', label: 'Student', icon: GraduationCap },
                    { value: 'faculty', label: 'Faculty', icon: Users },
                    { value: 'visitor', label: 'Visitor', icon: Car },
                    { value: 'admin', label: 'Admin', icon: ShieldCheck },
                  ] as const).map((r) => {
                    const Icon = r.icon;
                    const isSelected = watchedRole === r.value;
                    return (
                      <button
                        key={`role-${r.value}`}
                        type="button"
                        onClick={() => { registerForm.setValue('role', r.value); setSelectedRole(r.value); }}
                        className="flex flex-col items-center gap-1.5 py-3 rounded-xl border-2 transition-all duration-150"
                        style={{
                          borderColor: isSelected ? 'var(--primary)' : 'var(--border)',
                          backgroundColor: isSelected ? '#E0EDF8' : 'var(--card)',
                          color: isSelected ? 'var(--primary)' : 'var(--muted-foreground)',
                        }}
                      >
                        <Icon size={18} />
                        <span className="text-xs font-medium">{r.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <form onSubmit={registerForm.handleSubmit(onRegister)} className="space-y-3.5">
                {/* Name row */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--foreground)' }}>First Name</label>
                    <div className="relative">
                      <User size={15} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--muted-foreground)' }} />
                      <input
                        type="text"
                        placeholder="Maya"
                        className="input-field pl-8"
                        {...registerForm.register('firstName', { required: 'Required' })}
                      />
                    </div>
                    {registerForm.formState.errors.firstName && (
                      <p className="text-xs mt-1" style={{ color: 'var(--danger)' }}>{registerForm.formState.errors.firstName.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--foreground)' }}>Last Name</label>
                    <input
                      type="text"
                      placeholder="Chen"
                      className="input-field"
                      {...registerForm.register('lastName', { required: 'Required' })}
                    />
                    {registerForm.formState.errors.lastName && (
                      <p className="text-xs mt-1" style={{ color: 'var(--danger)' }}>{registerForm.formState.errors.lastName.message}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--foreground)' }}>Email Address</label>
                  <div className="relative">
                    <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--muted-foreground)' }} />
                    <input
                      type="email"
                      placeholder={watchedRole === 'visitor' ? 'your@email.com' : 'yourname@state.edu'}
                      className="input-field pl-8"
                      {...registerForm.register('email', {
                        required: 'Email is required',
                        pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email' },
                      })}
                    />
                  </div>
                  {registerForm.formState.errors.email && (
                    <p className="text-xs mt-1" style={{ color: 'var(--danger)' }}>{registerForm.formState.errors.email.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--foreground)' }}>Phone Number</label>
                  <div className="relative">
                    <Phone size={15} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--muted-foreground)' }} />
                    <input
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      className="input-field pl-8"
                      {...registerForm.register('phone', { required: 'Phone is required' })}
                    />
                  </div>
                  {registerForm.formState.errors.phone && (
                    <p className="text-xs mt-1" style={{ color: 'var(--danger)' }}>{registerForm.formState.errors.phone.message}</p>
                  )}
                </div>

                {/* Role-specific fields */}
                {(watchedRole === 'student' || watchedRole === 'faculty') && (
                  <div className="animate-slide-up grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--foreground)' }}>
                        {watchedRole === 'student' ? 'Student ID' : 'Faculty ID'}
                      </label>
                      <div className="relative">
                        <Hash size={15} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--muted-foreground)' }} />
                        <input
                          type="text"
                          placeholder={watchedRole === 'student' ? 'STU-2024-XXXX' : 'FAC-XXXX'}
                          className="input-field pl-8"
                          {...registerForm.register('universityId', { required: 'ID is required' })}
                        />
                      </div>
                      {registerForm.formState.errors.universityId && (
                        <p className="text-xs mt-1" style={{ color: 'var(--danger)' }}>{registerForm.formState.errors.universityId.message}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--foreground)' }}>Department</label>
                      <input
                        type="text"
                        placeholder="e.g. Engineering"
                        className="input-field"
                        {...registerForm.register('department')}
                      />
                    </div>
                  </div>
                )}

                {/* Vehicle pre-registration */}
                {watchedRole !== 'visitor' && (
                  <div className="animate-slide-up rounded-xl border p-3.5" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--muted)' }}>
                    <div className="flex items-center gap-2 mb-3">
                      <Car size={15} style={{ color: 'var(--primary)' }} />
                      <span className="text-sm font-medium" style={{ color: 'var(--foreground)' }}>Primary Vehicle</span>
                      <span className="text-xs ml-auto" style={{ color: 'var(--muted-foreground)' }}>Optional — add later</span>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-medium mb-1" style={{ color: 'var(--muted-foreground)' }}>License Plate</label>
                        <input
                          type="text"
                          placeholder="ABC-1234"
                          className="input-field text-sm uppercase"
                          {...registerForm.register('vehiclePlate')}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium mb-1" style={{ color: 'var(--muted-foreground)' }}>Make & Model</label>
                        <input
                          type="text"
                          placeholder="Toyota Camry"
                          className="input-field text-sm"
                          {...registerForm.register('vehicleModel')}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Password */}
                <div>
                  <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--foreground)' }}>Password</label>
                  <p className="text-xs mb-1.5" style={{ color: 'var(--muted-foreground)' }}>Min. 8 characters, include a number and symbol</p>
                  <div className="relative">
                    <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--muted-foreground)' }} />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Create a strong password"
                      className="input-field pl-8 pr-10"
                      {...registerForm.register('password', {
                        required: 'Password is required',
                        minLength: { value: 8, message: 'Minimum 8 characters' },
                      })}
                    />
                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2" aria-label="Toggle password">
                      {showPassword ? <EyeOff size={15} style={{ color: 'var(--muted-foreground)' }} /> : <Eye size={15} style={{ color: 'var(--muted-foreground)' }} />}
                    </button>
                  </div>
                  {registerForm.formState.errors.password && (
                    <p className="text-xs mt-1" style={{ color: 'var(--danger)' }}>{registerForm.formState.errors.password.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--foreground)' }}>Confirm Password</label>
                  <div className="relative">
                    <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--muted-foreground)' }} />
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      placeholder="Re-enter your password"
                      className="input-field pl-8 pr-10"
                      {...registerForm.register('confirmPassword', { required: 'Please confirm your password' })}
                    />
                    <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute right-3 top-1/2 -translate-y-1/2" aria-label="Toggle confirm password">
                      {showConfirmPassword ? <EyeOff size={15} style={{ color: 'var(--muted-foreground)' }} /> : <Eye size={15} style={{ color: 'var(--muted-foreground)' }} />}
                    </button>
                  </div>
                  {registerForm.formState.errors.confirmPassword && (
                    <p className="text-xs mt-1" style={{ color: 'var(--danger)' }}>{registerForm.formState.errors.confirmPassword.message}</p>
                  )}
                </div>

                <div className="flex items-start gap-2 pt-1">
                  <input
                    type="checkbox"
                    id="agreeTerms"
                    className="w-4 h-4 mt-0.5 rounded cursor-pointer flex-shrink-0"
                    {...registerForm.register('agreeTerms')}
                  />
                  <label htmlFor="agreeTerms" className="text-xs leading-relaxed cursor-pointer" style={{ color: 'var(--muted-foreground)' }}>
                    I agree to the{' '}
                    <Link href="#" className="underline font-medium" style={{ color: 'var(--primary)' }}>Terms of Service</Link>
                    {' '}and{' '}
                    <Link href="#" className="underline font-medium" style={{ color: 'var(--primary)' }}>Privacy Policy</Link>.
                    My parking data may be used to improve campus operations.
                  </label>
                </div>
                {registerForm.formState.errors.agreeTerms && (
                  <p className="text-xs" style={{ color: 'var(--danger)' }}>{registerForm.formState.errors.agreeTerms.message}</p>
                )}

                <button
                  type="submit"
                  disabled={registerLoading || registerSuccess}
                  className="btn-primary w-full h-11 mt-2"
                >
                  {registerLoading ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      <span>Creating account...</span>
                    </>
                  ) : registerSuccess ? (
                    <>
                      <CheckCircle2 size={16} />
                      <span>Account created!</span>
                    </>
                  ) : (
                    <span>Create Account</span>
                  )}
                </button>
              </form>

              <p className="text-xs text-center mt-4" style={{ color: 'var(--muted-foreground)' }}>
                Already have an account?{' '}
                <button onClick={() => setActiveTab('login')} className="font-medium hover:underline" style={{ color: 'var(--primary)' }}>
                  Sign in
                </button>
              </p>
            </div>
          )}

          {/* Copy credentials helper */}
          {activeTab === 'login' && (
            <div className="mt-4 p-3 rounded-lg border" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--muted)' }}>
              <p className="text-xs font-medium mb-2" style={{ color: 'var(--muted-foreground)' }}>Quick copy credentials</p>
              <div className="grid grid-cols-2 gap-2">
                {demoCredentials.slice(0, 2).map((cred) => (
                  <div key={`copy-${cred.role}`} className="flex items-center justify-between gap-1 px-2 py-1.5 rounded-lg" style={{ backgroundColor: cred.bg }}>
                    <span className="text-xs font-medium truncate" style={{ color: cred.color }}>{cred.label}</span>
                    <button
                      type="button"
                      onClick={() => handleCopy(cred.password, cred.role)}
                      className="flex-shrink-0 p-1 rounded hover:opacity-70 transition-opacity"
                      title={`Copy ${cred.label} password`}
                    >
                      {copiedField === cred.role ? (
                        <Check size={12} style={{ color: cred.color }} />
                      ) : (
                        <Copy size={12} style={{ color: cred.color }} />
                      )}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}