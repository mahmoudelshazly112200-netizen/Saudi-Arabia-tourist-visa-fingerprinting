import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clampApplicantsCount,
  getLocalTodayIso,
  validateFutureOrTodayDate,
  validatePhoneOrWhatsapp,
  validateUploadedFile,
  validateVisaApplicationForm,
} from './validation';
import { calculateTotalVisaPrice } from './formatters';
import { computeStaffKey, computeTrackingKey, sha256Hex } from './trackingHash';
import {
  buildCustomerWhatsappHref,
  formatIntlPhoneDisplay,
  normalizeWhatsappDigits,
} from '../constants/brand';
import { buildUtf8Csv } from './csvExport';
import {
  getChecklistSummary,
  togglePreparationItem,
} from './checklist';
import { BankStatementStatus, VisaApplicationFormData } from '../types/visa';
import {
  buildOrderWhatsappTemplatePayload,
  dispatchOrderWhatsappConfirmation,
  normalizeWhatsappRecipientDigits,
  validateMakeWebhookUrl,
} from '../../server/makeWhatsapp';

test('calculateTotalVisaPrice multiplies approved EGP 7,900 per person accurately', () => {
  assert.equal(calculateTotalVisaPrice(1), 7900);
  assert.equal(calculateTotalVisaPrice(3), 23700);
  assert.equal(calculateTotalVisaPrice(0), 7900);
});

test('sha256Hex matches official NIST RFC 6234 test vector and computeTrackingKey normalizes phone formats', () => {
  assert.equal(
    sha256Hex('abc'),
    'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad'
  );
  const keyLocal = computeTrackingKey('nsk-2026-123456', '01060450450');
  const keyIntl = computeTrackingKey('NSK-2026-123456', '+20 106 045 0450');
  assert.equal(keyLocal, keyIntl);
  assert.match(keyLocal, /^trk_[a-f0-9]{64}$/);
});

test('computeStaffKey normalizes case and whitespace into deterministic 68-char stf_ hash', () => {
  const k1 = computeStaffKey('  Staff.Member@Gmail.com ');
  const k2 = computeStaffKey('staff.member@gmail.com');
  assert.equal(k1, k2);
  assert.match(k1, /^stf_[a-f0-9]{64}$/);
});

test('normalizeWhatsappDigits, formatIntlPhoneDisplay, and buildCustomerWhatsappHref handle Egyptian & intl formats', () => {
  assert.equal(normalizeWhatsappDigits('01060450450'), '201060450450');
  assert.equal(normalizeWhatsappDigits('+20 106 045 0450'), '201060450450');
  assert.equal(normalizeWhatsappDigits('00966501234567'), '966501234567');
  assert.equal(formatIntlPhoneDisplay('01060450450'), '+20 106 045 0450');
  assert.equal(formatIntlPhoneDisplay('201060450450'), '+20 106 045 0450');
  const href = buildCustomerWhatsappHref('01060450450', 'مرحباً عميلنا الكريم');
  assert.ok(href.startsWith('https://wa.me/201060450450?text='));
});

test('buildUtf8Csv prepends UTF-8 BOM, quotes cells, and neutralizes formula injection prefixes', () => {
  const csv = buildUtf8Csv(
    ['المرجع', 'الملاحظات'],
    [['NSK-2026-111111', '=HYPERLINK("http://evil.test")']]
  );
  assert.ok(csv.startsWith('\uFEFF'));
  assert.ok(csv.includes('"\'=HYPERLINK(""http://evil.test"")"'));
});

test('clampApplicantsCount enforces minimum 1 and maximum 20', () => {
  assert.equal(clampApplicantsCount(0), 1);
  assert.equal(clampApplicantsCount(-4), 1);
  assert.equal(clampApplicantsCount(4), 4);
  assert.equal(clampApplicantsCount(30), 20);
});

test('getLocalTodayIso formats local year, month, and day accurately', () => {
  const sample = new Date(2026, 0, 5, 1, 30, 0);
  assert.equal(getLocalTodayIso(sample), '2026-01-05');
});

