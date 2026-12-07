export function PageLoading() {
  return (
    <main
      className="mx-auto flex min-h-[55svh] max-w-[1280px] flex-col items-center justify-center gap-5 px-5 py-12"
      role="status"
      aria-live="polite"
      aria-label="Loading page"
    >
      <div className="relative grid h-20 w-20 place-items-center rounded-full bg-card shadow-card">
        <span
          className="navigation-ring absolute inset-0 rounded-full border-2 border-gold/20 border-t-gold"
          aria-hidden="true"
        />
        <img src="/brand-mark-small.webp" alt="" width={48} height={48} decoding="async" />
      </div>
      <div className="text-center">
        <p className="font-display text-[25px]">A little hospitality, on its way.</p>
        <p className="mt-2 text-[13px] text-muted-foreground">Loading your next page…</p>
      </div>
    </main>
  );
}
