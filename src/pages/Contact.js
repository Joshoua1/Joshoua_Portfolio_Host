import { useState } from 'react';
import { Send, Mail, Phone, FileText } from 'lucide-react';
import { email, Profiles } from '../components/Footer';
import resume from '../Assets/pdf/Joshoua_Simon_Resume.pdf';

export default function Contact() {
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState('');
  const [writing, setWriting] = useState(false);
  const [draft, setDraft] = useState('');
  const [sent, setSent] = useState(false);
  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    if (!data.name.trim() || !data.message.trim()) {
      setStatus('Please enter your name and message.');
      return;
    }
    const body = data.message + '\n\n' + data.name + ' <' + data.email + '>';
    const fallback = 'mailto:' + email + '?subject=Portfolio%20enquiry&body=' + encodeURIComponent(body);
    setDraft('');
    setBusy(true);
    setStatus('');
    try {
      const response = await fetch('/api/send-email', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (response.status === 429) {
        setStatus('Please wait 30 seconds before sending another message.');
      } else if (response.ok && (await response.json()).success === true) {
        form.reset();
        setWriting(false);
        setSent(true);
        setStatus('Message sent. Thank you for getting in touch!');
      } else {
        setDraft(fallback);
        setStatus(response.status === 503
          ? 'Direct sending is unavailable. Open your draft below and press Send in your email app.'
          : 'Message not sent. Try again or send the draft from your email app.');
      }
    } catch {
      setDraft(fallback);
      setStatus('I couldn’t confirm delivery. Your message is still here.');
    } finally {
      setBusy(false);
    }
  }

  return <section className="contact">
    <div>
      <small>Contact</small>
      <h1>Get in touch<span>.</span></h1>
      <p>Have a role in mind or a question about my work? Send me a message here.</p>
      <div aria-hidden="true" className={'mail-scene' + (writing ? ' writing' : '') + (busy ? ' mailing' : '') + (sent ? ' delivered' : '')}>
        <div className="mail-object">
          <div className="mail-flap"/>
          <div className="letter"><Mail size={24}/><i/><i/></div>
          <div className="pocket"/>
          <div className="seal"><Send size={21}/></div>
        </div>
      </div>
      <div className="contact-info">
        <a href={'mailto:' + email}><Mail size={18}/>{email}</a>
        <a href="tel:+917389597240"><Phone size={18}/>+91 73895 97240</a>
        <a href={resume}><FileText size={18}/>View résumé</a>
        <Profiles/>
      </div>
    </div>
    <form onSubmit={submit} onChange={event => {
      setStatus('');
      setDraft('');
      setSent(false);
      setWriting(Boolean(event.currentTarget.elements.namedItem('message').value.trim()));
    }}>
      <h2>Send a message</h2>
      <label>Your name<input name="name" autoComplete="name" required maxLength={80} readOnly={busy}/></label>
      <label>Email address<input name="email" type="email" autoComplete="email" required maxLength={254} readOnly={busy}/></label>
      <input hidden name="website" autoComplete="off" tabIndex={-1}/>
      <label>Message<textarea name="message" placeholder="Tell me about the role or project…" rows={6} required maxLength={3000} readOnly={busy}/></label>
      <button disabled={busy} className="btn" type="submit">{busy ? 'Sending…' : 'Send message'} <Send size={17}/></button>
      <div role="status">{status}</div>
      {draft && <a className="draft-link" href={draft}>Open email draft ↗</a>}
    </form>
  </section>;
}
