import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronsDownUp, MessageCircle, Search, X } from 'lucide-react';
import { CONTACT_CONFIG } from '../../constants/brand';
import { FAQ_CATEGORIES, FAQ_ITEMS } from '../../constants/content';
import { FaqCategory, FaqItem } from '../../types/visa';
import { Button } from '../ui/Button';
import { NashkaIcon } from '../ui/NashkaIcon';
import { trackWhatsAppClick } from '../../tracking/trackingManager';

interface FaqAccordionProps {
  items?: FaqItem[];
  enableFiltering?: boolean;
  columns?: 1 | 2;
}

function FormattedFaqAnswer({ answer }: { answer: string }) {
  const lines = answer.split('\n').map((line) => line.trim()).filter(Boolean);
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
    <div className="space-y-2 text-right font-body text-[14px] sm:text-[15.5px] font-normal text-[#17213B] leading-[1.72] sm:leading-[1.78]">
      {blocks.map((block, index) =>
        block.type === 'ul' ? (
          <ul key={`ul-${index}`} className="space-y-1.5 pr-1">
            {block.items.map((bullet, bulletIdx) => (
              <li key={`li-${bulletIdx}`} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="w-1.5 h-1.5 rounded-full bg-[#C9A13B] shrink-0 mt-[10px]"
                />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p key={`p-${index}`}>{block.text}</p>
        )
      )}
    </div>
  );
}

export function FaqAccordion({
  items = FAQ_ITEMS,
  enableFiltering = false,
  columns = 2,
}: FaqAccordionProps) {
  const [selectedCategory, setSelectedCategory] = useState<FaqCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [openIds, setOpenIds] = useState<Set<string>>(() =>
    items[0]?.id ? new Set([items[0].id]) : new Set()
  );

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      const matchesCat =
        !enableFiltering || selectedCategory === 'all' || item.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        item.question.toLowerCase().includes(q) || item.answer.toLowerCase().includes(q)
      );
    });
  }, [items, enableFiltering, selectedCategory, searchQuery]);

  const toggleItem = (id: string) => {
    setOpenIds((prev) => {
      if (!enableFiltering) {
        return prev.has(id) ? new Set() : new Set([id]);
      }
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const allFilteredOpen =
    filteredItems.length > 0 && filteredItems.every((item) => openIds.has(item.id));

  const handleToggleAll = () => {
    if (allFilteredOpen) {
      setOpenIds(new Set());
    } else {
      setOpenIds(new Set(filteredItems.map((item) => item.id)));
    }
  };

  const renderFaqCard = (item: FaqItem, idx: number) => {
    const isOpen = openIds.has(item.id);
    const panelId = `${item.id}-panel`;
    const buttonId = `${item.id}-button`;
    const numLabel = String(idx + 1).padStart(2, '0');

    return (
      <div
        key={item.id}
        data-open={isOpen ? 'true' : 'false'}
        className={`relative rounded-[18px] border overflow-hidden transition-[box-shadow,border-color,background-color] duration-200 ${
          isOpen
            ? 'border-[#97C2FA] bg-[#EAF3FC] shadow-[0_8px_22px_-12px_rgba(22,26,141,0.14)]'
            : 'border-[#E2EBF6] bg-white hover:border-[#C5E5FF] shadow-[0_4px_14px_-10px_rgba(22,26,141,0.06)]'
        }`}
      >
        {isOpen && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 inset-x-0 h-[2px] bg-gradient-to-l from-transparent via-[#D6AD55]/85 to-transparent"
          />
        )}

        <h3 className="font-heading">
          <button
            id={buttonId}
            type="button"
            aria-expanded={isOpen}
            aria-controls={panelId}
            onClick={() => toggleItem(item.id)}
            className={`w-full min-h-[54px] sm:min-h-[72px] px-2.5 py-3 sm:px-5 sm:py-4 text-right flex items-center justify-between gap-1.5 sm:gap-3.5 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#161A8D] ${
              isOpen ? 'bg-[#EAF3FC]' : 'hover:bg-[#F5F9FE]'
            }`}
          >
            <span className="flex items-center gap-1.5 sm:gap-3 min-w-0 flex-1 text-right">
              <span
                className={`inline-flex items-center justify-center font-heading text-[11px] sm:text-xs font-extrabold leading-none tabular-nums shrink-0 select-none transition-colors sm:w-7 sm:h-7 sm:rounded-lg sm:border ${
                  isOpen
                    ? 'text-[#161A8D] sm:bg-[#161A8D] sm:text-white sm:border-[#161A8D]'
                    : 'text-[#876216] sm:bg-[#FCF9F0] sm:text-[#876216] sm:border-[#D6AD55]/55'
                }`}
              >
                {numLabel}
              </span>
              <span
                className={`font-heading flex-1 text-right text-[12px] min-[360px]:text-[12.5px] min-[400px]:text-[13.5px] sm:text-[16px] font-bold leading-[1.45] sm:leading-[1.5] ${
                  isOpen ? 'text-[#161A8D]' : 'text-[#17213B]'
                }`}
              >
                {item.question}
              </span>
            </span>

            <span
              className={`w-6 h-6 sm:w-9 sm:h-9 rounded-full flex items-center justify-center shrink-0 transition-colors border ${
                isOpen
                  ? 'border-[#161A8D] bg-[#161A8D] text-white'
                  : 'border-[#C5E5FF] bg-[#F4F8FC] text-[#161A8D]'
              }`}
            >
              <NashkaIcon
                icon={ChevronDown}
                size="sm"
                tone={isOpen ? 'gold' : 'primary'}
                className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
              />
            </span>
          </button>
        </h3>

        <div
          id={panelId}
          role="region"
          aria-labelledby={buttonId}
          aria-hidden={!isOpen}
          className={`grid transition-[grid-template-rows,opacity] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
            isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0 pointer-events-none'
          }`}
        >
          <div className={`overflow-hidden ${isOpen ? 'visible' : 'invisible'}`}>
            <div className="px-3 sm:px-5 pb-4 sm:pb-5 pt-3 sm:pt-3.5 border-t border-[#C5E5FF] bg-[#EAF3FC]">
              <FormattedFaqAnswer answer={item.answer} />
            </div>
          </div>
        </div>
      </div>
    );
  };

  const midpoint = Math.ceil(filteredItems.length / 2);
  const firstColumnItems = filteredItems.slice(0, midpoint);
  const secondColumnItems = filteredItems.slice(midpoint);

  return (
    <div className="space-y-6">
      {enableFiltering && (
        <div className="bg-white rounded-2xl border border-[#E6ECF4] p-3 sm:p-5 space-y-3 sm:space-y-4 shadow-[var(--shadow-card)]">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3">
            <div className="relative flex-1">
              <NashkaIcon
                icon={Search}
                size="sm"
                tone="muted"
                className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ابحث في الأسئلة الشائعة..."
                aria-label="ابحث في الأسئلة الشائعة"
                className={[
                  'w-full min-h-[46px] sm:min-h-[48px] pr-10 py-2 rounded-[var(--radius-btn)] border border-[#E8EDF4] bg-[#F4F8FC] text-[14px] sm:text-base text-[#17213B] placeholder:text-[#525E73]/75 focus:outline-none focus:border-[#161A8D] focus:bg-white transition-colors',
                  searchQuery ? 'pl-10' : 'pl-3.5',
                ].join(' ')}
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="مسح البحث"
                  className="w-10 h-10 md:w-9 md:h-9 rounded-[var(--radius-btn)] text-[#525E73] hover:text-[#0B0B0D] flex items-center justify-center absolute left-1 top-1/2 -translate-y-1/2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#161A8D]"
                >
                  <NashkaIcon icon={X} size="sm" tone="muted" />
                </button>
              )}
            </div>

            <Button
              type="button"
              variant="outline"
              size="md"
              onClick={handleToggleAll}
              disabled={filteredItems.length === 0}
              leadingIcon={ChevronsDownUp}
              leadingIconClassName="text-[#D6AD55]"
              className="min-h-[44px]"
            >
              <span>{allFilteredOpen ? 'إغلاق جميع الإجابات' : 'فتح جميع الإجابات'}</span>
            </Button>
          </div>

          <div
            role="tablist"
            aria-label="تصنيف الأسئلة الشائعة"
            className="flex flex-wrap items-center gap-1.5 sm:gap-2 pt-0.5"
          >
            {FAQ_CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat.value;
              return (
                <button
                  key={cat.value}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(cat.value)}
                  className={[
                    'whitespace-nowrap min-h-[38px] px-2.5 sm:px-4 py-1.5 rounded-[var(--radius-btn)] text-[12px] sm:text-[length:var(--text-caption)] font-bold transition-colors cursor-pointer border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#161A8D]',
                    isSelected
                      ? 'bg-[#161A8D] text-white border-[#161A8D]'
                      : 'bg-[#F4F8FC] text-[#17213B] border-[#E8EDF4] hover:border-[#C5E5FF] hover:text-[#161A8D]',
                  ].join(' ')}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {filteredItems.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#E8EDF4] p-6 sm:p-10 text-center space-y-4">
          <p className="font-heading text-[length:var(--text-h3)] font-bold text-[#17213B]">
            لم يتم العثور على أسئلة مطابقة لبحثك
          </p>
          <p className="font-body text-[length:var(--text-body)] text-[#475569] max-w-md mx-auto">
            تواصل مع فريق نشكا للسياحة مباشرة عبر واتساب للإجابة عن سؤالك بشكل فوري ودقيق
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Button
              href={CONTACT_CONFIG.getWhatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackWhatsAppClick({
                  button_name: 'faq_empty_search_whatsapp',
                  button_location: 'faq_accordion_empty_state',
                  section_name: 'faq',
                  event_source: 'faq_accordion',
                })
              }
              variant="whatsapp"
              size="md"
              leadingIcon={MessageCircle}
              leadingIconClassName="text-[#D6AD55]"
            >
              <span>اسأل فريق نشكا عبر واتساب</span>
            </Button>
            <Button
              type="button"
              variant="outline"
              size="md"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
            >
              إعادة ضبط التصفية
            </Button>
          </div>
        </div>
      ) : columns === 2 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 sm:gap-[var(--grid-gap)] items-start">
          <div className="flex flex-col gap-2.5 sm:gap-4 items-stretch">
            {firstColumnItems.map(renderFaqCard)}
          </div>
          <div className="flex flex-col gap-2.5 sm:gap-4 items-stretch">
            {secondColumnItems.map((item, idx) => renderFaqCard(item, midpoint + idx))}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-2.5 sm:gap-4 items-start">
          {filteredItems.map(renderFaqCard)}
        </div>
      )}
    </div>
  );
}
