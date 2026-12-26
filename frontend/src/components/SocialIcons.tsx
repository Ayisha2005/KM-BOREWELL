import React, { useState } from 'react';
import { Youtube, Instagram, Facebook, MessageCircle, Info } from 'lucide-react';
import { useBusinessData } from '../context/BusinessContext';
import { BUSINESS_VERIFIED } from '../data/verifiedData';
import { buildWhatsAppUrl } from '../utils/contact';

interface SocialIconsProps {
  variant?: 'light' | 'dark' | 'header';
  size?: 'sm' | 'md';
  showLabels?: boolean;
}

export const SocialIcons: React.FC<SocialIconsProps> = ({
  variant = 'dark',
  size = 'sm',
  showLabels = false,
}) => {
  const { socialLinks } = useBusinessData();
  const [notice, setNotice] = useState<string | null>(null);

  const iconSize = size === 'sm' ? 'h-4 w-4' : 'h-5 w-5';
  const btnSize = showLabels
    ? 'px-3 py-2 gap-2 rounded-xl text-xs font-semibold'
    : size === 'sm'
      ? 'h-8 w-8 rounded-full'
      : 'h-10 w-10 rounded-full';

  const getColorClass = (platform: string) => {
    if (variant === 'dark') {
      switch (platform) {
        case 'whatsapp':
          return 'bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500 hover:text-white border-emerald-400/30';
        case 'youtube':
          return 'bg-red-500/20 text-red-300 hover:bg-red-600 hover:text-white border-red-400/30';
        case 'instagram':
          return 'bg-pink-500/20 text-pink-300 hover:bg-gradient-to-tr hover:from-amber-500 hover:via-pink-500 hover:to-purple-600 hover:text-white border-pink-400/30';
        case 'facebook':
          return 'bg-blue-500/20 text-blue-300 hover:bg-blue-600 hover:text-white border-blue-400/30';
        default:
          return 'bg-white/10 text-white';
      }
    }
    switch (platform) {
      case 'whatsapp':
        return 'bg-emerald-50 text-emerald-600 hover:bg-emerald-500 hover:text-white border-emerald-200';
      case 'youtube':
        return 'bg-red-50 text-red-600 hover:bg-red-600 hover:text-white border-red-200';
      case 'instagram':
        return 'bg-pink-50 text-pink-600 hover:bg-pink-600 hover:text-white border-pink-200';
      case 'facebook':
        return 'bg-blue-50 text-blue-700 hover:bg-blue-600 hover:text-white border-blue-200';
      default:
        return 'bg-slate-100 text-slate-700';
    }
  };

  const renderIcon = (platform: string) => {
    switch (platform) {
      case 'whatsapp':
        return <MessageCircle className={iconSize} />;
      case 'youtube':
        return <Youtube className={iconSize} />;
      case 'instagram':
        return <Instagram className={iconSize} />;
      case 'facebook':
        return <Facebook className={iconSize} />;
      default:
        return null;
    }
  };

  const platforms = socialLinks.length
    ? socialLinks
    : [
        {
          id: 1,
          platform: 'whatsapp' as const,
          display_name: 'WhatsApp',
          url: buildWhatsAppUrl(),
          placeholder_note: '',
          is_configured: true,
          is_active: true,
        },
      ];

  return (
    <div className="relative">
      <div className="flex flex-wrap items-center gap-2">
        {platforms
          .filter((s) => s.is_active)
          .map((item) => {
            const href =
              item.platform === 'whatsapp'
                ? item.url || buildWhatsAppUrl()
                : item.platform === 'youtube'
                  ? item.url || BUSINESS_VERIFIED.youtubeUrl
                  : item.is_configured && item.url
                    ? item.url
                    : '';

            if (href) {
              return (
                <a
                  key={item.platform}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={item.display_name}
                  aria-label={item.display_name}
                  className={`inline-flex items-center justify-center border transition-all duration-200 hover:-translate-y-0.5 ${btnSize} ${getColorClass(item.platform)}`}
                >
                  {renderIcon(item.platform)}
                  {showLabels && <span>{item.display_name}</span>}
                </a>
              );
            }

            return (
              <button
                key={item.platform}
                type="button"
                title={`${item.display_name} — Link placeholder (configure in Admin)`}
                aria-label={`${item.display_name} link placeholder`}
                onClick={() => {
                  setNotice(
                    `${item.display_name} link is a placeholder. Add the official account URL in the Admin Dashboard.`
                  );
                  window.setTimeout(() => setNotice(null), 4000);
                }}
                className={`inline-flex items-center justify-center border transition-all duration-200 hover:-translate-y-0.5 ${btnSize} ${getColorClass(item.platform)}`}
              >
                {renderIcon(item.platform)}
                {showLabels && <span>{item.display_name}</span>}
              </button>
            );
          })}
      </div>

      {notice && (
        <div
          role="status"
          className="absolute right-0 top-full z-50 mt-2 flex w-64 items-start gap-2 rounded-xl border border-amber-300/60 bg-navy p-3 text-xs text-amber-100 shadow-xl"
        >
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amberbrand" />
          <span>{notice}</span>
        </div>
      )}
    </div>
  );
};
