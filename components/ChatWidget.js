'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { MessageCircle, Send, X } from 'lucide-react';
import { api } from '@/lib/api';

const HELLO = { role: 'model', text: 'Hi! I am CaterPro Assistant. Tell me your event type, guest count, budget and food preferences.' };

const linkify = (text) => text.split(/(\/packages\/[a-f0-9]{24})/g).map((part, i) => (
  part.startsWith('/packages/') ? <Link key={i} href={part} className="link font-semibold">view package</Link> : part
));

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([HELLO]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const end = useRef(null);
  useEffect(() => { end.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, busy, open]);

  const send = async (e) => {
    e.preventDefault();
    const text = input.trim();
    if (!text || busy) return;
    const next = [...messages, { role: 'user', text }];
    setMessages(next);
    setInput('');
    setBusy(true);
    try {
      const res = await api('/assistant/chat', { method: 'POST', body: { messages: next.slice(1).filter((m) => !m.failed) } });
      setMessages([...next, { role: 'model', text: res.text }]);
    } catch (err) {
      setMessages([...next, { role: 'model', text: err.message, failed: true }]);
    }
    setBusy(false);
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="card-box flex h-[28rem] w-[calc(100vw-2rem)] max-w-sm flex-col shadow-2xl">
          <p className="rounded-t-box bg-primary px-4 py-3 font-semibold text-primary-content">CaterPro Assistant</p>
          <div className="flex-1 overflow-y-auto p-3">
            {messages.map((m, i) => (
              <div key={i} className={`chat ${m.role === 'user' ? 'chat-end' : 'chat-start'}`}>
                <div className={`chat-bubble whitespace-pre-wrap text-sm ${m.role === 'user' ? 'chat-bubble-primary' : ''} ${m.failed ? 'chat-bubble-error' : ''}`}>{linkify(m.text)}</div>
              </div>
            ))}
            {busy && <div className="chat chat-start"><div className="chat-bubble"><span className="loading loading-dots" /></div></div>}
            <div ref={end} />
          </div>
          <form onSubmit={send} className="flex gap-2 border-t border-base-300 p-3">
            <input className="input flex-1" value={input} maxLength={1000} onChange={(e) => setInput(e.target.value)} placeholder="80 guests, 40,000 BDT..." />
            <button className="btn btn-primary" disabled={busy} aria-label="Send"><Send size={16} /></button>
          </form>
        </div>
      )}
      <button onClick={() => setOpen(!open)} className="btn btn-circle btn-secondary btn-lg shadow-lg" aria-label="Open assistant">
        {open ? <X /> : <MessageCircle />}
      </button>
    </div>
  );
}
