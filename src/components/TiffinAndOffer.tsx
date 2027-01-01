import { useState, type FormEvent } from 'react';
import { Check, Phone } from 'lucide-react';
import { RESTAURANT_INFO, TIFFIN_DETAILS } from '../data/menuData';

const STORAGE_KEY = 'zaika_launch_notify_email';

export function TiffinAndOffer() {
  const [savedEmail, setSavedEmail] = useState<string>(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });
  const [emailInput, setEmailInput] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = emailInput.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!trimmed) {
      setErrorMessage('Please enter your email address.');
      return;
    }
    if (!emailPattern.test(trimmed)) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    setErrorMessage('');
    setSavedEmail(trimmed);
    setEmailInput('');
    try {
      localStorage.setItem(STORAGE_KEY, trimmed);
    } catch {
      // Ignore storage restrictions
    }
  };

  const handleReset = () => {
    setSavedEmail('');
    setErrorMessage('');
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage restrictions
    }
  };

  return (
    <section id="tiffin" className="py-20 md:py-24 border-t border-[#D6B254]/15">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Tiffin with Rice & Naan */}
          <div className="bg-[#042E05] border border-[#D6B254]/25 rounded-md p-8 md:p-10 flex flex-col justify-between">
            <div>
              <p className="text-sm font-medium text-[#D6B254] mb-2">
                Weekday Evening Special
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-[#F3EFE6] mb-2">
                {TIFFIN_DETAILS.title}
              </h2>
              <p className="text-sm text-[#C2C9BE] mb-6">{TIFFIN_DETAILS.availability}</p>

              <div className="py-4 px-5 bg-[#012302] border border-[#D6B254]/15 rounded-md mb-8">
                <p className="text-xs font-medium text-[#D6B254] mb-1.5">
                  Choose Your Sauce
                </p>
                <p className="text-base font-medium text-[#F3EFE6]">
                  {TIFFIN_DETAILS.sauces.join('  ·  ')}
                </p>
              </div>

              <div className="space-y-4">
                {TIFFIN_DETAILS.options.map((opt) => (
                  <div
                    key={opt.label}
                    className="flex items-baseline justify-between pb-3 border-b border-[#D6B254]/15"
                  >
                    <span className="text-base font-medium text-[#F3EFE6]">{opt.label}</span>
                    <span className="text-lg font-semibold text-[#D6B254] tabular-nums">
                      {opt.price}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-8 text-xs text-[#94A190]">{TIFFIN_DETAILS.note}.</p>
          </div>

          {/* 20% Off Online Orders Coming Soon + Launch Notification */}
          <div
            id="notify"
            className="bg-[#042E05] border border-[#D6B254]/25 rounded-md p-8 md:p-10 flex flex-col justify-between"
          >
            <div>
              <p className="text-sm font-medium text-[#D6B254] mb-2">
                Online Ordering Launch
              </p>
              <h2
                className="font-display text-3xl md:text-4xl font-semibold text-[#F3EFE6] mb-3"
                style={{ textWrap: 'balance' }}
              >
                30% Off on Online Orders Over £25 — Coming Soon
              </h2>
              <p className="text-sm text-[#C2C9BE] leading-relaxed mb-8">
                Our dedicated online ordering website is currently in final preparation. Leave
                your email below to be notified the moment we go live, or call us directly to place
                an order for collection or local home delivery today.
              </p>

              {savedEmail ? (
                <div className="p-5 bg-[#012302] border border-[#D6B254]/30 rounded-md">
                  <div className="flex items-start gap-3">
                    <Check
                      className="w-5 h-5 text-[#D6B254] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-medium text-[#F3EFE6]">
                        You are on the launch list
                      </p>
                      <p className="text-xs text-[#C2C9BE] mt-1">
                        We saved <span className="text-[#F3EFE6]">{savedEmail}</span> for your
                        online ordering launch notice.
                      </p>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="mt-3 text-xs font-medium text-[#D6B254] hover:underline"
                      >
                        Use a different email
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-3">
                  <label htmlFor="launch-email" className="block text-xs font-medium text-[#C2C9BE]">
                    Email address for launch updates
                  </label>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <input
                      id="launch-email"
                      type="email"
                      value={emailInput}
                      onChange={(e) => {
                        setEmailInput(e.target.value);
                        if (errorMessage) setErrorMessage('');
                      }}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errorMessage)}
                      className="flex-1 px-4 py-2.5 text-sm bg-[#012302] text-[#F3EFE6] placeholder-[#94A190] border border-[#D6B254]/25 rounded-md focus:outline-none focus:border-[#D6B254] transition-colors"
                    />
                    <button
                      type="submit"
                      className="px-6 py-2.5 text-sm font-medium bg-[#D6B254] text-[#012302] rounded-md hover:bg-[#E3C572] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D6B254]"
                    >
                      Notify Me
                    </button>
                  </div>
                  {errorMessage && (
                    <p role="alert" className="text-xs text-[#F2B8B5]">
                      {errorMessage}
                    </p>
                  )}
                </form>
              )}
            </div>

            <div className="mt-8 pt-6 border-t border-[#D6B254]/15 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs text-[#C2C9BE]">Order by phone while our site launches:</span>
              <a
                href={RESTAURANT_INFO.phoneHref}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#D6B254] hover:text-[#E3C572] tabular-nums whitespace-nowrap shrink-0"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>{RESTAURANT_INFO.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
