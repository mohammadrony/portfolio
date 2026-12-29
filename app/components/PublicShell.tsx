import SiteNav from './SiteNav';
import RevealFooter from './RevealFooter';
import { ScrollProgressBar } from './MotionPrimitives';

export default function PublicShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-[100svh] flex flex-col bg-[var(--surface-dark)]">
      <ScrollProgressBar />
      <div className="relative z-10 flex-1 bg-[var(--bg)] shadow-tinted">
        <SiteNav />
        <main id="main-content">{children}</main>
      </div>
      <RevealFooter />
    </div>
  );
}
