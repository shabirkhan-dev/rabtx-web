/** A short wash behind the dock keeps the page legible right up to the controls. */
export function EdgeFade() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-x-0 bottom-0 z-30 h-[calc(88px+env(safe-area-inset-bottom))] bg-linear-to-t from-background via-background/80 to-transparent"
    />
  );
}
