'use client';
import Link from 'next/link';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { Field } from '@/components/ui';
import { api } from '@/lib/api';
import { useSession } from '@/lib/auth-client';

function Form({ path, auth, done, children, button }) {
  const [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault();
    const form = e.target;
    setBusy(true);
    try {
      await api(path, { method: 'POST', auth, body: Object.fromEntries(new FormData(form)) });
      toast.success(done);
      form.reset();
    } catch (err) {
      toast.error(err.message);
    }
    setBusy(false);
  };
  return (
    <form onSubmit={submit} className="card-box space-y-4 p-6">
      {children}
      <button className="btn btn-primary w-full" disabled={busy}>{busy ? <span className="loading loading-spinner" /> : button}</button>
    </form>
  );
}

export default function Contact() {
  const { data } = useSession();
  return (
    <div className="wrap grid gap-10 py-14 lg:grid-cols-2">
      <section>
        <p className="eyebrow">Say hello</p>
        <h1 className="mb-6 mt-2 text-4xl">Contact us</h1>
        <Form path="/contact" done="Message sent" button="Send message">
          <Field title="Name"><input name="name" required minLength={2} className="input w-full" /></Field>
          <Field title="Email"><input name="email" type="email" required className="input w-full" /></Field>
          <Field title="Message"><textarea name="message" required minLength={10} maxLength={1000} rows={5} className="textarea w-full" /></Field>
        </Form>
      </section>
      <section id="partner" className="scroll-mt-20">
        <p className="eyebrow">For businesses</p>
        <h2 className="mb-6 mt-2 text-4xl">Become a partner</h2>
        {data?.user.role === 'customer' ? (
          <Form path="/account/partner-requests" auth done="Application sent for admin review" button="Apply">
            <Field title="Business name"><input name="businessName" required minLength={2} className="input w-full" /></Field>
            <Field title="Contact number"><input name="contact" required minLength={10} maxLength={20} className="input w-full" /></Field>
            <Field title="About your business"><textarea name="message" required minLength={10} maxLength={800} rows={5} className="textarea w-full" /></Field>
          </Form>
        ) : (
          <div className="card-box p-6">
            <p>{data ? 'This account already has a business or admin role.' : 'Create a customer account first, then apply here. An admin reviews every application.'}</p>
            {!data && <Link href="/register" className="btn btn-primary mt-4">Register</Link>}
          </div>
        )}
      </section>
    </div>
  );
}
