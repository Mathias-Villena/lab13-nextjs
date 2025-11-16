'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || 'Registration failed');
      // Redirect to sign in
      router.push('/signin');
    } catch (e: unknown) {
      const message = e instanceof Error ? e.message : String(e);
      setError(message || 'Server error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-md w-96">
        <h1 className="text-2xl text-gray-800 font-bold mb-6 text-center">Register</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-semibold text-gray-700">Name</label>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Tu nombre completo" className="w-full border p-2 rounded mt-1 placeholder-gray-500" />
          </div>
          <div>
            <label className="text-sm font-semibold text-gray-700">Email</label>
            <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="correo@ejemplo.com" className="w-full border p-2 rounded mt-1 placeholder-gray-500" />
          </div>
          <div>
            <label className="text-sm font-semibold text-gray-700">Password</label>
            <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Mínimo 8 caracteres" className="w-full border p-2 rounded mt-1 placeholder-gray-500" />
          </div>
          {error && <div className="text-sm text-red-600">{error}</div>}
          <button disabled={loading} type="submit" className="w-full bg-green-600 text-white py-2 px-4 rounded hover:bg-green-700">{loading ? 'Creando...' : 'Crear cuenta'}</button>
        </form>
        <p className="text-sm text-center mt-4">¿Ya tienes cuenta? <a href="/signin" className="text-blue-600">Inicia sesión</a></p>
      </div>
    </div>
  );
}
