import SiteNav from './SiteNav';
import RevealFooter from './RevealFooter';

export default function PublicShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-[100svh] flex flex-col bg-[var(--surface-dark)]">
      <div className="relative z-10 flex-1 bg-[var(--bg)] shadow-tinted">
        <SiteNav />
        <main id="main-content">{children}</main>
      </div>
      <RevealFooter />
    </div>
  );
}
