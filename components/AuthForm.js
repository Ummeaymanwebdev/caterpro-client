'use client';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { authClient } from '@/lib/auth-client';
import { img } from '@/lib/images';
import { Field } from './ui';

export default function AuthForm({ mode }) {
  const register = mode === 'register';
  const next = useSearchParams().get('next');
  // only same-site paths are allowed as redirect targets
  const target = next?.startsWith('/') && !next.startsWith('//') && !next.includes('\\') ? next : '/';
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    const { name, email, password, image, phone } = Object.fromEntries(new FormData(e.target));
    if (register && !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(password)) {
      return setError('Password needs 8+ characters with uppercase, lowercase and a number.');
    }
    setBusy(true);
    setError('');
    const res = register
      ? await authClient.signUp.email({ name, email, password, image: image || undefined, phone: phone || undefined })
      : await authClient.signIn.email({ email, password });
    if (res.error) {
      setBusy(false);
      setError(res.error.message || 'Something went wrong');
      return toast.error(res.error.message || 'Something went wrong');
    }
    toast.success(register ? 'Account created' : 'Welcome back');
    window.location.href = target;
  };

  const google = async () => {
    const { error: err } = await authClient.signIn.social({ provider: 'google', callbackURL: target });
    if (err) toast.error(err.message || 'Google sign-in is unavailable');
  };

  return (
    <div className="wrap grid gap-10 py-12 lg:grid-cols-2">
      <img src={img.table} alt="" className="hidden h-full max-h-[40rem] rounded-box object-cover lg:block" />
      <div className="card-box mx-auto h-fit w-full max-w-md p-7">
        <h1 className="text-3xl">{register ? 'Create your account' : 'Welcome back'}</h1>
        <form onSubmit={submit} className="mt-5 space-y-4">
          {register && <Field title="Full name"><input name="name" required minLength={2} className="input w-full" /></Field>}
          <Field title="Email"><input name="email" type="email" required className="input w-full" /></Field>
          <Field title="Password"><input name="password" type="password" required minLength={8} className="input w-full" /></Field>
          {register && <>
            <Field title="Phone (optional)"><input name="phone" pattern="\+?[0-9 \-]{10,17}" className="input w-full" /></Field>
            <Field title="Profile image URL (optional)"><input name="image" type="url" className="input w-full" /></Field>
          </>}
          {error && <p role="alert" className="text-sm text-error">{error}</p>}
          <button className="btn btn-primary w-full" disabled={busy}>{busy ? <span className="loading loading-spinner" /> : register ? 'Register' : 'Login'}</button>
        </form>
        <div className="divider text-xs">OR</div>
        <button onClick={google} className="btn w-full">Continue with Google</button>
        <p className="mt-4 text-center text-sm">
          {register ? 'Already registered? ' : 'New here? '}
          <Link className="link font-semibold" href={register ? '/login' : '/register'}>{register ? 'Login' : 'Register'}</Link>
        </p>
      </div>
    </div>
  );
}
