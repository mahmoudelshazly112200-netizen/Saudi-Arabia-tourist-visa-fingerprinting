import React from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  FileSearch,
  Send,
  XCircle,
} from 'lucide-react';
import { ApplicationRecordStatus, DocumentVerificationStatus } from '../../types/admin';
import { getApplicationStatusLabel, getDocumentStatusLabel } from '../../utils/formatters';

interface ApplicationStatusBadgeProps {
  status: ApplicationRecordStatus;
}

export function ApplicationStatusBadge({ status }: ApplicationStatusBadgeProps) {
  const config: Record<
    ApplicationRecordStatus,
    { colorClass: string; Icon: React.ComponentType<{ className?: string; strokeWidth?: number }> }
  > = {
    [ApplicationRecordStatus.NEW_SUBMISSION]: {
      colorClass: 'text-[#2E2F7F] bg-[#F2F3FA] border-[#DCE3F5]',
      Icon: Clock,
    },
    [ApplicationRecordStatus.DOCUMENTS_UNDER_REVIEW]: {
      colorClass: 'text-[#947221] bg-[#FBF7EC] border-[#E8D6A4]',
      Icon: FileSearch,
    },
    [ApplicationRecordStatus.ADDITIONAL_INFO_NEEDED]: {
      colorClass: 'text-[#B45309] bg-[#FFF8EB] border-[#F3D19B]',
      Icon: AlertCircle,
    },
    [ApplicationRecordStatus.READY_FOR_PROCESSING]: {
      colorClass: 'text-[#2E2F7F] bg-[#EEF1FA] border-[#C6CBEB]',
      Icon: Send,
    },
    [ApplicationRecordStatus.VISA_ISSUED]: {
      colorClass: 'text-[#15803D] bg-[#ECFDF5] border-[#A7F3D0]',
      Icon: CheckCircle2,
    },
    [ApplicationRecordStatus.REJECTED]: {
      colorClass: 'text-[#DC3545] bg-[#FEF2F2] border-[#FECACA]',
      Icon: XCircle,
    },
  };

  const { colorClass, Icon } = config[status];

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[8px] border text-xs font-bold whitespace-nowrap ${colorClass}`}
    >
      <Icon className="w-3.5 h-3.5 shrink-0" strokeWidth={1.85} aria-hidden="true" />
      <span>{getApplicationStatusLabel(status)}</span>
    </span>
  );
}

interface DocumentStatusBadgeProps {
  status: DocumentVerificationStatus;
}

export function DocumentStatusBadge({ status }: DocumentStatusBadgeProps) {
  const config: Record<
    DocumentVerificationStatus,
    { colorClass: string; Icon: React.ComponentType<{ className?: string; strokeWidth?: number }> }
  > = {
    [DocumentVerificationStatus.PENDING]: {
      colorClass: 'text-[#2E2F7F] bg-[#F2F3FA] border-[#DCE3F5]',
      Icon: Clock,
    },
    [DocumentVerificationStatus.APPROVED]: {
      colorClass: 'text-[#15803D] bg-[#ECFDF5] border-[#A7F3D0]',
      Icon: CheckCircle2,
    },
    [DocumentVerificationStatus.REPLACEMENT_REQUIRED]: {
      colorClass: 'text-[#DC3545] bg-[#FEF2F2] border-[#FECACA]',
      Icon: AlertCircle,
    },
  };

  const { colorClass, Icon } = config[status];

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[8px] border text-xs font-bold whitespace-nowrap ${colorClass}`}
    >
      <Icon className="w-3.5 h-3.5 shrink-0" strokeWidth={1.85} aria-hidden="true" />
      <span>{getDocumentStatusLabel(status)}</span>
    </span>
  );
}