test('validatePhoneOrWhatsapp accepts Egyptian and international phone numbers', () => {
  assert.equal(validatePhoneOrWhatsapp('01012345678'), true);
  assert.equal(validatePhoneOrWhatsapp('+20 101 234 5678'), true);
  assert.equal(validatePhoneOrWhatsapp('+966501234567'), true);
  assert.equal(validatePhoneOrWhatsapp('12345'), false);
  assert.equal(validatePhoneOrWhatsapp('abc12345678'), false);
});

test('validateFutureOrTodayDate rejects past/impossible calendar dates and accepts today/future dates', () => {
  assert.equal(validateFutureOrTodayDate('2026-12-01', '2026-11-14'), true);
  assert.equal(validateFutureOrTodayDate('2026-11-14', '2026-11-14'), true);
  assert.equal(validateFutureOrTodayDate('2026-11-13', '2026-11-14'), false);
  assert.equal(validateFutureOrTodayDate('2026-02-31', '2026-01-01'), false);
  assert.equal(validateFutureOrTodayDate('2026-13-10', '2026-01-01'), false);
});

test('validateUploadedFile enforces passport (image/PDF) vs personal photo (image only) and max size', () => {
  assert.equal(
    validateUploadedFile({ name: 'passport.pdf', size: 1024 * 500, type: 'application/pdf' }, 'passport').valid,
    true
  );
  assert.equal(
    validateUploadedFile({ name: 'photo.pdf', size: 1024 * 500, type: 'application/pdf' }, 'personal_photo').valid,
    false
  );
  assert.equal(
    validateUploadedFile({ name: 'photo.jpg', size: 1024 * 500, type: 'image/jpeg' }, 'personal_photo').valid,
    true
  );
  assert.equal(
    validateUploadedFile({ name: 'huge.jpg', size: 12 * 1024 * 1024, type: 'image/jpeg' }, 'passport').valid,
    false
  );
});

test('validateVisaApplicationForm requires passport and personal photo without requiring bank statement file upload', () => {
  const dummyFile = {} as File;
  const validForm: VisaApplicationFormData = {
    fullName: 'أحمد محمد محمود',
    phoneNumber: '01098765432',
    nationality: 'مصري',
    currentProfession: 'مهندس معماري',
    expectedTravelDate: '2026-12-20',
    applicantsCount: 2,
    passportDocument: {
      file: dummyFile,
      fileName: 'passport.jpg',
      fileSize: 420000,
      mimeType: 'image/jpeg',
      previewUrl: null,
    },
    personalPhoto: {
      file: dummyFile,
      fileName: 'personal_photo.png',
      fileSize: 280000,
      mimeType: 'image/png',
      previewUrl: null,
    },
    bankStatementStatus: BankStatementStatus.NOT_AVAILABLE_CURRENTLY,
    explanatoryNotes: '',
    dataUsageConsent: true,
  };

  const errors = validateVisaApplicationForm(validForm, '2026-11-14');
  assert.equal(Object.keys(errors).length, 0);

  const missingConsentAndName = validateVisaApplicationForm(
    { ...validForm, fullName: 'أحمد', dataUsageConsent: false },
    '2026-11-14'
  );
  assert.ok(missingConsentAndName.fullName);
  assert.ok(missingConsentAndName.dataUsageConsent);

  const missingBankWhenRequired = validateVisaApplicationForm(
    { ...validForm, bankStatementStatus: '' },
    '2026-11-14',
    { requireBankStatement: true }
  );
  assert.ok(missingBankWhenRequired.bankStatementStatus);

  const validWhenBankHidden = validateVisaApplicationForm(
    { ...validForm, bankStatementStatus: '' },
    '2026-11-14',
    { requireBankStatement: false }
  );
  assert.equal(Object.keys(validWhenBankHidden).length, 0);
});

test('togglePreparationItem and getChecklistSummary track readiness progress cleanly', () => {
  assert.deepEqual(getChecklistSummary([]), {
    totalRequiredCount: 2,
    completedCount: 0,
    isReadyToApply: false,
    progressPercent: 0,
  });

  const step1 = togglePreparationItem([], 'doc-passport');
  assert.deepEqual(step1, ['doc-passport']);
  assert.deepEqual(getChecklistSummary(step1), {
    totalRequiredCount: 2,
    completedCount: 1,
    isReadyToApply: false,
    progressPercent: 50,
  });

  const step2 = togglePreparationItem(step1, 'doc-photo');
  assert.deepEqual(getChecklistSummary(step2), {
    totalRequiredCount: 2,
    completedCount: 2,
    isReadyToApply: true,
    progressPercent: 100,
  });

  const unchecked = togglePreparationItem(step2, 'doc-passport');
  assert.deepEqual(unchecked, ['doc-photo']);
});

