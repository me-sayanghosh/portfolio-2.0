'use client';

import { CONTACT_EMAIL } from '../../../lib/constants';

const FIELD = 'w-full px-3 py-2 rounded-xl border border-white/15 bg-[#181818] text-sm text-white placeholder:text-gray-500';

export default function ContactForm() {
  const send = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Message from ${data.get('name')}`);
    const body = encodeURIComponent(`${data.get('message')}\n\n${data.get('name')}\n${data.get('email')}`);
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <section className="pt-10">
      <h2 className="font-serif text-3xl text-white tracking-tight">Connect with me<span className="text-amber-500">.</span></h2>
      <p className="text-sm text-gray-400 mt-1 mb-4">Send opens your mail app with the message filled in.</p>
      <form onSubmit={send} className="space-y-3">
        <div className="grid sm:grid-cols-2 gap-3">
          <input name="name" required aria-label="Name" placeholder="Name" autoComplete="name" className={FIELD} />
          <input name="email" type="email" required aria-label="Email" placeholder="Email" autoComplete="email" className={FIELD} />
        </div>
        <textarea name="message" required rows={4} aria-label="Message" placeholder="Message" className={FIELD} />
        <button type="submit" className="px-5 py-2 rounded-full border border-white/20 bg-[#222222] text-sm font-semibold text-white cursor-pointer">Send</button>
      </form>
    </section>
  );
}
