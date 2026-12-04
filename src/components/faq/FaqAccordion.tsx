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
    <div className="space-y-2 text-right font-cairo text-[14px] sm:text-[15.5px] font-medium text-[#4B5565] leading-[1.72] sm:leading-[1.78]">
      {blocks.map((block, index) =>
        block.type === 'ul' ? (
          <ul key={`ul-${index}`} className="space-y-1.5 pr-1 m-0 list-none">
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
          <p key={`p-${index}`} className="m-0">
            {block.text}
          </p>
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
        className={`relative rounded-[14px] border overflow-hidden transition-[box-shadow,border-color,background-color] duration-200 ${
          isOpen
            ? 'border-[#C9A13B] bg-[#FFFFFF] shadow-[0_8px_22px_-14px_rgba(46,47,127,0.14)]'
            : 'border-[#DFE5EC] bg-[#FFFFFF] hover:border-[#2E2F7F]/35 shadow-[0_2px_10px_-6px_rgba(22,22,22,0.04)]'
        }`}
      >
        <h3 className="m-0 font-cairo">
          <button
            id={buttonId}
            type="button"
            aria-expanded={isOpen}
            aria-controls={panelId}
            onClick={() => toggleItem(item.id)}
            className={`w-full min-h-[56px] sm:min-h-[68px] px-3.5 py-3 sm:px-5 sm:py-4 text-right flex items-center justify-between gap-2.5 sm:gap-3.5 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#2E2F7F] ${
              isOpen ? 'bg-[#FBF7EC]/55' : 'hover:bg-[#F7F8FB]'
            }`}
          >
            <span className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1 text-right">
              <span
                className={`inline-flex items-center justify-center font-cairo text-[11px] sm:text-xs font-extrabold leading-none tabular-nums shrink-0 select-none transition-colors w-6 h-6 sm:w-7 sm:h-7 rounded-[8px] border ${
                  isOpen
                    ? 'bg-[#2E2F7F] text-[#FFFFFF] border-[#2E2F7F]'
                    : 'bg-[#FBF7EC] text-[#947221] border-[#E8D6A4]'
                }`}
              >
                {numLabel}
              </span>
              <span
                className={`font-cairo flex-1 text-right text-[13.5px] sm:text-[16px] font-bold leading-[1.45] ${
                  isOpen ? 'text-[#2E2F7F]' : 'text-[#161616]'
                }`}
              >
                {item.question}
              </span>
            </span>

            <span
              className={`w-7 h-7 sm:w-8 sm:h-8 rounded-[8px] flex items-center justify-center shrink-0 transition-colors border ${
                isOpen
                  ? 'border-[#2E2F7F] bg-[#2E2F7F] text-[#C9A13B]'
                  : 'border-[#DFE5EC] bg-[#F7F8FB] text-[#2E2F7F]'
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
            <div className="px-3.5 sm:px-5 pb-4 sm:pb-5 pt-3.5 border-t border-[#DFE5EC] bg-[#FFFFFF]">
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
    <div className="space-y-5">
      {enableFiltering && (
        <div className="bg-[#FFFFFF] rounded-[16px] border border-[#DFE5EC] p-3.5 sm:p-5 space-y-3.5 shadow-[0_2px_10px_-6px_rgba(22,22,22,0.05)]">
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
                  'w-full h-[46px] pr-10 py-2 rounded-[10px] border border-[#DFE5EC] bg-[#F7F8FB] font-cairo text-[16px] md:text-[15px] text-[#161616] placeholder:text-[#647084] focus:outline-none focus:border-[#2E2F7F] focus:bg-[#FFFFFF] transition-colors',
                  searchQuery ? 'pl-12' : 'pl-3.5',
                ].join(' ')}
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="مسح البحث"
                  className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-[8px] text-[#4B5565] hover:text-[#161616] flex items-center justify-center absolute left-0.5 top-1/2 -translate-y-1/2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E2F7F]"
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
              leadingIconClassName="text-[#C9A13B]"
            >
              <span>{allFilteredOpen ? 'إغلاق جميع الإجابات' : 'فتح جميع الإجابات'}</span>
            </Button>
          </div>

          <div
            role="tablist"
            aria-label="تصنيف الأسئلة الشائعة"
            className="flex flex-nowrap sm:flex-wrap items-center gap-2 pt-0.5 overflow-x-auto pb-1 sm:pb-0 -mx-1 px-1 sm:mx-0 sm:px-0"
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
                    'whitespace-nowrap shrink-0 min-h-[44px] md:min-h-[38px] px-3.5 rounded-[10px] font-cairo text-[13px] font-bold transition-colors cursor-pointer border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E2F7F]',
                    isSelected
                      ? 'bg-[#2E2F7F] text-[#FFFFFF] border-[#2E2F7F]'
                      : 'bg-[#F7F8FB] text-[#161616] border-[#DFE5EC] hover:border-[#C9A13B] hover:text-[#2E2F7F]',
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
        <div className="bg-[#FFFFFF] rounded-[16px] border border-[#DFE5EC] p-6 sm:p-10 text-center space-y-4">
          <p className="font-cairo text-lg font-bold text-[#161616]">
            لم يتم العثور على أسئلة مطابقة لبحثك
          </p>
          <p className="font-cairo text-sm sm:text-base text-[#4B5565] max-w-md mx-auto">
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
              leadingIconClassName="text-[#C9A13B]"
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 items-start">
          <div className="flex flex-col gap-3 items-stretch">
            {firstColumnItems.map(renderFaqCard)}
          </div>
          <div className="flex flex-col gap-3 items-stretch">
            {secondColumnItems.map((item, idx) => renderFaqCard(item, midpoint + idx))}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 items-start">
          {filteredItems.map(renderFaqCard)}
        </div>
      )}
    </div>
  );
}
