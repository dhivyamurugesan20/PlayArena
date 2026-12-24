import { useState } from 'react';
import { Mail, Phone, MapPin, ChevronDown } from 'lucide-react';
import { useToast } from '../../hooks/useToast';
import { validateEmail } from '../../utils/formatters';

const FAQS = [
  {
    q: 'How far in advance can I reserve a ground?',
    a: 'Most venues accept hourly bookings up to 14 days ahead, with owner approval notifications handled directly inside your dashboard once connected to the backend.',
  },
  {
    q: 'Can I register my ground as an owner?',
    a: 'Yes. Choose the Ground Owner role on the registration page to access the owner dashboard, upload venue details, manage slots, and track revenue.',
  },
  {
    q: 'Is payment processed live in this preview?',
    a: 'This build is frontend-only and uses mock data clearly separated in src/data/mockData.js. All booking and payment calls are wired for Spring Boot API integration.',
  },
  {
    q: 'How do team captains enter tournaments?',
    a: 'Navigate to Tournaments, pick an open cup matching your sport, and click Register Team to submit your squad name.',
  },
];

export default function ContactPage() {
  const { showToast } = useToast();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!validateEmail(form.email)) nextErrors.email = 'Enter a valid email address.';
    if (!form.subject.trim()) nextErrors.subject = 'Please add a subject.';
    if (form.message.trim().length < 10) nextErrors.message = 'Message must be at least 10 characters.';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitted(true);
    setForm({ name: '', email: '', subject: '', message: '' });
    showToast('Message submitted in preview mode.');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <h1 className="font-display text-3xl font-bold text-[#123D2A]">Contact Us</h1>
          <p className="mt-1 text-sm text-[#55635A]">
            Questions about venue onboarding, tournaments, or group bookings? Send our team a note.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-5 space-y-4 rounded-2xl border border-[#DCE3DA] bg-white p-5 sm:p-6"
          >
            {submitted && (
              <div className="rounded-lg border border-[#16A36A]/35 bg-[#16A36A]/10 px-4 py-3 text-sm text-[#123D2A]">
                Thanks for reaching out. Your inquiry was validated cleanly in preview mode.
              </div>
            )}

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="text-xs font-semibold text-[#202923]">Name</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="mt-1.5 w-full rounded-lg border border-[#DCE3DA] px-3 py-2.5 text-sm focus:border-[#16A36A] focus:outline-none"
                />
                {errors.name && <p className="mt-1 text-xs text-[#B91C1C]">{errors.name}</p>}
              </div>
              <div>
                <label className="text-xs font-semibold text-[#202923]">Email</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="mt-1.5 w-full rounded-lg border border-[#DCE3DA] px-3 py-2.5 text-sm focus:border-[#16A36A] focus:outline-none"
                />
                {errors.email && <p className="mt-1 text-xs text-[#B91C1C]">{errors.email}</p>}
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-[#202923]">Subject</label>
              <input
                type="text"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                className="mt-1.5 w-full rounded-lg border border-[#DCE3DA] px-3 py-2.5 text-sm focus:border-[#16A36A] focus:outline-none"
              />
              {errors.subject && <p className="mt-1 text-xs text-[#B91C1C]">{errors.subject}</p>}
            </div>

            <div>
              <label className="text-xs font-semibold text-[#202923]">Message</label>
              <textarea
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="mt-1.5 w-full rounded-lg border border-[#DCE3DA] px-3 py-2.5 text-sm focus:border-[#16A36A] focus:outline-none"
              />
              {errors.message && <p className="mt-1 text-xs text-[#B91C1C]">{errors.message}</p>}
            </div>

            <button
              type="submit"
              className="rounded-lg bg-[#123D2A] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#16A36A]"
            >
              Send Message
            </button>
          </form>
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl border border-[#DCE3DA] bg-white p-6">
            <h2 className="font-display text-xl font-bold text-[#123D2A]">Support Desk</h2>
            <div className="mt-4 space-y-4 text-sm text-[#55635A]">
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 text-[#16A36A]" />
                <div>
                  <p className="font-semibold text-[#202923]">Email</p>
                  <p>support@playarena.in</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 text-[#16A36A]" />
                <div>
                  <p className="font-semibold text-[#202923]">Phone</p>
                  <p className="tabular-nums">+91 44 4812 9200</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 text-[#16A36A]" />
                <div>
                  <p className="font-semibold text-[#202923]">Office</p>
                  <p>24 Lattice Bridge Road, Adyar, Chennai 600020</p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#DCE3DA] bg-white p-6">
            <h2 className="font-display text-xl font-bold text-[#123D2A]">FAQ</h2>
            <div className="mt-4 divide-y divide-[#EFF3ED]">
              {FAQS.map((item, idx) => (
                <div key={item.q} className="py-3">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-3 text-left text-sm font-semibold text-[#123D2A]"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 transition-transform ${
                        openFaq === idx ? 'rotate-180 text-[#16A36A]' : 'text-[#55635A]'
                      }`}
                    />
                  </button>
                  {openFaq === idx && (
                    <p className="mt-2 text-sm leading-relaxed text-[#55635A]">{item.a}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