test('Make.com WhatsApp confirmation formats exact Arabic message, normalizes phone, enforces HTTPS, and sends only once', async () => {
  assert.equal(normalizeWhatsappRecipientDigits('01060070093'), '201060070093');
  assert.equal(normalizeWhatsappRecipientDigits('+20 106 007 0093'), '201060070093');
  assert.equal(normalizeWhatsappRecipientDigits('00966501234567'), '966501234567');

  assert.equal(validateMakeWebhookUrl('http://hook.eu2.make.com/abc'), null);
  assert.equal(validateMakeWebhookUrl('https://localhost/webhook'), null);
  assert.equal(validateMakeWebhookUrl('https://127.0.0.1/webhook'), null);
  assert.equal(validateMakeWebhookUrl('https://192.168.1.10/webhook'), null);
  assert.ok(validateMakeWebhookUrl('https://hook.eu2.make.com/examplewebhookid'));

  const template = buildOrderWhatsappTemplatePayload({
    id: 'order-uuid-1',
    referenceId: 'NSK-2026-654321',
    fullName: 'محمود أحمد حسن',
    phoneNumber: '01060070093',
    applicantsCount: 2,
    totalAmountEgp: 15800,
  });

  assert.deepEqual(template.templateParameters, [
    'محمود أحمد حسن',
    'NSK-2026-654321',
    '2',
    '15,800',
  ]);
  assert.equal(
    template.renderedMessage,
    [
      'أهلًا محمود أحمد حسن، تم تسجيل طلب التأشيرة السياحية السعودية مع نشكا للسياحة.',
      'رقم الطلب: NSK-2026-654321',
      'عدد المتقدمين: 2',
      'إجمالي الطلب: 15,800 جنيه مصري',
      'سنراجع مستنداتك ونتواصل معك بخصوص الخطوة التالية.',
    ].join('\n')
  );

  // Unconfigured webhook returns failed gracefully without throwing
  const failedResult = await dispatchOrderWhatsappConfirmation(
    {
      id: 'order-uuid-1',
      referenceId: 'NSK-2026-654321',
      fullName: 'محمود أحمد حسن',
      phoneNumber: '01060070093',
      applicantsCount: 1,
      totalAmountEgp: 7900,
    },
    { webhookUrlOverride: '' }
  );
  assert.equal(failedResult.status, 'failed');
  assert.equal(failedResult.attempts, 1);

  // Mocked successful webhook dispatch & subsequent idempotency check
  let networkCallCount = 0;
  const mockFetch = (async () => {
    networkCallCount += 1;
    return new Response('Accepted', { status: 200 });
  }) as typeof fetch;

  const sentResult = await dispatchOrderWhatsappConfirmation(
    {
      id: 'order-uuid-2',
      referenceId: 'NSK-2026-777888',
      fullName: 'سارة علي إبراهيم',
      phoneNumber: '01060070093',
      applicantsCount: 3,
      totalAmountEgp: 23700,
    },
    {
      previousAttempts: 1,
      webhookUrlOverride: 'https://hook.eu2.make.com/mockwebhook',
      fetchImpl: mockFetch,
    }
  );
  assert.equal(sentResult.status, 'sent');
  assert.equal(sentResult.attempts, 2);
  assert.equal(networkCallCount, 1);

  // Repeating dispatch when existingConfirmation.status === 'sent' must NOT call fetch again
  const duplicateGuardResult = await dispatchOrderWhatsappConfirmation(
    {
      id: 'order-uuid-2',
      referenceId: 'NSK-2026-777888',
      fullName: 'سارة علي إبراهيم',
      phoneNumber: '01060070093',
      applicantsCount: 3,
      totalAmountEgp: 23700,
    },
    {
      previousAttempts: 2,
      existingConfirmation: sentResult,
      webhookUrlOverride: 'https://hook.eu2.make.com/mockwebhook',
      fetchImpl: mockFetch,
    }
  );
  assert.equal(duplicateGuardResult.status, 'sent');
  assert.equal(networkCallCount, 1);
});

