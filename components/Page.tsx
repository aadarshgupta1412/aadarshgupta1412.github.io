import type { ReactNode } from 'react';

const WIDTHS = { narrow: 'max-w-[720px]', wide: 'max-w-[1080px]' };

export function Container({
  children,
  width = 'wide',
  className = '',
}: {
  children: ReactNode;
  width?: keyof typeof WIDTHS;
  className?: string;
}) {
  return <div className={`mx-auto w-full px-5 sm:px-8 ${WIDTHS[width]} ${className}`}>{children}</div>;
}

/** Shared frame for every page except home: one heading, one opening line, then content. */
export function Page({
  title,
  intro,
  width,
  children,
}: {
  title: string;
  intro: ReactNode;
  width?: keyof typeof WIDTHS;
  children: ReactNode;
}) {
  return (
    <Container width={width} className="pt-14 md:pt-24">
      <h1 className="text-4xl md:text-5xl mb-4 text-balance">{title}</h1>
      <p className="text-lg max-w-[60ch] mb-12 md:mb-16">{intro}</p>
      {children}
    </Container>
  );
}
