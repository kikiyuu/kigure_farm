type PageHeroProps = {
  eyebrow?: string;
  title: string;
  description?: string;
};

export function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <div className="border-b border-line bg-[linear-gradient(180deg,#eef5ef,#faf8f4)]">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        {eyebrow ? (
          <p className="text-sm tracking-widest text-green">{eyebrow}</p>
        ) : null}
        <h1 className="mt-3 font-serif text-3xl text-foreground sm:text-5xl">{title}</h1>
        {description ? (
          <p className="mt-5 max-w-2xl text-base leading-8 text-muted sm:text-lg">
            {description}
          </p>
        ) : null}
      </div>
    </div>
  );
}
