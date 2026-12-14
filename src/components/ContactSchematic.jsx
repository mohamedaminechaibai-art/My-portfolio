import React, { useState } from 'react';
import { Send } from 'lucide-react';

const field =
  'w-full border-2 border-black bg-white px-4 py-3 text-base text-black placeholder:text-black/40 focus:outline-none focus:bg-yellow-50 focus:shadow-[4px_4px_0_0_#000] transition-shadow';
const label = 'block font-mono text-[11px] uppercase tracking-[0.18em] text-black/60 mb-2';

export default function ContactSchematic() {
  const [status, setStatus] = useState('idle');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    const formData = new FormData(e.target);
    const payload = {
      access_key: '5c955f47-503b-4a00-9c5a-ac60a46ad652',
      subject: `Portfolio Contact from ${formData.get('sender_name')}`,
      from_name: formData.get('sender_name'),
      Name: formData.get('sender_name'),
      Email: formData.get('sender_email'),
      Message: formData.get('sender_message'),
    };

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });
      const data = await response.json();

      if (data.success) {
        setStatus('sent');
        e.target.reset();
        setTimeout(() => setStatus('idle'), 4000);
      } else {
        setStatus('error');
        setTimeout(() => setStatus('idle'), 4000);
      }
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24 relative px-6">
      <div className="max-w-2xl mx-auto">
        <div className="mb-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-black/60 mb-2">04 — Contact</p>
          <h2 className="font-grotesk text-4xl sm:text-5xl font-bold text-black leading-tight">Comm.link</h2>
          <div className="mt-3 h-2 w-24 bg-yellow-300 border-2 border-black" />
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-black/60 mt-4">
            Établir une connexion sécurisée
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6 border-2 border-black bg-white p-6 sm:p-8 shadow-[8px_8px_0_0_#000]">
          <div>
            <label htmlFor="sender_name" className={label}> Name</label>
            <input id="sender_name" name="sender_name" type="text" required className={field} placeholder="Enter your identifier..." />
          </div>
          <div>
            <label htmlFor="sender_email" className={label}> Email</label>
            <input id="sender_email" name="sender_email" type="email" required className={field} placeholder="example@email.com" />
          </div>
          <div>
            <label htmlFor="sender_message" className={label}>More about your project</label>
            <textarea id="sender_message" name="sender_message" rows="4" required className={`${field} resize-none`} placeholder="Example: I want a website for my business." />
          </div>

          <button
            type="submit"
            disabled={status !== 'idle'}
            className="self-end flex items-center justify-center gap-2 group w-full sm:w-auto bg-yellow-300 text-black border-2 border-black px-6 py-3 font-mono text-xs uppercase tracking-[0.2em] shadow-[4px_4px_0_0_#000] transition-all duration-150 cursor-pointer hover:bg-black hover:text-yellow-300 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_#000] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none disabled:opacity-50 disabled:pointer-events-none"
          >
            {status === 'idle' && (
              <>
                <Send size={16} className="group-hover:translate-x-1 transition-transform" />
                Transmit_payload
              </>
            )}
            {status === 'sending' && 'Transmitting...'}
            {status === 'sent' && 'Transmission_success'}
            {status === 'error' && 'Transmission_failed — Retry'}
          </button>
        </form>
      </div>
    </section>
  );
}