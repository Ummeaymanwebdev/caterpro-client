'use client';
import Load from '@/components/Load';
import Profile from '@/components/Profile';
import { Field } from '@/components/ui';
import { act } from '@/lib/act';

const FIELDS = [['businessName', 'Business name'], ['contact', 'Contact number'], ['address', 'Address'], ['image', 'Business image URL'], ['description', 'Description']];

export default function Page() {
  return (
    <>
      <Load path="/manager/business" title="Business profile">
        {(b, reload) => (
          <form className="card-box grid gap-3 p-5 sm:grid-cols-2" onSubmit={(e) => {
            e.preventDefault();
            act('/manager/business', { method: 'PUT', body: Object.fromEntries(new FormData(e.target)) }, 'Business updated', reload);
          }}>
            {b.image && <img src={b.image} alt="" className="h-40 w-full rounded-box object-cover sm:col-span-2" />}
            {FIELDS.map(([name, title]) => (
              <Field key={name} title={title}><input name={name} type={name === 'image' ? 'url' : 'text'} required={name !== 'image'} defaultValue={b[name] || ''} className="input w-full" /></Field>
            ))}
            <button className="btn btn-primary sm:col-span-2">Save business</button>
          </form>
        )}
      </Load>
      <Profile />
    </>
  );
}
