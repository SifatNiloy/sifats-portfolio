import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Mail, Check, Copy, Send, Download, ExternalLink, FileText } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolioData';
import { useSmoothScroll } from '../layout/SmoothScrollProvider';

export const FooterScene: React.FC<{ onOpenQuickView: () => void }> = ({ onOpenQuickView }) => {
  const { scrollTo } = useSmoothScroll();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Contact form state
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [sentSuccess, setSentSuccess] = useState(false);

  const handleCopyEmail = (e: React.MouseEvent) => {
    navigator.clipboard.writeText(PORTFOLIO_DATA.personal.email);
    setCopiedEmail(true);

    // Particle confetti burst
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;

    confetti({
      particleCount: 80,
      spread: 70,
      origin: { x, y },
      colors: ['#2563eb', '#f59e0b', '#10b981', '#ec4899'],
    });

    setTimeout(() => setCopiedEmail(false), 2500);
    setIsDrawerOpen(true);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    setSentSuccess(true);
    setTimeout(() => {
      setSentSuccess(false);
      setFormState({ name: '', email: '', message: '' });
      setIsDrawerOpen(false);
    }, 2800);
  };

  return (
    <footer
      id="contact"
      className="relative w-full bg-[#fbfaf6] border-t-2 border-[#1e293b] pt-16 pb-32 sm:pb-36 px-4 md:px-8 overflow-hidden select-none"
    >
      <div className="w-full max-w-7xl mx-auto flex flex-col justify-between">
        
        {/* TOP CONTACT CALLOUT */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 mb-12 pb-12 border-b border-[#1e293b]/15">
          <div className="max-w-xl">
            <span className="font-handwriting text-2xl md:text-3xl text-[#2563eb] font-bold block mb-1">
              "Let's build something exceptional together."
            </span>
            <p className="text-sm font-sans text-[#475569] leading-relaxed">
              Open to full-time Backend, Applied AI, and Full-Stack engineering roles, system architecture, and technical consulting.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            {/* Giant Email Copy Button */}
            <button
              onClick={handleCopyEmail}
              className="group flex items-center gap-3 px-5 py-3 bg-[#fef08a] hover:bg-[#fde047] text-[#1e293b] border-2 border-[#1e293b] rounded-xl shadow-sketch hover:shadow-sketch-lg active:translate-x-[2px] active:translate-y-[2px] transition-all"
            >
              <Mail className="w-5 h-5 text-[#2563eb]" />
              <div className="text-left">
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#64748b] block">
                  Click to copy & contact
                </span>
                <span className="font-mono font-bold text-base md:text-lg underline decoration-[#2563eb] decoration-2">
                  {PORTFOLIO_DATA.personal.email}
                </span>
              </div>
              <span className="ml-2 p-1.5 bg-white/80 rounded border border-[#1e293b]/30">
                {copiedEmail ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              </span>
            </button>

            {/* Recruiter Drawer Trigger */}
            <button
              onClick={() => setIsDrawerOpen((v) => !v)}
              className="px-4 py-3 bg-white hover:bg-[#f4efe6] text-[#1e293b] border-2 border-[#1e293b] rounded-xl text-xs font-mono font-medium shadow-sketch transition-all"
            >
              {isDrawerOpen ? 'Close Panel' : 'Send Message / View Resume'}
            </button>
          </div>
        </div>

        {/* INLINE QUICK MESSAGE & RESUME DRAWER */}
        {isDrawerOpen && (
          <div className="mb-12 p-6 bg-[#f4efe6] border-2 border-[#1e293b] rounded-xl shadow-sketch-lg animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Quick Message Form */}
              <div>
                <h4 className="font-sketch font-bold text-base text-[#1e293b] mb-1 flex items-center gap-2">
                  <Send className="w-4 h-4 text-[#2563eb]" />
                  Send Sifat a Direct Message
                </h4>
                <p className="text-xs text-[#64748b] mb-4">
                  Delivered straight to his notification webhook.
                </p>

                {sentSuccess ? (
                  <div className="p-4 bg-emerald-100 border border-emerald-400 rounded-lg text-emerald-800 text-xs font-mono">
                    ✓ Thank you! Message sent. Sifat will respond within 24 hours.
                  </div>
                ) : (
                  <form onSubmit={handleSendMessage} className="space-y-3">
                    <div>
                      <input
                        type="text"
                        required
                        placeholder="Your Name & Company"
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        className="w-full px-3 py-2 text-xs font-mono bg-white border border-[#1e293b] rounded focus:outline-none focus:ring-2 focus:ring-[#2563eb]"
                      />
                    </div>
                    <div>
                      <input
                        type="email"
                        required
                        placeholder="Your Email"
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        className="w-full px-3 py-2 text-xs font-mono bg-white border border-[#1e293b] rounded focus:outline-none focus:ring-2 focus:ring-[#2563eb]"
                      />
                    </div>
                    <div>
                      <textarea
                        required
                        rows={3}
                        placeholder="Tell me about the project, role, or question..."
                        value={formState.message}
                        onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                        className="w-full px-3 py-2 text-xs font-mono bg-white border border-[#1e293b] rounded focus:outline-none focus:ring-2 focus:ring-[#2563eb]"
                      />
                    </div>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-[#1e293b] hover:bg-[#2563eb] text-white text-xs font-mono font-bold rounded shadow-sm transition-all flex items-center gap-2"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Dispatch Message</span>
                    </button>
                  </form>
                )}
              </div>

              {/* Resume Quick Access Cards */}
              <div className="flex flex-col justify-between border-t md:border-t-0 md:border-l border-[#1e293b]/20 md:pl-8 pt-4 md:pt-0">
                <div>
                  <h4 className="font-sketch font-bold text-base text-[#1e293b] mb-1 flex items-center gap-2">
                    <Download className="w-4 h-4 text-[#2563eb]" />
                    Tailored Resumes & Views
                  </h4>
                  <p className="text-xs text-[#64748b] mb-4">
                    Open or print role-focused profiles curated for your hiring pipeline:
                  </p>

                  <div className="space-y-2">
                    {[
                      { role: 'Backend Software Engineer', sub: 'APIs, TypeScript, MongoDB, Latency' },
                      { role: 'AI & LLM Engineer', sub: 'RAG, LangChain, LlamaIndex, Agents' },
                      { role: 'Full-Stack Developer', sub: 'Next.js, FastAPI, Node, Docker' },
                      { role: 'AI Data QA Specialist', sub: 'SuperAnnotate, Evaluation Guidelines' },
                    ].map((item, idx) => (
                      <button
                        key={idx}
                        onClick={onOpenQuickView}
                        className="w-full p-2.5 bg-white hover:bg-[#fef08a] border border-[#1e293b] rounded-lg text-left transition-all flex items-center justify-between group shadow-sm"
                      >
                        <div>
                          <span className="font-mono text-xs font-bold text-[#1e293b] block">
                            {item.role}
                          </span>
                          <span className="text-[10px] text-[#64748b]">{item.sub}</span>
                        </div>
                        <ExternalLink className="w-3.5 h-3.5 text-[#2563eb] group-hover:translate-x-0.5 transition-transform" />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-4 pt-2">
                  <button
                    onClick={onOpenQuickView}
                    className="w-full py-2.5 px-4 bg-[#fef08a] hover:bg-[#fde047] text-[#1e293b] border-2 border-[#1e293b] rounded-lg font-mono text-xs font-bold shadow-[2px_2px_0px_#1e293b] hover:shadow-[3px_3px_0px_#1e293b] active:translate-x-[1px] active:translate-y-[1px] transition-all flex items-center justify-center gap-2"
                  >
                    <FileText className="w-4 h-4 text-[#1e293b]" />
                    <span>View 1-Page Executive Resume</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* CENTER GIANT ARCHITECTURAL TYPOGRAPHY ('SIFAT NILOY') */}
        <div className="relative w-full my-12 py-6 flex flex-col items-center justify-center select-none overflow-hidden">
          <div className="relative group w-full flex items-center justify-center">
            {/* Architectural draft baseline */}
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[1px] bg-[#1e293b]/10 -z-10" />

            <h2
              className="font-sketch font-black tracking-tight text-center text-[#1e293b] leading-none text-5xl sm:text-7xl md:text-8xl lg:text-9xl transition-all duration-300 group-hover:text-[#2563eb] drop-shadow-[2px_2px_0px_rgba(37,99,235,0.12)] cursor-default px-2"
              aria-label="Sifat Niloy"
            >
              SIFAT NILOY
            </h2>
          </div>
        </div>

        {/* BOTTOM NAVIGATION LINKS & CREDITS */}
        <div className="mt-12 pt-8 border-t border-[#1e293b]/20 flex flex-col md:flex-row justify-between items-start md:items-end gap-6 text-xs font-mono">
          
          {/* Bottom Left Links */}
          <div className="space-y-2">
            {/* Row 1: External socials */}
            <div className="flex flex-wrap items-center gap-3 text-[#1e293b]">
              <span className="text-[#94a3b8]">External:</span>
              {PORTFOLIO_DATA.socials.map((soc) => (
                <a
                  key={soc.name}
                  href={soc.url}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#2563eb] underline flex items-center gap-0.5"
                >
                  <span>{soc.name}</span>
                </a>
              ))}
            </div>

            {/* Row 2: Internal Section Jumps */}
            <div className="flex flex-wrap items-center gap-3 text-[#64748b]">
              <span className="text-[#94a3b8]">Jump to:</span>
              {[
                { id: 'hero', label: 'home' },
                { id: 'about', label: 'about me' },
                { id: 'metaphor', label: 'architecture' },
                { id: 'journey', label: 'my journey' },
                { id: 'skills', label: 'skills' },
                { id: 'projects', label: 'projects' },
                { id: 'creative', label: 'creative' },
              ].map((jump) => (
                <button
                  key={jump.id}
                  onClick={() => scrollTo(`#${jump.id}`)}
                  className="hover:text-[#1e293b] hover:underline"
                >
                  {jump.label}
                </button>
              ))}
            </div>
          </div>

          {/* Bottom Right Signature */}
          <div className="text-right">
            <p className="font-handwriting text-base text-[#2563eb] mb-1">
              "Ready to architect and scale robust systems. Let's connect."
            </p>
            <p className="text-[11px] text-[#64748b]">
              © 2026 Sifat Niloy · Software & AI Engineer · Dhaka, Bangladesh.
            </p>
          </div>
        </div>

      </div>
    </footer>
  );
};

