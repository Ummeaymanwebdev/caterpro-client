'use client';
import toast from 'react-hot-toast';
import { authClient, useSession } from '@/lib/auth-client';
import { Field } from './ui';

export default function Profile() {
  const { data } = useSession();
  const user = data.user;

  const save = async (e) => {
    e.preventDefault();
    const { name, phone, image } = Object.fromEntries(new FormData(e.target));
    const { error } = await authClient.updateUser({ name, phone, image: image || null });
    error ? toast.error(error.message) : toast.success('Profile updated');
  };
  const password = async (e) => {
    e.preventDefault();
    const form = e.target;
    const values = Object.fromEntries(new FormData(form));
    const { error } = await authClient.changePassword({ ...values, revokeOtherSessions: true });
    if (error) return toast.error(error.message);
    form.reset();
    toast.success('Password changed');
  };

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <form onSubmit={save} className="card-box space-y-3 p-5">
        <h2 className="text-lg">Personal information</h2>
        <p className="text-sm opacity-70">{user.email}</p>
        <Field title="Name"><input name="name" required minLength={2} defaultValue={user.name} className="input w-full" /></Field>
        <Field title="Phone"><input name="phone" pattern="\+?[0-9 \-]{10,17}" defaultValue={user.phone || ''} className="input w-full" /></Field>
        <Field title="Profile image URL"><input name="image" type="url" defaultValue={user.image || ''} className="input w-full" /></Field>
        <button className="btn btn-primary">Save</button>
      </form>
      <form onSubmit={password} className="card-box h-fit space-y-3 p-5">
        <h2 className="text-lg">Change password</h2>
        <Field title="Current password"><input name="currentPassword" type="password" required className="input w-full" /></Field>
        <Field title="New password"><input name="newPassword" type="password" required minLength={8} className="input w-full" /></Field>
        <button className="btn">Update password</button>
      </form>
    </div>
  );
}
