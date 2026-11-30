import React, { useId, useRef } from 'react';
import {
  AlertCircle,
  FileText,
  Image as ImageIcon,
  Minus,
  Plus,
  RefreshCw,
  Trash2,
  Upload,
} from 'lucide-react';
import { UploadedDocumentMeta } from '../../types/visa';
import { formatApplicantsLabel, formatFileSize } from '../../utils/formatters';
import { VISA_SERVICE_CONFIG } from '../../constants/brand';
import { Button } from './Button';
import { NashkaIcon } from './NashkaIcon';

interface TextFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'id'> {
  label: string;
  hint?: React.ReactNode;
  error?: string;
  requiredMark?: boolean;
  inputDir?: 'rtl' | 'ltr';
}

export function TextField({
  label,
  hint,
  error,
  requiredMark = false,
  inputDir,
  className = '',
  ...rest
}: TextFieldProps) {
  const id = useId();
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;

  return (
    <div className="w-full">
      <label htmlFor={id} className="block text-sm sm:text-base font-bold text-[#17213B] mb-1.5">
        {label}
        {requiredMark && <span className="text-[#DC3545] mr-1" aria-hidden="true">*</span>}
      </label>
      <input
        id={id}
        dir={inputDir}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : hint ? hintId : undefined}
        className={[
          'w-full h-[52px] px-4 py-0 rounded-xl border bg-white text-base text-[#17213B] placeholder:text-[#525E73]/70',
          'transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-[#171C91]/20 focus:border-[#171C91]',
          error ? 'border-[#DC3545] bg-[#FDECEE]/45' : 'border-[#E6ECF4] hover:border-[#5B8EE6]',
          inputDir === 'ltr' ? 'text-right font-en tabular-nums' : '',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
        {...rest}
      />
      {hint && !error && (
        <p id={hintId} className="mt-1 text-[11.5px] min-[360px]:text-xs sm:text-[13px] leading-snug text-[#525E73]">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} role="alert" className="mt-1 flex items-center gap-1.5 text-sm font-medium text-[#DC3545]">
          <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}

interface TextAreaFieldProps extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'id'> {
  label: string;
  hint?: string;
  error?: string;
  requiredMark?: boolean;
}

export function TextAreaField({
  label,
  hint,
  error,
  requiredMark = false,
  className = '',
  rows = 4,
  ...rest
}: TextAreaFieldProps) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div className="w-full">
      <label htmlFor={id} className="block text-sm sm:text-base font-bold text-[#17213B] mb-2">
        {label}
        {requiredMark && <span className="text-[#DC3545] mr-1" aria-hidden="true">*</span>}
      </label>
      <textarea
        id={id}
        rows={rows}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={[
          'w-full px-4 py-3 rounded-xl border bg-white text-base text-[#17213B] placeholder:text-[#525E73]/70',
          'transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-[#171C91]/20 focus:border-[#171C91]',
          error ? 'border-[#DC3545] bg-[#FDECEE]/45' : 'border-[#E6ECF4] hover:border-[#5B8EE6]',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
        {...rest}
      />
      {hint && !error && <p className="mt-1.5 text-xs sm:text-sm text-[#525E73]">{hint}</p>}
      {error && (
        <p id={errorId} role="alert" className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-[#DC3545]">
          <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}

interface ApplicantCounterProps {
  value: number;
  onIncrement: () => void;
  onDecrement: () => void;
  error?: string;
}

export function ApplicantCounter({
  value,
  onIncrement,
  onDecrement,
  error,
}: ApplicantCounterProps) {
  const canDecrement = value > VISA_SERVICE_CONFIG.minApplicants;
  const canIncrement = value < VISA_SERVICE_CONFIG.maxApplicantsPerSubmission;

  return (
    <div className="w-full">
      <span className="block text-sm sm:text-base font-bold text-[#17213B] mb-1.5">
        عدد المتقدمين
        <span className="text-[#DC3545] mr-1" aria-hidden="true">*</span>
      </span>
      <div className="flex items-center justify-between gap-3 px-1.5 py-1 rounded-xl border border-[#E6ECF4] bg-white h-[52px]">
        <button
          type="button"
          onClick={onIncrement}
          disabled={!canIncrement}
          aria-label="زيادة عدد المتقدمين"
          className="w-10 h-10 rounded-[var(--radius-btn)] bg-[#EFF4FF] text-[#161A8D] hover:bg-[#C5E5FF] disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#161A8D]"
        >
          <NashkaIcon icon={Plus} size="md" tone="primary" />
        </button>

        <div className="flex items-baseline justify-center gap-1.5 text-center px-2">
          <span
            data-testid="applicants-count-value"
            dir="ltr"
            className="inline-block [unicode-bidi:isolate] text-lg font-extrabold text-[#161A8D] font-en tabular-nums leading-none"
          >
            {value}
          </span>
          <span className="text-xs sm:text-sm text-[#525E73] leading-none">
            {formatApplicantsLabel(value)}
          </span>
        </div>

        <button
          type="button"
          onClick={onDecrement}
          disabled={!canDecrement}
          aria-label="تقليل عدد المتقدمين"
          className="w-10 h-10 rounded-[var(--radius-btn)] bg-[#F4F8FC] text-[#0B0B0D] hover:bg-[#E8EDF4] disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#161A8D]"
        >
          <NashkaIcon icon={Minus} size="md" tone="black" />
        </button>
      </div>
      {error && (
        <p role="alert" className="mt-1 flex items-center gap-1.5 text-sm font-medium text-[#DC3545]">
          <NashkaIcon icon={AlertCircle} size="sm" tone="destructive" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}

interface FileUploadFieldProps {
  label: string;
  description: string;
  accept: string;
  name?: string;
  document: UploadedDocumentMeta | null;
  error?: string;
  onSelectFile: (file: File | null) => void;
}

export function FileUploadField({
  label,
  description,
  accept,
  name,
  document,
  error,
  onSelectFile,
}: FileUploadFieldProps) {
  const inputId = useId();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0] || null;
    if (selected) {
      onSelectFile(selected);
    }
    e.target.value = '';
  };

  const triggerFilePicker = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="w-full h-full flex flex-col rounded-2xl border border-[#E6ECF4] bg-[#F3F7FC] p-3.5 sm:p-5">
      <div className="md:min-h-[76px] mb-3 sm:mb-3.5">
        <label htmlFor={inputId} className="block text-sm sm:text-base font-bold text-[#17213B] mb-1">
          {label}
          <span className="text-[#DC3545] mr-1" aria-hidden="true">*</span>
        </label>
        <p className="text-xs sm:text-sm text-[#525E73] leading-relaxed">{description}</p>
      </div>

      <input
        ref={fileInputRef}
        id={inputId}
        name={name}
        type="file"
        accept={accept}
        onChange={handleInputChange}
        className="sr-only"
      />

      {!document ? (
        <button
          type="button"
          onClick={triggerFilePicker}
          className={[
            'w-full flex-1 min-h-[120px] sm:min-h-[124px] p-3 sm:p-4 rounded-xl border-2 border-dashed flex flex-col items-center justify-center text-center transition-colors cursor-pointer bg-white',
            error
              ? 'border-[#DC3545] bg-[#FDECEE]/50 hover:bg-[#FDECEE]/80'
              : 'border-[#004AAD]/25 hover:border-[#171C91] hover:bg-[#EFF4FF]',
          ].join(' ')}
        >
          <div className="w-11 h-11 rounded-[var(--radius-btn)] bg-[#EAF4FF] border border-[#C5E5FF] flex items-center justify-center text-[#161A8D] mb-2">
            <NashkaIcon icon={Upload} size="md" tone="primary" />
          </div>
          <span className="text-[13px] min-[375px]:text-sm sm:text-base font-bold text-[#161A8D] text-center leading-snug">
            اضغط لاختيار الملف من الجهاز
          </span>
        </button>
      ) : (
        <div className="flex-1 p-3.5 sm:p-4 rounded-xl border border-[#C5E5FF] bg-white flex flex-col justify-between gap-3.5">
          <div className="flex items-center gap-3 min-w-0 w-full">
            {document.previewUrl ? (
              <img
                src={document.previewUrl}
                alt={`معاينة ${label}`}
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg object-cover border border-[#E8EDF4] shrink-0 bg-white"
              />
            ) : (
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg bg-[#EAF4FF] border border-[#C5E5FF] flex items-center justify-center text-[#161A8D] shrink-0">
                {document.mimeType === 'application/pdf' ? (
                  <NashkaIcon icon={FileText} size="lg" tone="primary" />
                ) : (
                  <NashkaIcon icon={ImageIcon} size="lg" tone="primary" />
                )}
              </div>
            )}
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-[#17213B] truncate font-en text-right" dir="ltr">
                {document.fileName}
              </p>
              <p className="text-xs text-[#16A36A] font-semibold mt-0.5 tabular-nums">
                {formatFileSize(document.fileSize)} · جاهز للإرسال
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 w-full">
            <Button
              type="button"
              variant="secondary"
              size="md"
              onClick={triggerFilePicker}
              aria-label={`استبدال ${label}`}
              leadingIcon={RefreshCw}
              className="flex-1 text-xs sm:text-sm"
            >
              <span>استبدال</span>
            </Button>
            <Button
              type="button"
              variant="destructive"
              size="md"
              onClick={() => onSelectFile(null)}
              aria-label={`حذف ${label}`}
              leadingIcon={Trash2}
              className="flex-1 text-xs sm:text-sm"
            >
              <span>حذف</span>
            </Button>
          </div>
        </div>
      )}

      {error && (
        <p role="alert" className="mt-2.5 flex items-center gap-1.5 text-sm font-medium text-[#DC3545]">
          <NashkaIcon icon={AlertCircle} size="sm" tone="destructive" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}
