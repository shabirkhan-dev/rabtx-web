/** Give the home project grid extra space while keeping the Lab reading width. */
export function PageColumn({ children, wide = false }: { children: React.ReactNode; wide?: boolean }) {
  return (
    <div className="overflow-x-clip">
      <main className={`mx-auto flex w-full flex-col px-5 pt-10 pb-36 md:pb-40 ${wide ? "max-w-[680px] md:pt-16" : "max-w-[590px] md:pt-[88px]"}`}>
        {children}
      </main>
    </div>
  );
}

export function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-hand text-[36px] leading-10 font-normal text-foreground">
      {children}
    </h2>
  );
}
