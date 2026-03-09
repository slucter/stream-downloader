import { siteConfig } from "@/app/site-config";

export const metadata = {
  title: "Putar Video",
  description: `Putar dan unduh stream video dari berbagai sumber – ${siteConfig.tagline}. Dukung Doods, Lixstream, Winvidplay, Terabox, dan lainnya.`,
};

export default function WatchLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
