import React, { useState } from 'react';
import { Send, CheckCircle2, MessageSquare, AlertCircle } from 'lucide-react';
import { soundFX } from '../../utils/soundFX';
import { usePortfolioStore } from '../../store/portfolioStore';
import { submitInquiry } from '../../services/inquiryService';

export function ContactFormOverlay() {
  const [form, setForm] = useState({ name: '', email: '', message: '', company: '', honeypot: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [errorMessage, setErrorMessage] = useState('');
  const soundEnabled = usePortfolioStore((state) => state.soundEnabled);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setStatus('sending');
    if (soundEnabled) soundFX.playTransmission();

    const res = await submitInquiry(form);

    if (res.success) {
      setStatus('sent');
      setForm({ name: '', email: '', message: '', company: '', honeypot: '' });
    } else {
      setStatus('error');
      setErrorMessage(res.error || 'Something went wrong while sending your inquiry. Please try again or contact me directly.');
    }
  };

  return (
    <div className="w-full h-full glass-panel-dark bg-[#071018]/95 rounded-2xl p-5 flex flex-col justify-between text-dev-textPrimary font-mono border border-dev-cyan/30 shadow-dev-glow">
      <div className="flex items-center justify-between border-b border-dev-border pb-3">
        <div className="flex items-center space-x-2">
          <MessageSquare size={16} className="text-dev-cyan" />
          <span className="text-xs font-mono font-bold text-dev-cyan tracking-wider uppercase">
            START A CONVERSATION
          </span>
        </div>
        <span className="text-[10px] font-mono text-dev-green font-bold flex items-center space-x-1">
          <span className="w-1.5 h-1.5 rounded-full bg-dev-green animate-pulse"></span>
          <span>ONLINE</span>
        </span>
      </div>

      {status === 'sent' ? (
        <div className="my-auto text-center space-y-3 py-6 font-mono">
          <CheckCircle2 size={40} className="mx-auto text-dev-green animate-bounce" />
          <h4 className="font-bold text-base text-dev-textPrimary font-mono">TRANSMISSION RECEIVED</h4>
          <p className="text-xs text-dev-textSecondary font-sans">
            Thanks! Your inquiry has been received. I'll get back to you soon.
          </p>
          <button
            onClick={() => setStatus('idle')}
            className="px-4 py-2 rounded-xl text-xs font-mono bg-dev-cyan text-black font-bold shadow-dev-glow hover:bg-cyan-300 transition-all cursor-pointer"
          >
            SEND ANOTHER MESSAGE
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="my-2 space-y-3 font-mono">
          {/* Honeypot field for anti-spam (hidden from real users) */}
          <input
            type="text"
            name="b_hp_field"
            value={form.honeypot}
            onChange={(e) => setForm({ ...form, honeypot: e.target.value })}
            style={{ display: 'none' }}
            tabIndex={-1}
            autoComplete="off"
          />

          {status === 'error' && (
            <div className="p-2.5 rounded-xl bg-red-950/80 border border-red-500/40 text-red-300 text-xs font-sans flex items-start space-x-2">
              <AlertCircle size={16} className="text-red-400 flex-shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[10px] font-mono text-dev-textMuted uppercase block mb-1 font-bold">
                YOUR NAME *
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Alex Mercer"
                className="w-full bg-[#03070B] rounded-xl px-3 py-2 text-xs text-dev-textPrimary border border-dev-border focus:border-dev-cyan outline-none font-mono"
              />
            </div>
            <div>
              <label className="text-[10px] font-mono text-dev-textMuted uppercase block mb-1 font-bold">
                YOUR EMAIL *
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="alex@company.com"
                className="w-full bg-[#03070B] rounded-xl px-3 py-2 text-xs text-dev-textPrimary border border-dev-border focus:border-dev-cyan outline-none font-mono"
              />
            </div>
          </div>

          <div>
            <label className="text-[10px] font-mono text-dev-textMuted uppercase block mb-1 font-bold">
              MESSAGE / INQUIRY *
            </label>
            <textarea
              required
              rows={3}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Hi Chetanya, let's connect regarding software development..."
              className="w-full bg-[#03070B] rounded-xl px-3 py-2 text-xs text-dev-textPrimary border border-dev-border focus:border-dev-cyan outline-none font-mono resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={status === 'sending'}
            className="w-full py-2.5 rounded-xl bg-dev-cyan text-black font-bold text-xs font-mono uppercase tracking-wider shadow-dev-glow flex items-center justify-center space-x-2 hover:bg-cyan-300 transition-all cursor-pointer disabled:opacity-50"
          >
            <Send size={14} />
            <span>{status === 'sending' ? 'SENDING TRANSMISSION...' : 'SEND MESSAGE'}</span>
          </button>
        </form>
      )}

      <div className="pt-2 border-t border-dev-border flex justify-between text-[9px] font-mono text-dev-textMuted">
        <span>chetanykashyap@gmail.com</span>
        <span>LOCATION: NOIDA / DELHI NCR</span>
      </div>
    </div>
  );
}
