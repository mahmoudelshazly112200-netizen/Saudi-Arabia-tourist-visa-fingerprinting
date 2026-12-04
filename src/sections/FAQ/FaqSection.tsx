import React, { useState } from 'react';
import { MessageCircle, Minus, Phone, Plus } from 'lucide-react';
import { CONTACT_CONFIG } from '../../constants/brand';
import { FAQ_ITEMS } from '../../constants/content';
import { FaqItem } from '../../types/visa';
import { NashkaReveal } from '../../components/ui/NashkaReveal';
import {
  trackPhoneClick,
  trackWhatsAppClick,
} from '../../tracking/trackingManager';

function FormattedAnswer({ answer }: { answer: string }) {
  const lines = answer
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

  const blocks: Array<{ type: 'p'; text: string } | { type: 'ul'; items: string[] }> = [];

  for (const line of lines) {
    if (line.startsWith('- ')) {
      const itemText = line.slice(2).trim();
      const lastBlock = blocks[blocks.length - 1];
      if (lastBlock && lastBlock.type === 'ul') {
        lastBlock.items.push(itemText);
      } else {
        blocks.push({ type: 'ul', items: [itemText] });
      }
    } else {
      blocks.push({ type: 'p', text: line });
    }
  }

  return (
    <div className="space-y-[8px] text-right font-cairo font-medium text-[#374151] leading-[1.7] text-[14px] md:text-[15px] lg:text-[15.5px]">
      {blocks.map((block, index) =>
        block.type === 'ul' ? (
          <ul key={`ul-${index}`} className="space-y-[4px] m-0 p-0 list-none">
            {block.items.map((bullet, bulletIdx) => (
              <li key={`li-${bulletIdx}`} className="flex items-start gap-[8px]">
                <span
                  aria-hidden="true"
                  className="w-[6px] h-[6px] rounded-full bg-[#C9A13B] shrink-0 mt-[10px]"
                />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p key={`p-${index}`} className="m-0">
            {block.text}
          </p>
        )
      )}
    </div>
  );
}

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(null);

  const firstColumn = FAQ_ITEMS.slice(0, 5);
  const secondColumn = FAQ_ITEMS.slice(5, 10);

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const renderCard = (item: FaqItem) => {
    const isOpen = openId === item.id;
    const panelId = `${item.id}-panel`;
    const buttonId = `${item.id}-button`;

    return (
      <article
        key={item.id}
        data-open={isOpen ? 'true' : 'false'}
        className={[
          'bg-[#FFFFFF] border rounded-[16px] overflow-hidden transition-colors duration-200',
          isOpen
            ? 'border-[#C9A13B] shadow-[0_8px_20px_-14px_rgba(46,47,127,0.14)]'
            : 'border-[#DFE5EC] hover:border-[#2E2F7F]/40',
        ].join(' ')}
      >
        <h3 className="m-0 font-cairo">
          <button
            id={buttonId}
            type="button"
            aria-expanded={isOpen}
            aria-controls={panelId}
            onClick={() => handleToggle(item.id)}
            className="w-full min-h-[54px] md:min-h-[60px] lg:min-h-[64px] px-[14px] sm:px-[16px] md:px-[24px] py-[12px] sm:py-[16px] flex items-center justify-between gap-[12px] sm:gap-[16px] text-right bg-transparent cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#2E2F7F]"
          >
            <span
              className={[
                'font-cairo font-bold leading-[1.4] text-right min-w-0 flex-1 text-[15px] md:text-[16px] lg:text-[17px] transition-colors',
                isOpen ? 'text-[#2E2F7F]' : 'text-[#161616]',
              ].join(' ')}
            >
              {item.question}
            </span>

            <span
              aria-hidden="true"
              className={[
                'inline-flex items-center justify-center w-[32px] h-[32px] rounded-[8px] border shrink-0 transition-colors duration-200',
                isOpen
                  ? 'bg-[#2E2F7F] border-[#2E2F7F] text-[#C9A13B]'
                  : 'bg-[#F7F8FB] border-[#DFE5EC] text-[#2E2F7F]',
              ].join(' ')}
            >
              {isOpen ? (
                <Minus className="w-[18px] h-[18px]" strokeWidth={2.2} />
              ) : (
                <Plus className="w-[18px] h-[18px]" strokeWidth={2.2} />
              )}
            </span>
          </button>
        </h3>

        <div
          id={panelId}
          role="region"
          aria-labelledby={buttonId}
          aria-hidden={!isOpen}
          className={[
            'grid transition-[grid-template-rows,opacity] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none',
            isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0 pointer-events-none',
          ].join(' ')}
        >
          <div className={isOpen ? 'overflow-hidden visible' : 'overflow-hidden invisible'}>
            <div className="px-[16px] md:px-[24px] pb-[16px] md:pb-[24px]">
              <div className="border-t border-[#DFE5EC] pt-[16px]">
                <FormattedAnswer answer={item.answer} />
              </div>
            </div>
          </div>
        </div>
      </article>
    );
  };

  return (
    <section
      id="faq"
      dir="rtl"
      aria-labelledby="faq-heading"
      className="relative w-full scroll-mt-20 py-[36px] md:py-[64px] lg:py-[80px] bg-[#FFFFFF] border-b border-[#DFE5EC]"
    >
      <div className="w-full max-w-[1440px] mx-auto px-[16px] md:px-[24px] lg:px-[32px]">
        {/* Section Heading */}
        <NashkaReveal className="text-center mb-[20px] md:mb-[32px] lg:mb-[48px]">
          <h2
            id="faq-heading"
            className="m-0 font-cairo font-extrabold text-[#2E2F7F] leading-[1.22] tracking-tight text-[24px] sm:text-[28px] md:text-[34px] lg:text-[40px]"
          >
            الأسئلة الشائعة
          </h2>
        </NashkaReveal>

        {/* Accordion Grid: 1 Column on Mobile/Tablet, 2 Equal Columns (5 + 5) on Desktop */}
        <NashkaReveal delay={0.04}>
          <div
            data-testid="faq-grid"
            className="grid grid-cols-1 lg:grid-cols-2 gap-[12px] lg:gap-[24px] items-start"
          >
            <div className="flex flex-col gap-[12px] md:gap-[16px]">
              {firstColumn.map(renderCard)}
            </div>
            <div className="flex flex-col gap-[12px] md:gap-[16px]">
              {secondColumn.map(renderCard)}
            </div>
          </div>
        </NashkaReveal>

        {/* Bottom Support Prompt */}
        <div className="mt-[24px] md:mt-[48px] text-center">
          <p className="m-0 mb-[14px] md:mb-[16px] font-cairo font-bold text-[#2E2F7F] leading-[1.4] text-[16px] md:text-[18px]">
            لديك استفسار آخر؟
          </p>

          <div className="grid grid-cols-2 gap-[10px] sm:gap-[12px] w-full max-w-[360px] md:max-w-[380px] mx-auto">
            <a
              href={CONTACT_CONFIG.getWhatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackWhatsAppClick({
                  button_name: 'faq_whatsapp_contact',
                  button_location: 'faq_support_bar',
                  section_name: 'faq',
                  event_source: 'faq_section',
                })
              }
              className="h-[48px] px-[16px] sm:px-[24px] rounded-[12px] bg-[#2E2F7F] hover:bg-[#232466] text-[#FFFFFF] font-cairo font-bold text-[15px] leading-none inline-flex items-center justify-center gap-[8px] whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E2F7F]"
            >
              <MessageCircle className="w-[18px] h-[18px] text-[#C9A13B] shrink-0" aria-hidden="true" />
              <span>واتساب</span>
            </a>

            <a
              href={CONTACT_CONFIG.getPhoneHref()}
              onClick={() =>
                trackPhoneClick({
                  button_name: 'faq_phone_request',
                  button_location: 'faq_support_bar',
                  section_name: 'faq',
                  event_source: 'faq_section',
                })
              }
              className="h-[48px] px-[16px] sm:px-[24px] rounded-[12px] bg-[#F7F8FB] hover:bg-[#FBF7EC] text-[#2E2F7F] border border-[#DFE5EC] hover:border-[#C9A13B] font-cairo font-bold text-[15px] leading-none inline-flex items-center justify-center gap-[8px] whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E2F7F]"
            >
              <Phone className="w-[18px] h-[18px] text-[#C9A13B] shrink-0" aria-hidden="true" />
              <span>طلب اتصال</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
