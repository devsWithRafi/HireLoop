'use client';

import { useState } from 'react';
import { Card, Button } from '@heroui/react';
import { Eye, EyeSlash, Person, At, ShieldKeyhole } from '@gravity-ui/icons';
import { signUp } from '@/lib/auth-client';
import Link from 'next/link';

const LogoMark = () => (
  <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
    <rect width="30" height="30" rx="8" fill="#0F172A" />
    <path
      d="M9 15h12M15 9v12"
      stroke="white"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

const SignupPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isVisible, setIsVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const toggleVisibility = () => setIsVisible(!isVisible);

  const handleSignup = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setIsLoading(true);

    try {
      const { data, error: authError } = await signUp.email({
        email,
        password,
        name,
        callbackURL: '/',
      });

      if (authError) {
        setError(authError.message || 'Something went wrong during signup.');
      } else {
        setSuccess('Account created successfully! Welcome.');
        setName('');
        setEmail('');
        setPassword('');
      }
    } catch (err) {
      setError('An unexpected network error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-default-50 px-4">
      <div className="w-full max-w-sm">
        {/* Brand */}
        <div className="flex flex-col items-center gap-3 mb-8">
          <LogoMark />
          <span className="text-[14px] font-semibold tracking-tight text-foreground">
            HireLoop
          </span>
        </div>

        {/* Card */}
        <Card
          shadow="none"
          className="w-full border border-divider bg-background rounded-2xl px-6 py-6"
        >
          {/* Header */}
          <div className="mb-5">
            <h1 className="text-lg font-semibold tracking-tight text-foreground">
              Create an account
            </h1>
            <p className="text-sm text-default-400 mt-0.5">
              Fill in the fields below to get started.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSignup} className="flex flex-col gap-4">
            {/* Name Field */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-default-600">
                Full name
              </label>
              <div className="flex items-center gap-2 h-10 px-3 rounded-xl border border-default-200 bg-default-50 focus-within:border-foreground hover:border-default-400 transition-colors">
                <Person
                  className="text-default-300 pointer-events-none shrink-0"
                  size={15}
                />
                <input
                  required
                  type="text"
                  name="name"
                  placeholder="John Smith"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-transparent text-sm outline-none border-none text-foreground placeholder:text-default-300"
                />
              </div>
            </div>

            {/* Email Field */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-default-600">
                Email address
              </label>
              <div className="flex items-center gap-2 h-10 px-3 rounded-xl border border-default-200 bg-default-50 focus-within:border-foreground hover:border-default-400 transition-colors">
                <At
                  className="text-default-300 pointer-events-none shrink-0"
                  size={15}
                />
                <input
                  required
                  type="email"
                  name="email"
                  placeholder="you@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-transparent text-sm outline-none border-none text-foreground placeholder:text-default-300"
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-default-600">
                Password
              </label>
              <div className="flex items-center gap-2 h-10 px-3 rounded-xl border border-default-200 bg-default-50 focus-within:border-foreground hover:border-default-400 transition-colors">
                <ShieldKeyhole
                  className="text-default-300 pointer-events-none shrink-0"
                  size={15}
                />
                <input
                  required
                  type={isVisible ? 'text' : 'password'}
                  name="password"
                  placeholder="••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-transparent text-sm outline-none border-none text-foreground placeholder:text-default-300"
                />
                <button
                  type="button"
                  onClick={toggleVisibility}
                  aria-label="Toggle password visibility"
                  className="text-default-300 hover:text-default-500 transition-colors focus:outline-none shrink-0"
                >
                  {isVisible ? <EyeSlash size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="px-3.5 py-2.5 rounded-xl bg-danger-50 border border-danger-100 text-xs text-danger-600 font-medium">
                {error}
              </div>
            )}

            {/* Success */}
            {success && (
              <div className="px-3.5 py-2.5 rounded-xl bg-success-50 border border-success-100 text-xs text-success-700 font-medium">
                {success}
              </div>
            )}

            {/* Submit */}
            <Button
              type="submit"
              isLoading={isLoading}
              isDisabled={isLoading}
              className="w-full h-10 text-sm font-semibold rounded-xl bg-foreground text-background hover:opacity-90 transition-opacity mt-1"
            >
              {!isLoading && 'Create account'}
            </Button>
          </form>
        </Card>

        {/* Footer */}
        <p className="text-center text-xs text-default-400 mt-5">
          Already have an account?{' '}
          <Link
            href="/auth/sign-in"
            className="text-xs font-medium text-foreground"
          >
            Sign in instead
          </Link>
        </p>
      </div>
    </div>
  );
};

export default SignupPage;
