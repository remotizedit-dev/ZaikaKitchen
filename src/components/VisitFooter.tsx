import { useState } from 'react';
import { Check, Copy, ExternalLink, Phone } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/menuData';

export function VisitFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(RESTAURANT_INFO.address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <footer id="visit" className="border-t border-[#D6B254]/15 bg-[#05180D]">
      <div className="max-w-6xl mx-auto px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-12 border-b border-[#D6B254]/15">
          {/* Address */}
          <div>
            <p className="text-sm font-medium text-[#D6B254] mb-2">Location</p>
            <h3 className="font-display text-2xl font-semibold text-[#F3EFE6] mb-3">
              Visit Zaika Kitchen
            </h3>
            <p className="text-sm text-[#C2C9BE] leading-relaxed mb-4">
              {RESTAURANT_INFO.address}
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={RESTAURANT_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D6B254] hover:underline whitespace-nowrap shrink-0"
              >
                <span>Open in Maps</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={handleCopyAddress}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C2C9BE] hover:text-[#F3EFE6] whitespace-nowrap shrink-0"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#D6B254]" aria-hidden="true" />
                    <span className="text-[#D6B254]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy Address</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Opening Hours */}
          <div>
            <p className="text-sm font-medium text-[#D6B254] mb-2">
              Opening Hours
            </p>
            <h3 className="font-display text-2xl font-semibold text-[#F3EFE6] mb-3">
              Evening Service
            </h3>
            <dl className="space-y-2.5 text-sm">
              {RESTAURANT_INFO.hours.map((row) => (
                <div key={row.days} className="flex flex-col">
                  <dt className="text-[#F3EFE6] font-medium">{row.days}</dt>
                  <dd className="text-[#C2C9BE] tabular-nums">{row.time}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Collection & Delivery */}
          <div>
            <p className="text-sm font-medium text-[#D6B254] mb-2">
              Collection &amp; Delivery
            </p>
            <h3 className="font-display text-2xl font-semibold text-[#F3EFE6] mb-3">
              Order by Telephone
            </h3>
            <a
              href={RESTAURANT_INFO.phoneHref}
              className="inline-flex items-center gap-2 text-lg font-semibold text-[#D6B254] hover:text-[#E3C572] tabular-nums mb-3"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>{RESTAURANT_INFO.phone}</span>
            </a>
            <p className="text-sm text-[#C2C9BE] leading-relaxed">
              {RESTAURANT_INFO.delivery}. {RESTAURANT_INFO.serviceMode} available every evening.
            </p>
          </div>
        </div>

        {/* Allergy Notice & Quiet Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-[#94A190]">
          <p className="max-w-2xl leading-relaxed">{RESTAURANT_INFO.allergyNotice}</p>
          <p className="whitespace-nowrap shrink-0">
            © {new Date().getFullYear()} {RESTAURANT_INFO.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
