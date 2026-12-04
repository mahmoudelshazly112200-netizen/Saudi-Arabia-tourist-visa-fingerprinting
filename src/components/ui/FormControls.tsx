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
      <label htmlFor={id} className="block font-cairo text-[13.5px] sm:text-[14.5px] font-bold text-[#161616] mb-1.5">
        {label}
        {requiredMark && <span className="text-[#DC3545] mr-1" aria-hidden="true">*</span>}
      </label>
      <input
        id={id}
        dir={inputDir}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : hint ? hintId : undefined}
        className={[
          'w-full min-h-[48px] h-[48px] sm:h-[50px] px-3.5 sm:px-4 py-0 rounded-[10px] border bg-[#FFFFFF] text-[16px] md:text-[15px] text-[#161616] placeholder:text-[#647084]/80',
          'transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-[#2E2F7F]/18 focus:border-[#2E2F7F]',
          error ? 'border-[#DC3545] bg-[#FEF2F2]/50' : 'border-[#DFE5EC] hover:border-[#2E2F7F]/45',
          inputDir === 'ltr' ? 'text-right font-en tabular-nums' : '',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
        {...rest}
      />
      {hint && !error && (
        <p id={hintId} className="mt-1.5 text-[12px] sm:text-[13px] leading-snug text-[#4B5565]">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} role="alert" className="mt-1.5 flex items-center gap-1.5 text-[13px] font-semibold text-[#DC3545]">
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
      <label htmlFor={id} className="block font-cairo text-[13.5px] sm:text-[14.5px] font-bold text-[#161616] mb-1.5">
        {label}
        {requiredMark && <span className="text-[#DC3545] mr-1" aria-hidden="true">*</span>}
      </label>
      <textarea
        id={id}
        rows={rows}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={[
          'w-full px-3.5 sm:px-4 py-3 rounded-[10px] border bg-[#FFFFFF] text-[16px] md:text-[15px] text-[#161616] placeholder:text-[#647084]/80',
          'transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-[#2E2F7F]/18 focus:border-[#2E2F7F]',
          error ? 'border-[#DC3545] bg-[#FEF2F2]/50' : 'border-[#DFE5EC] hover:border-[#2E2F7F]/45',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
        {...rest}
      />
      {hint && !error && <p className="mt-1.5 text-[12px] sm:text-[13px] text-[#4B5565]">{hint}</p>}
      {error && (
        <p id={errorId} role="alert" className="mt-1.5 flex items-center gap-1.5 text-[13px] font-semibold text-[#DC3545]">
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
      <span className="block font-cairo text-[13.5px] sm:text-[14.5px] font-bold text-[#161616] mb-1.5">
        عدد المتقدمين
        <span className="text-[#DC3545] mr-1" aria-hidden="true">*</span>
      </span>
      <div className="flex items-center justify-between gap-2 px-1 py-1 rounded-[10px] border border-[#DFE5EC] bg-[#FFFFFF] h-[52px] sm:h-[54px]">
        <button
          type="button"
          onClick={onIncrement}
          disabled={!canIncrement}
          aria-label="زيادة عدد المتقدمين"
          className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-[8px] bg-[#EEF1FA] text-[#2E2F7F] hover:bg-[#DCE3F5] disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E2F7F]"
        >
          <NashkaIcon icon={Plus} size="md" tone="primary" />
        </button>

        <div className="flex items-baseline justify-center gap-1.5 text-center px-2">
          <span
            data-testid="applicants-count-value"
            dir="ltr"
            className="inline-block [unicode-bidi:isolate] text-lg font-extrabold text-[#2E2F7F] font-en tabular-nums leading-none"
          >
            {value}
          </span>
          <span className="text-[13px] sm:text-[14px] text-[#4B5565] font-semibold leading-none">
            {formatApplicantsLabel(value)}
          </span>
        </div>

        <button
          type="button"
          onClick={onDecrement}
          disabled={!canDecrement}
          aria-label="تقليل عدد المتقدمين"
          className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-[8px] bg-[#F7F8FB] text-[#161616] hover:bg-[#DFE5EC] disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E2F7F]"
        >
          <NashkaIcon icon={Minus} size="md" tone="black" />
        </button>
      </div>
      {error && (
        <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-[13px] font-semibold text-[#DC3545]">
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
    <div className="w-full h-full flex flex-col rounded-[14px] border border-[#DFE5EC] bg-[#F7F8FB] p-3.5 sm:p-5">
      <div className="md:min-h-[72px] mb-3 sm:mb-3.5">
        <label htmlFor={inputId} className="block font-cairo text-[14.5px] sm:text-[15.5px] font-bold text-[#161616] mb-1">
          {label}
          <span className="text-[#DC3545] mr-1" aria-hidden="true">*</span>
        </label>
        <p className="text-[12.5px] sm:text-[13.5px] text-[#4B5565] leading-relaxed">{description}</p>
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
            'w-full flex-1 min-h-[112px] sm:min-h-[124px] p-4 rounded-[12px] border-[1.5px] border-dashed flex flex-col items-center justify-center text-center transition-colors cursor-pointer bg-[#FFFFFF]',
            error
              ? 'border-[#DC3545] bg-[#FEF2F2]/50 hover:bg-[#FEF2F2]/80'
              : 'border-[#2E2F7F]/25 hover:border-[#2E2F7F] hover:bg-[#F2F3FA]/60',
          ].join(' ')}
        >
          <div className="w-11 h-11 rounded-[10px] bg-[#F2F3FA] border border-[#DCE3F5] flex items-center justify-center text-[#2E2F7F] mb-2.5">
            <NashkaIcon icon={Upload} size="md" tone="primary" />
          </div>
          <span className="text-[13.5px] sm:text-[14.5px] font-bold text-[#2E2F7F] text-center leading-snug">
            اضغط لاختيار الملف من الجهاز
          </span>
        </button>
      ) : (
        <div className="flex-1 p-3.5 sm:p-4 rounded-[12px] border border-[#C6CBEB] bg-[#FFFFFF] flex flex-col justify-between gap-3.5">
          <div className="flex items-center gap-3 min-w-0 w-full">
            {document.previewUrl ? (
              <img
                src={document.previewUrl}
                alt={`معاينة ${label}`}
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-[8px] object-cover border border-[#DFE5EC] shrink-0 bg-[#FFFFFF]"
              />
            ) : (
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-[8px] bg-[#F2F3FA] border border-[#DCE3F5] flex items-center justify-center text-[#2E2F7F] shrink-0">
                {document.mimeType === 'application/pdf' ? (
                  <NashkaIcon icon={FileText} size="lg" tone="primary" />
                ) : (
                  <NashkaIcon icon={ImageIcon} size="lg" tone="primary" />
                )}
              </div>
            )}
            <div className="min-w-0 flex-1">
              <p className="text-[13.5px] font-bold text-[#161616] truncate font-en text-right" dir="ltr">
                {document.fileName}
              </p>
              <p className="text-[12px] text-[#15803D] font-semibold mt-0.5 tabular-nums">
                {formatFileSize(document.fileSize)} · جاهز للإرسال
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 w-full">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={triggerFilePicker}
              aria-label={`استبدال ${label}`}
              leadingIcon={RefreshCw}
              className="flex-1"
            >
              <span>استبدال</span>
            </Button>
            <Button
              type="button"
              variant="destructive"
              size="sm"
              onClick={() => onSelectFile(null)}
              aria-label={`حذف ${label}`}
              leadingIcon={Trash2}
              className="flex-1"
            >
              <span>حذف</span>
            </Button>
          </div>
        </div>
      )}

      {error && (
        <p role="alert" className="mt-2.5 flex items-center gap-1.5 text-[13px] font-semibold text-[#DC3545]">
          <NashkaIcon icon={AlertCircle} size="sm" tone="destructive" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}
