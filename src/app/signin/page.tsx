// src/app/signin/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { signIn, useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { FaGoogle, FaGithub } from 'react-icons/fa';

export default function LoginPage() {
  const router = useRouter();
  const { data: session } = useSession();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [providers, setProviders] = useState<Record<string, unknown>>({});

  // Fetch available providers
  useEffect(() => {
    fetch('/api/auth/providers')
      .then(res => res.json())
      .then(data => setProviders(data || {}))
      .catch(() => setProviders({}));
  }, []);

  // Redirect if already authenticated
  useEffect(() => {
    if (session) router.push('/dashboard');
  }, [session, router]);

  const handleOAuth = async (provider: string) => {
    const result = await signIn(provider, { callbackUrl: '/dashboard', redirect: false });
    if (result?.ok) router.push('/dashboard');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const result = await signIn('credentials', { redirect: false, email, password });
    if (result?.ok) router.push('/dashboard');
    else setError(result?.error || 'Invalid credentials');
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-md w-96">
        <h1 className="text-2xl text-gray-800 font-bold mb-6 text-center">Sign In</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-semibold text-gray-700">Email</label>
            <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="correo@ejemplo.com" className="w-full border p-2 rounded mt-1 placeholder-gray-500" />
          </div>
          <div>
            <label className="text-sm font-semibold text-gray-700">Password</label>
            <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Tu contraseña" className="w-full border p-2 rounded mt-1 placeholder-gray-500" />
          </div>
          {error && <div className="text-sm text-red-600">{error}</div>}
          <button type="submit" className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700">Sign In</button>
        </form>

        {Object.keys(providers).length > 0 && (providers.google as unknown as boolean || providers.github as unknown as boolean) && (
          <>
            <div className="my-4 flex items-center gap-2">
              <hr className="flex-1" />
              <span className="text-sm text-gray-500">or</span>
              <hr className="flex-1" />
            </div>

            <div className="flex flex-col gap-2">
              {providers.google as unknown as boolean && (
                <button onClick={() => handleOAuth('google')} className="w-full bg-gray-500 text-white py-2 px-4 rounded hover:bg-black transition flex items-center justify-center gap-2">
                  <FaGoogle /> Continue with Google
                </button>
              )}
              {providers.github as unknown as boolean && (
                <button onClick={() => handleOAuth('github')} className="w-full bg-gray-800 text-white py-2 px-4 rounded hover:bg-black transition flex items-center justify-center gap-2">
                  <FaGithub /> Continue with GitHub
                </button>
              )}
            </div>
          </>
        )}

        <p className="text-sm text-center mt-4">
          ¿No tienes cuenta? <a href="/register" className="text-blue-600">Regístrate</a>
        </p>
      </div>
    </div>
  );
}