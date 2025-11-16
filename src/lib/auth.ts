import fs from 'fs';
import path from 'path';
import bcrypt from 'bcryptjs';

const DATA_PATH = path.join(process.cwd(), 'data', 'users.json');
const MAX_FAILED = 5; // lock after 5 failed attempts
const LOCK_TIME = 15 * 60 * 1000; // 15 minutes

export type User = {
  id: string;
  name?: string;
  email: string;
  passwordHash: string;
  failedAttempts?: number;
  lockUntil?: number | null;
};

function loadUsers(): User[] {
  try {
    if (!fs.existsSync(DATA_PATH)) {
      fs.mkdirSync(path.dirname(DATA_PATH), { recursive: true });
      fs.writeFileSync(DATA_PATH, '[]', 'utf-8');
    }
    const raw = fs.readFileSync(DATA_PATH, 'utf-8');
    return JSON.parse(raw || '[]');
  } catch (e) {
    console.error('Failed to load users', e);
    return [];
  }
}

function saveUsers(users: User[]) {
  fs.writeFileSync(DATA_PATH, JSON.stringify(users, null, 2), 'utf-8');
}

export async function findUserByEmail(email: string): Promise<User | undefined> {
  const users = loadUsers();
  return users.find(u => u.email.toLowerCase() === email.toLowerCase());
}

export async function createUser({ name, email, password }: { name?: string; email: string; password: string; }) {
  const users = loadUsers();
  const exists = users.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (exists) throw new Error('User already exists');
  const hash = await bcrypt.hash(password, 10);
  const user: User = {
    id: String(Date.now()),
    name,
    email,
    passwordHash: hash,
    failedAttempts: 0,
    lockUntil: null
  };
  users.push(user);
  saveUsers(users);
  return { id: user.id, name: user.name, email: user.email };
}

export async function verifyPassword(user: User, password: string) {
  return bcrypt.compare(password, user.passwordHash);
}

export async function incrementFailedAttempt(user: User) {
  const users = loadUsers();
  const idx = users.findIndex(u => u.email.toLowerCase() === user.email.toLowerCase());
  if (idx === -1) return;
  users[idx].failedAttempts = (users[idx].failedAttempts || 0) + 1;
  if ((users[idx].failedAttempts || 0) >= MAX_FAILED) {
    users[idx].lockUntil = Date.now() + LOCK_TIME;
  }
  saveUsers(users);
}

export async function resetFailedAttempts(user: User) {
  const users = loadUsers();
  const idx = users.findIndex(u => u.email.toLowerCase() === user.email.toLowerCase());
  if (idx === -1) return;
  users[idx].failedAttempts = 0;
  users[idx].lockUntil = null;
  saveUsers(users);
}

export function isLocked(user: User) {
  if (!user.lockUntil) return false;
  if (Date.now() > user.lockUntil) return false;
  return true;
}
