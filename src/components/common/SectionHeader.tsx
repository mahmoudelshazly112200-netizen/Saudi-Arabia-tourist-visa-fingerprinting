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
      ? 'md:mx-auto md:max-w-2xl'
      : 'md:mx-auto lg:mx-0 md:max-w-2xl';

  return (
    <div className={`nashka-section-header ${alignmentClass}`}>
      {kicker && (
        <p
          className={`font-cairo inline-flex items-center gap-2 text-[12.5px] sm:text-[13.5px] font-bold leading-[1.4] mb-2 ${kickerAlignClass} ${
            inverted ? 'text-[#C9A13B]' : 'text-[#947221]'
          }`}
        >
          <span className="w-5 h-[1.5px] bg-[#C9A13B] rounded-full shrink-0" aria-hidden="true" />
          <span>{kicker}</span>
        </p>
      )}
      <h2
        className={`m-0 font-cairo font-extrabold leading-[1.28] tracking-tight text-[24px] sm:text-[30px] lg:text-[38px] ${
          inverted ? 'text-[#FFFFFF]' : 'text-[#2E2F7F]'
        }`}
      >
        {title}
      </h2>
      {(description || mobileDescription) && (
        <p
          className={`font-cairo mt-2 text-[14px] sm:text-[15.5px] lg:text-[16.5px] font-medium leading-[1.65] md:[text-wrap:balance] ${descAlignClass} ${
            inverted ? 'text-[#DCE3F5]' : 'text-[#4B5565]'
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
