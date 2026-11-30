import React from 'react';

interface SectionHeaderProps {
  kicker?: string;
  title: string;
  description?: string;
  mobileDescription?: string;
  align?: 'start' | 'center';
  inverted?: boolean;
}

export function SectionHeader({
  kicker,
  title,
  description,
  mobileDescription,
  align = 'center',
  inverted = false,
}: SectionHeaderProps) {
  const alignmentClass =
    align === 'center'
      ? 'text-center md:mx-auto md:max-w-3xl'
      : 'text-center lg:text-right md:max-w-3xl md:mx-auto lg:mx-0';

  const kickerAlignClass =
    align === 'center' ? 'justify-center' : 'justify-center lg:justify-start';

  const descAlignClass =
    align === 'center'
      ? 'md:mx-auto md:max-w-xl'
      : 'md:mx-auto lg:mx-0 md:max-w-xl';

  return (
    <div className={`nashka-section-header ${alignmentClass}`}>
      {kicker && (
        <p
          className={`font-heading inline-flex items-center gap-2.5 text-[length:var(--text-caption)] font-bold leading-[var(--lh-caption)] mb-2 ${kickerAlignClass} ${
            inverted ? 'text-[#D5A43B]' : 'text-[#876216]'
          }`}
        >
          <span className="w-6 h-[2px] bg-[#D5A43B] rounded-full shrink-0" aria-hidden="true" />
          <span>{kicker}</span>
        </p>
      )}
      <h2
        className={`font-heading text-[21.5px] min-[375px]:text-[length:var(--text-h2)] font-bold leading-[var(--lh-h2)] tracking-tight ${
          inverted ? 'text-white' : 'text-[#171C91]'
        }`}
      >
        {title}
      </h2>
      {(description || mobileDescription) && (
        <p
          className={`font-body mt-2 text-[12px] min-[360px]:text-[13.5px] min-[410px]:text-[14.5px] sm:text-[length:var(--text-body)] font-normal leading-[var(--lh-body)] md:[text-wrap:balance] ${descAlignClass} ${
            inverted ? 'text-[#C5E5FF]' : 'text-[#525E73]'
          }`}
        >
          {mobileDescription ? (
            <>
              <span className="sm:hidden">{mobileDescription}</span>
              <span className="hidden sm:inline">{description}</span>
            </>
          ) : (
            description
          )}
        </p>
      )}
    </div>
  );
}
