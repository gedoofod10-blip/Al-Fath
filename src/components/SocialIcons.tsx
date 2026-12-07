import type { SocialPlatform } from "../config/site";

export function YoutubeIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function PlayCircleBrandIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <polygon points="10 8 16 12 10 16 10 8" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function WhatsappIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.81 13.97c-.24.68-1.41 1.31-1.95 1.39-.51.07-1.15.11-1.85-.12-.43-.14-.98-.32-1.68-.62-2.96-1.28-4.89-4.26-5.04-4.46-.15-.2-1.2-1.6-1.2-3.05 0-1.45.76-2.16 1.03-2.46.27-.29.59-.37.79-.37h.57c.18 0 .43-.07.67.51.24.59.84 2.04.91 2.19.07.15.12.32.02.52-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.3.77 1.27 1.65 2.05 1.13 1.01 2.09 1.32 2.38 1.47.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.29.39-.24.67-.15.27.1 1.72.81 2.02.96.3.15.49.22.56.34.07.12.07.71-.17 1.39z" />
    </svg>
  );
}

export function GoogleMapsIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

export function FacebookIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
    </svg>
  );
}

export function InstagramIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function TiktokIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.7a8.18 8.18 0 0 0 4.76 1.52v-3.4a4.85 4.85 0 0 1-1-.13z" />
    </svg>
  );
}

export function PlatformIcon({
  platform,
  className = "size-5",
}: {
  platform: SocialPlatform;
  className?: string;
}) {
  switch (platform) {
    case "youtube":
      return <YoutubeIcon className={className} />;
    case "youtubeVideo":
      return <PlayCircleBrandIcon className={className} />;
    case "googleMaps":
      return <GoogleMapsIcon className={className} />;
    case "whatsapp":
      return <WhatsappIcon className={className} />;
    case "facebook":
      return <FacebookIcon className={className} />;
    case "instagram":
      return <InstagramIcon className={className} />;
    case "tiktok":
      return <TiktokIcon className={className} />;
  }
}

export const platformStyles: Record<
  SocialPlatform,
  { badge: string; hover: string }
> = {
  youtube: {
    badge: "bg-red-500/15 text-red-400",
    hover: "hover:border-red-400/50 hover:bg-red-500/10 hover:text-red-300",
  },
  youtubeVideo: {
    badge: "bg-rose-500/15 text-rose-400",
    hover: "hover:border-rose-400/50 hover:bg-rose-500/10 hover:text-rose-300",
  },
  googleMaps: {
    badge: "bg-amber-400/15 text-amber-400",
    hover: "hover:border-amber-400/50 hover:bg-amber-400/10 hover:text-amber-300",
  },
  whatsapp: {
    badge: "bg-green-500/15 text-green-400",
    hover: "hover:border-green-400/50 hover:bg-green-500/10 hover:text-green-300",
  },
  facebook: {
    badge: "bg-blue-500/15 text-blue-400",
    hover: "hover:border-blue-400/50 hover:bg-blue-500/10 hover:text-blue-300",
  },
  instagram: {
    badge: "bg-pink-500/15 text-pink-400",
    hover: "hover:border-pink-400/50 hover:bg-pink-500/10 hover:text-pink-300",
  },
  tiktok: {
    badge: "bg-cyan-500/15 text-cyan-300",
    hover: "hover:border-cyan-400/50 hover:bg-cyan-500/10 hover:text-cyan-200",
  },
};
