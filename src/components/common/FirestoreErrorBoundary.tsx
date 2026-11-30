import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';
import { Button } from '../ui/Button';
import { NashkaIcon } from '../ui/NashkaIcon';

interface FirestoreErrorBoundaryProps {
  children: React.ReactNode;
}

interface FirestoreErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class FirestoreErrorBoundary extends React.Component<
  FirestoreErrorBoundaryProps,
  FirestoreErrorBoundaryState
> {
  public state: FirestoreErrorBoundaryState = {
    hasError: false,
    errorMessage: '',
  };

  public static getDerivedStateFromError(error: Error): FirestoreErrorBoundaryState {
    let friendly = 'حدث خطأ أثناء الاتصال بقاعدة البيانات السحابية';
    try {
      const parsed = JSON.parse(error.message) as { error?: string };
      if (parsed.error && parsed.error.includes('Quota exceeded')) {
        friendly = 'تم تجاوز الحصة اليومية المجانية لقاعدة البيانات السحابية. يتم تجديد الحصة تلقائياً في اليوم التالي';
      } else if (parsed.error && parsed.error.includes('Missing or insufficient permissions')) {
        friendly = 'غير مصرح بتنفيذ هذه العملية وفق قواعد الحماية الأمنية المعتمدة';
      }
    } catch {
      // Non-JSON error message
    }
    return {
      hasError: true,
      errorMessage: friendly,
    };
  }

  public render(): React.ReactNode {
    if (this.state.hasError) {
      return (
        <div
          dir="rtl"
          className="min-h-[50vh] flex items-center justify-center p-6 bg-[#F4F8FC]"
        >
          <div className="max-w-md w-full bg-white rounded-2xl border border-[#DC3545]/35 p-6 space-y-4 text-right shadow-sm">
            <div className="flex items-center gap-3 text-[#DC3545]">
              <NashkaIcon icon={AlertCircle} size="lg" tone="destructive" />
              <h2 className="text-base font-extrabold text-[#0B0B0D]">تنبيه من نظام الحماية والبيانات</h2>
            </div>
            <p className="text-sm text-[#5A657D] leading-relaxed">
              {this.state.errorMessage}
            </p>
            <Button
              type="button"
              variant="primary"
              size="md"
              leadingIcon={RefreshCw}
              onClick={() => this.setState({ hasError: false, errorMessage: '' })}
            >
              <span>إعادة المحاولة</span>
            </Button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
