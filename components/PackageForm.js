'use client';
import { useState } from 'react';
import { useApi } from '@/lib/api';
import { Field } from './ui';

const ITEM = { name: '', image: '', description: '', category: 'Main Course' };
const BLANK = { name: '', description: '', categoryId: '', images: '', pricePerPerson: '', minGuests: '', info: '', isAvailable: true, menu: [ITEM] };

export default function PackageForm({ initial, onSave, onCancel }) {
  const categories = useApi('/categories');
  const [f, setF] = useState(() => (initial ? { ...BLANK, ...initial, images: initial.images.join('\n') } : BLANK));
  const [busy, setBusy] = useState(false);
  const set = (key) => (e) => setF({ ...f, [key]: e.target.value });
  const setItem = (i, key) => (e) => setF({ ...f, menu: f.menu.map((m, x) => (x === i ? { ...m, [key]: e.target.value } : m)) });

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    const { name, description, categoryId, pricePerPerson, minGuests, info, isAvailable, menu } = f;
    const images = f.images.split('\n').map((s) => s.trim()).filter(Boolean);
    await onSave({ name, description, categoryId, images, pricePerPerson, minGuests, info, isAvailable, menu });
    setBusy(false);
  };
  const input = (key, extra) => <input className="input w-full" value={f[key]} onChange={set(key)} required {...extra} />;

  return (
    <form onSubmit={submit} className="card-box grid gap-4 p-5 sm:grid-cols-2">
      <h2 className="text-xl sm:col-span-2">{initial ? 'Edit package' : 'New package'}</h2>
      <Field title="Package name">{input('name', { minLength: 3 })}</Field>
      <Field title="Category">
        <select className="select w-full" required value={f.categoryId} onChange={set('categoryId')}>
          <option value="">Choose</option>
          {categories.data?.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
        </select>
      </Field>
      <Field title="Price per person (৳)">{input('pricePerPerson', { type: 'number', min: 50 })}</Field>
      <Field title="Minimum guests">{input('minGuests', { type: 'number', min: 1 })}</Field>
      <div className="sm:col-span-2"><Field title="Description"><textarea className="textarea w-full" required minLength={20} value={f.description} onChange={set('description')} /></Field></div>
      <div className="sm:col-span-2"><Field title="Image URLs (one per line, up to 5)"><textarea className="textarea w-full" required value={f.images} onChange={set('images')} /></Field></div>
      <div className="sm:col-span-2"><Field title="Additional information"><textarea className="textarea w-full" value={f.info} onChange={set('info')} /></Field></div>
      <label className="flex items-center gap-2 text-sm sm:col-span-2">
        <input type="checkbox" className="toggle toggle-primary" checked={f.isAvailable} onChange={(e) => setF({ ...f, isAvailable: e.target.checked })} /> Available for booking
      </label>

      <div className="space-y-3 sm:col-span-2">
        <h3 className="text-lg">Menu items</h3>
        {f.menu.map((m, i) => (
          <fieldset key={i} className="grid gap-2 rounded-box bg-base-200 p-3 sm:grid-cols-2">
            <input className="input w-full" placeholder="Item name" aria-label="Item name" required minLength={2} value={m.name} onChange={setItem(i, 'name')} />
            <select className="select w-full" aria-label="Food category" value={m.category} onChange={setItem(i, 'category')}>
              {['Appetizer', 'Main Course', 'Side', 'Dessert', 'Beverage'].map((c) => <option key={c}>{c}</option>)}
            </select>
            <input className="input w-full" placeholder="Short description" aria-label="Description" required minLength={3} value={m.description} onChange={setItem(i, 'description')} />
            <input className="input w-full" type="url" placeholder="Image URL (optional)" aria-label="Item image" value={m.image} onChange={setItem(i, 'image')} />
            {f.menu.length > 1 && <button type="button" className="btn btn-ghost btn-xs justify-self-start text-error" onClick={() => setF({ ...f, menu: f.menu.filter((_, x) => x !== i) })}>Remove item</button>}
          </fieldset>
        ))}
        <button type="button" className="btn btn-sm" onClick={() => setF({ ...f, menu: [...f.menu, ITEM] })}>+ Add menu item</button>
      </div>
      <div className="flex gap-2 sm:col-span-2">
        <button className="btn btn-primary" disabled={busy}>{busy ? <span className="loading loading-spinner" /> : 'Save package'}</button>
        <button type="button" className="btn btn-ghost" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
}
