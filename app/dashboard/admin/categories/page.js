'use client';
import { useState } from 'react';
import { ConfirmButton, DataTable, Field } from '@/components/ui';
import Load from '@/components/Load';
import { act } from '@/lib/act';

export default function Page() {
  const [editing, setEditing] = useState(null);
  return (
    <Load path="/categories" title="Catering categories">
      {(rows, reload) => {
        const submit = async (e) => {
          e.preventDefault();
          const form = e.target;
          const ok = await act(`/admin/categories${editing ? `/${editing._id}` : ''}`,
            { method: editing ? 'PUT' : 'POST', body: Object.fromEntries(new FormData(form)) }, 'Category saved', reload);
          if (ok) { form.reset(); setEditing(null); }
        };
        return (
          <>
            <form key={editing?._id || 'new'} onSubmit={submit} className="card-box grid gap-3 p-4 md:grid-cols-3">
              <Field title="Name"><input name="name" required minLength={3} defaultValue={editing?.name} className="input w-full" /></Field>
              <Field title="Description"><input name="description" required minLength={10} defaultValue={editing?.description} className="input w-full" /></Field>
              <Field title="Image URL"><input name="image" type="url" required defaultValue={editing?.image} className="input w-full" /></Field>
              <button className="btn btn-primary">{editing ? 'Update' : 'Add'} category</button>
              {editing && <button type="button" className="btn btn-ghost" onClick={() => setEditing(null)}>Cancel</button>}
            </form>
            <DataTable rows={rows} search={['name']} columns={[
              ['Image', (c) => <img src={c.image} alt="" className="size-12 rounded-lg object-cover" />],
              ['Name', (c) => c.name],
              ['Description', (c) => c.description],
              ['', (c) => (
                <div className="flex gap-1">
                  <button className="btn btn-xs" onClick={() => setEditing(c)}>Edit</button>
                  <ConfirmButton className="btn btn-xs btn-accent" message={`Delete ${c.name}?`}
                    onConfirm={() => act(`/admin/categories/${c._id}`, { method: 'DELETE' }, 'Category deleted', reload)}>Delete</ConfirmButton>
                </div>
              )],
            ]} />
          </>
        );
      }}
    </Load>
  );
}
