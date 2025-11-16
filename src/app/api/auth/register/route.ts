import { NextResponse } from 'next/server';
import { createUser, findUserByEmail } from '../../../../lib/auth';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, password } = body;
    if (!email || !password) return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
    const existing = await findUserByEmail(email);
    if (existing) return NextResponse.json({ error: 'User exists' }, { status: 409 });
    const user = await createUser({ name, email, password });
    return NextResponse.json({ ok: true, user }, { status: 201 });
  } catch (e: unknown) {
    const message = e instanceof Error ? e.message : String(e);
    return NextResponse.json({ error: message || 'Server error' }, { status: 500 });
  }
}
