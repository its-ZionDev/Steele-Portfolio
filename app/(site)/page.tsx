export default function HomePage() {
  return (
    <main className="min-h-screen p-8">
      <h1 className="text-2xl font-bold text-accent-1">Steele</h1>
      <p className="mt-4 text-base text-text-muted">
        Token test: if this is styled, Tailwind reads our tokens.
      </p>
      <div className="mt-8 rounded-lg border border-border bg-surface p-6 shadow-hard-md tablet:p-10 desktop:bg-accent-2">
        <p className="text-lg">
          Resize the window: padding grows at 768px, the card turns teal at 1280px.
        </p>
      </div>
    </main>
  );
}
