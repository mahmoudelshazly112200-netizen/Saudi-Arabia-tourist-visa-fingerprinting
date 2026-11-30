import {
  BankStatementStatus,
  FaqCategory,
  FaqItem,
  JourneyDestinationCardItem,
  StepItem,
  VisaBenefitCardItem,
} from '../types/visa';
import {
  AdminPermissions,
  AdminRole,
  AssignableStaffRole,
  RolePermissionMatrix,
} from '../types/admin';

import heroFeaturedImg from '../assets/images/hero_featured_user.webp';
import heroRiyadhPortraitImg from '../assets/images/hero_riyadh_kingdom_portrait_1794662637800.jpg';
import umrahCourtyardImg from '../assets/images/umrah_custom_user.jpg';
import makkahHaramImg from '../assets/images/makkah_haram_kaaba_1794659155936.jpg';
import madinahMosqueImg from '../assets/images/madinah_prophets_mosque_1794659159543.jpg';
import riyadhSkylineImg from '../assets/images/dest_riyadh_skyline_1794656707534.jpg';
import alulaRocksImg from '../assets/images/dest_alula_maraya_1794656707628.jpg';
import alulaNatureImg from '../assets/images/hero_saudi_tourism_1794656705960.jpg';
import shoppingBoulevardImg from '../assets/images/saudi_shopping_boulevard_1794659161007.jpg';
import jeddahEventsImg from '../assets/images/dest_jeddah_redsea_1794656707699.jpg';
import diriyahHeritageImg from '../assets/images/dest_diriyah_heritage_1794656709969.jpg';
import familyHospitalityImg from '../assets/images/saudi_family_hospitality_1794682805497.jpg';
import riyadhSeasonFestivalImg from '../assets/images/riyadh_season_festival_1794682805164.jpg';

export const GENERATED_IMAGES = {
  heroFeatured: heroFeaturedImg,
  heroRiyadhPortrait: heroRiyadhPortraitImg,
  umrahCourtyard: umrahCourtyardImg,
  makkahHaram: makkahHaramImg,
  madinahMosque: madinahMosqueImg,
  riyadhSkyline: riyadhSkylineImg,
  alulaRocks: alulaRocksImg,
  alulaNature: alulaNatureImg,
  shoppingBoulevard: shoppingBoulevardImg,
  jeddahEvents: jeddahEventsImg,
  diriyahHeritage: diriyahHeritageImg,
  familyHospitality: familyHospitalityImg,
  riyadhSeasonFestival: riyadhSeasonFestivalImg,
} as const;

export const NAV_LINKS = [
  { label: 'الرسوم', href: '/#pricing' },
  { label: 'المستندات', href: '/#documents' },
  { label: 'خطوات التقديم', href: '/#steps' },
  { label: 'الأسئلة الشائعة', href: '/#faq' },
  { label: 'تواصل معنا', href: '/contact' },
] as const;

export const HERO_TRUST_POINTS = [
  { id: 'clarity', iconKey: 'fileCheck', label: 'تدقيق شامل للملف' },
  { id: 'simplicity', iconKey: 'checkCircle', label: 'تقديم منظم وواضح' },
  { id: 'tracking', iconKey: 'clock', label: 'متابعة مستمرة للطلب' },
  { id: 'support', iconKey: 'headset', label: 'دعم استشاري مباشر' },
] as const;

export const WHY_NASHKA_HEADER = {
  title: 'لماذا نشكا؟',
  description: 'نهتم بتفاصيل رحلتك لراحتك واطمئنانك',
} as const;

export const WHY_NASHKA_PROMISE = {
  title: 'مرافقة موثوقة',
  description: 'دقة ملفك ووضوح الإجراءات أولويتنا',
  ctaLabel: 'ابدأ طلب التأشيرة',
} as const;

export const WHY_NASHKA_CARDS = [
  {
    id: 'document-review',
    iconKey: 'fileCheck',
    title: 'مراجعة المستندات',
    description: 'تدقيق أوراقك وتوضيح الملاحظات مبكرًا',
    detail: 'نفحص جواز السفر والصورة الشخصية بدقة قبل التقديم لتفادي أي تأخير',
    featured: false,
  },
  {
    id: 'file-preparation',
    iconKey: 'clipboardList',
    title: 'تجهيز الملف',
    description: 'إعداد ملفك واستكمال متطلبات التأشيرة',
    detail: 'تجهيز نموذج التقديم الإلكتروني والحجوزات المبدئية المطلوبة للملف',
    featured: false,
  },
  {
    id: 'appointment-booking',
    iconKey: 'calendarCheck',
    title: 'حجز الموعد',
    description: 'تنسيق موعد تساهيل وإجراءات البصمة',
    detail: 'ننسّق لك أقرب موعد مناسب لدى مركز تساهيل مع توضيح خطوات الحضور',
    featured: true,
  },
  {
    id: 'medical-insurance',
    iconKey: 'shieldPlus',
    title: 'التأمين الطبي',
    description: 'توفير التأمين الطبي ضمن الخدمة',
    detail: 'إصدار وثيقة التأمين الطبي المعتمدة للسفر وإرفاقها مباشرة ضمن ملفك',
    featured: false,
  },
  {
    id: 'continuous-followup',
    iconKey: 'bellRing',
    title: 'متابعة مستمرة',
    description: 'متابعة طلبك حتى صدور التأشيرة',
    detail: 'تحديثات واضحة لحالة الطلب خطوة بخطوة وحتى استلام التأشيرة',
    featured: false,
  },
] as const;

export const VISA_BENEFIT_CARDS: VisaBenefitCardItem[] = [
  {
    id: 'free-movement',
    numberLabel: '01',
    iconKey: 'mobility',
    title: 'حرية التنقل',
    description: 'التنقل بحرية في جميع مناطق المملكة',
  },
  {
    id: 'perform-umrah',
    numberLabel: '02',
    iconKey: 'umrah',
    title: 'أداء العمرة',
    description: 'إمكانية أداء مناسك العمرة بسهولة',
  },
  {
    id: 'no-medical-tests',
    numberLabel: '03',
    iconKey: 'no-medical',
    title: 'بدون فحوصات',
    description: 'لا يتطلب كشفًا أو فحصًا طبيًا',
  },
  {
    id: 'no-sponsor',
    numberLabel: '04',
    iconKey: 'no-sponsor',
    title: 'بدون كفيل',
    description: 'لا يتطلب كفيلًا أو قريبًا بالسعودية',
  },
  {
    id: 'no-mahram',
    numberLabel: '05',
    iconKey: 'no-mahram',
    title: 'بدون محرم',
    description: 'لا يُشترط وجود محرم للسيدات',
  },
  {
    id: 'all-ages',
    numberLabel: '06',
    iconKey: 'all-ages',
    title: 'جميع الأعمار',
    description: 'متاحة لمختلف الفئات العمرية',
  },
];

export const VISA_SPEC_CARDS = [
  {
    id: 'validity',
    iconKey: 'calendar',
    label: 'صلاحية التأشيرة',
    value: '90 يومًا',
    note: 'فترة صلاحية ممتدة لترتيب موعد سفرك بمرونة',
  },
  {
    id: 'stay-duration',
    iconKey: 'clock',
    label: 'مدة الإقامة',
    value: '90 يومًا',
    note: 'مدة إقامة متاحة للتنقل وزيارة معالم المملكة',
  },
  {
    id: 'entries',
    iconKey: 'logIn',
    label: 'عدد مرات الدخول',
    value: 'مرة واحدة',
    note: 'دخول واحد خلال فترة الصلاحية المعتمدة للتأشيرة',
  },
  {
    id: 'processing-time',
    iconKey: 'timer',
    label: 'مدة الإصدار المعتادة',
    value: '3 أيام عمل',
    note: 'معالجة سريعة بعد استكمال الملف وإجراء البصمة',
  },
] as const;

export const BIOMETRIC_NOTICE_TEXT = 'البصمة الحيوية: يتطلب الحضور الشخصي لتسجيل البصمة';

export const BIOMETRIC_REQUIREMENT_CALLOUT = {
  title: 'البصمة الحيوية',
  description: 'يتطلب الحضور الشخصي لتسجيل البصمة',
} as const;

/**
 * Mandatory Constraint from Section 06:
 * Exact 6 approved inclusions without adding or deleting any item.
 */
export const PACKAGE_INCLUSIONS = [
  'حجز موعد البصمة عبر تساهيل',
  'إصدار وثيقة التأمين الطبي المعتمدة',
  'حجز مبدئي لتذاكر الطيران الدولية',
  'حجز مبدئي للإقامة بأحد الفنادق',
  'مراجعة شاملة لكافة مستندات طلبك',
  'متابعة مستمرة حتى صدور التأشيرة',
] as const;

export const JOURNEY_DESTINATIONS: JourneyDestinationCardItem[] = [
  {
    id: 'dest-riyadh',
    city: 'الرياض',
    landmark: 'الحداثة والحياة العصرية',
    imageUrl: GENERATED_IMAGES.riyadhSkyline,
  },
  {
    id: 'dest-jeddah',
    city: 'جدة',
    landmark: 'سحر البحر الأحمر',
    imageUrl: GENERATED_IMAGES.jeddahEvents,
  },
  {
    id: 'dest-alula',
    city: 'العلا',
    landmark: 'وجهة الطبيعة والتراث',
    imageUrl: GENERATED_IMAGES.alulaRocks,
  },
  {
    id: 'dest-makkah',
    city: 'مكة المكرمة',
    landmark: 'المسجد الحرام',
    imageUrl: GENERATED_IMAGES.makkahHaram,
  },
  {
    id: 'dest-madinah',
    city: 'المدينة المنورة',
    landmark: 'المسجد النبوي الشريف',
    imageUrl: GENERATED_IMAGES.madinahMosque,
  },
];

export const ALL_DESTINATIONS_GUIDE: JourneyDestinationCardItem[] = [
  ...JOURNEY_DESTINATIONS,
  {
    id: 'dest-diriyah',
    city: 'الدرعية التاريخية',
    landmark: 'حي الطريف والتراث السعودي',
    imageUrl: GENERATED_IMAGES.diriyahHeritage,
  },
];

export const REQUIRED_DOCUMENTS_CARDS = [
  {
    id: 'doc-passport',
    iconKey: 'passport',
    title: 'جواز السفر',
    description: 'ساري ستة أشهر على الأقل',
    timingLabel: 'عند بدء التقديم',
    isBiometricOnly: false,
  },
  {
    id: 'doc-photo',
    iconKey: 'photo',
    title: 'صورة شخصية',
    description: 'حديثة بمقاس 4×6 سم واضحة',
    timingLabel: 'عند بدء التقديم',
    isBiometricOnly: false,
  },
  {
    id: 'doc-bank',
    iconKey: 'bank',
    title: 'كشف حساب',
    description: 'برصيد يبدأ من 50,000 جنيه',
    timingLabel: 'أثناء إجراء البصمة',
    isBiometricOnly: true,
  },
] as const;

export const DOCUMENTS_EXPLANATORY_NOTE =
  'كشف الحساب البنكي يُطلب فقط أثناء إجراء البصمة، وليس ضمن مستندات بدء التقديم';

export const APPLICATION_STEPS: StepItem[] = [
  {
    stepNumber: '01',
    title: 'طلب إنجاز',
    description: 'مراجعة المستندات وتقديم الطلب إلكترونيًا',
  },
  {
    stepNumber: '02',
    title: 'حجز البصمة',
    description: 'تنسيق موعد البصمة لدى تساهيل',
  },
  {
    stepNumber: '03',
    title: 'التأمين الطبي',
    description: 'إصدار وثيقة التأمين الطبي المعتمدة',
  },
  {
    stepNumber: '04',
    title: 'متابعة التأشيرة',
    description: 'متابعة الطلب حتى صدور التأشيرة',
  },
];

export const BANK_STATEMENT_OPTIONS: {
  value: BankStatementStatus;
  labelAr: string;
  descriptionAr: string;
}[] = [
  {
    value: BankStatementStatus.AVAILABLE_IF_REQUESTED,
    labelAr: 'متوفر وجاهز لموعد تساهيل',
    descriptionAr:
      'لديّ كشف حساب بنكي برصيد لا يقل عن 50,000 جنيه مصري، وسأقدمه لاحقاً أثناء موعد البصمة فقط',
  },
  {
    value: BankStatementStatus.NOT_AVAILABLE_CURRENTLY,
    labelAr: 'أجهّزه قبل موعد البصمة',
    descriptionAr:
      'سأبدأ الملف الآن بجواز السفر والصورة الشخصية فقط، وسأجهز كشف الحساب قبل موعد البصمة في تساهيل',
  },
  {
    value: BankStatementStatus.NEED_CONSULTATION,
    labelAr: 'أحتاج إلى استشارة من نشكا',
    descriptionAr:
      'أرغب في استشارة فريق نشكا حول بدائل وتفاصيل كشف الحساب المطلوب عند موعد البصمة',
  },
];

export const FAQ_CATEGORIES: { value: FaqCategory; label: string }[] = [
  { value: 'all', label: 'جميع الأسئلة' },
  { value: 'cost_fees', label: 'التكلفة والرسوم' },
  { value: 'documents_biometrics', label: 'المستندات والبصمة' },
  { value: 'processing_rules', label: 'المدة والضوابط' },
  { value: 'application_tracking', label: 'التقديم والمتابعة' },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'cost_fees',
    question: 'كم تبلغ تكلفة خدمة التأشيرة السياحية؟',
    answer:
      'تبلغ التكلفة الإجمالية 7,900 جنيه للفرد الواحد، وتشمل:\n- حجز موعد البصمة عبر تساهيل\n- إصدار وثيقة التأمين الطبي المعتمدة\n- حجوزات مبدئية للطيران والإقامة الفندقية\n- مراجعة شاملة لجميع مستندات الطلب\n- المتابعة المستمرة حتى صدور التأشيرة\nلا تشمل التكلفة تذاكر السفر أو الإقامة الفعلية',
  },
  {
    id: 'faq-2',
    category: 'documents_biometrics',
    question: 'ما هي المستندات المطلوبة لبدء الطلب؟',
    answer:
      '- صورة جواز سفر ساري لمدة 6 أشهر على الأقل\n- صورة شخصية حديثة بمقاس 4×6 سم',
  },
  {
    id: 'faq-3',
    category: 'documents_biometrics',
    question: 'هل كشف الحساب البنكي مطلوب عند بدء التقديم؟',
    answer:
      'لا، لا يُطلب كشف الحساب عند بدء التقديم، وإنما يُطلب أثناء إجراء البصمة في مركز تساهيل، برصيد يبدأ من 50,000 جنيه',
  },
  {
    id: 'faq-4',
    category: 'processing_rules',
    question: 'كم تستغرق مدة معالجة واستخراج التأشيرة؟',
    answer:
      'تختلف مدة المعالجة وفقًا لإجراءات الجهات المختصة، ولا يمكن ضمان موعد محدد لصدور التأشيرة',
  },
  {
    id: 'faq-5',
    category: 'documents_biometrics',
    question: 'هل يشترط الذهاب إلى مركز تساهيل شخصيًا؟',
    answer:
      'نعم، يشترط الحضور الشخصي لمركز تساهيل لتسجيل البصمة الحيوية واستكمال الإجراءات المطلوبة',
  },
  {
    id: 'faq-6',
    category: 'processing_rules',
    question: 'هل قبول التأشيرة مضمون 100%؟',
    answer:
      'لا، قرار إصدار التأشيرة يخضع لتقييم الجهات المختصة بالمملكة، ولا يمكن ضمان الموافقة',
  },
  {
    id: 'faq-7',
    category: 'processing_rules',
    question: 'هل تسمح التأشيرة السياحية بأداء مناسك العمرة؟',
    answer:
      'نعم، تسمح التأشيرة السياحية بأداء مناسك العمرة، وفقًا للضوابط والتعليمات المعمول بها',
  },
  {
    id: 'faq-8',
    category: 'cost_fees',
    question: 'هل توجد أي رسوم أو مصاريف إضافية غير معلنة؟',
    answer:
      'التكلفة الموضحة تشمل الخدمات المذكورة، ولا تشمل تذاكر السفر أو الإقامة الفعلية أو أي رسوم إضافية قد تفرضها الجهات المختصة',
  },
  {
    id: 'faq-9',
    category: 'application_tracking',
    question: 'كيف أبدأ في تقديم طلب التأشيرة الآن؟',
    answer:
      'يمكنك بدء الطلب بالتواصل معنا وإرسال صورة جواز السفر والصورة الشخصية لمراجعة المستندات واستكمال الإجراءات',
  },
  {
    id: 'faq-10',
    category: 'processing_rules',
    question: 'ما هي السياسة المتبعة في حال تعذر صدور التأشيرة؟',
    answer:
      'تخضع الرسوم وسياسة الاسترداد لطبيعة الخدمات المنفذة والرسوم المدفوعة للجهات ومقدمي الخدمات، ويتم توضيح الشروط قبل بدء الإجراءات',
  },
];

export const ADMIN_ROLE_LABELS_AR: Record<AdminRole, string> = {
  [AdminRole.SUPER_ADMIN]: 'المدير العام',
  [AdminRole.VISA_OPERATIONS_MANAGER]: 'مدير عمليات التأشيرات',
  [AdminRole.DOCUMENT_REVIEWER]: 'مراجع المستندات',
  [AdminRole.CUSTOMER_SUPPORT]: 'مسؤول خدمة العملاء',
};

export const ASSIGNABLE_ROLE_OPTIONS: { value: AssignableStaffRole; labelAr: string }[] = [
  {
    value: AdminRole.VISA_OPERATIONS_MANAGER,
    labelAr: ADMIN_ROLE_LABELS_AR[AdminRole.VISA_OPERATIONS_MANAGER],
  },
  {
    value: AdminRole.DOCUMENT_REVIEWER,
    labelAr: ADMIN_ROLE_LABELS_AR[AdminRole.DOCUMENT_REVIEWER],
  },
  {
    value: AdminRole.CUSTOMER_SUPPORT,
    labelAr: ADMIN_ROLE_LABELS_AR[AdminRole.CUSTOMER_SUPPORT],
  },
];

export const ADMIN_ROLES_MATRIX: RolePermissionMatrix[] = [
  {
    role: AdminRole.SUPER_ADMIN,
    titleAr: ADMIN_ROLE_LABELS_AR[AdminRole.SUPER_ADMIN],
    titleEn: 'Super Admin',
    descriptionAr: 'صلاحيات كاملة لإدارة النظام، الموظفين، الأدوار، الطلبات، العملاء، وسجلات النشاط',
    permissions: {
      viewApplications: true,
      updateApplicationStatus: true,
      reviewDocuments: true,
      manageCustomers: true,
      managePayments: true,
      manageUsersAndRoles: true,
    },
  },
  {
    role: AdminRole.VISA_OPERATIONS_MANAGER,
    titleAr: ADMIN_ROLE_LABELS_AR[AdminRole.VISA_OPERATIONS_MANAGER],
    titleEn: 'Visa Operations Manager',
    descriptionAr: 'إدارة دورة حياة طلبات التأشيرات، تحديث الحالات، واعتماد الملفات الجاهزة للمعالجة',
    permissions: {
      viewApplications: true,
      updateApplicationStatus: true,
      reviewDocuments: true,
      manageCustomers: true,
      managePayments: true,
      manageUsersAndRoles: false,
    },
  },
  {
    role: AdminRole.DOCUMENT_REVIEWER,
    titleAr: ADMIN_ROLE_LABELS_AR[AdminRole.DOCUMENT_REVIEWER],
    titleEn: 'Document Reviewer',
    descriptionAr: 'فحص وضوح وصلاحية جوازات السفر والصور الشخصية المرفوعة وطلب الاستبدال عند الحاجة',
    permissions: {
      viewApplications: true,
      updateApplicationStatus: false,
      reviewDocuments: true,
      manageCustomers: false,
      managePayments: false,
      manageUsersAndRoles: false,
    },
  },
  {
    role: AdminRole.CUSTOMER_SUPPORT,
    titleAr: ADMIN_ROLE_LABELS_AR[AdminRole.CUSTOMER_SUPPORT],
    titleEn: 'Customer Support',
    descriptionAr: 'متابعة استفسارات العملاء والاطلاع على حالة الطلبات والملاحظات التوضيحية',
    permissions: {
      viewApplications: true,
      updateApplicationStatus: false,
      reviewDocuments: false,
      manageCustomers: true,
      managePayments: false,
      manageUsersAndRoles: false,
    },
  },
];

export const EMPTY_ADMIN_PERMISSIONS: AdminPermissions = {
  viewApplications: false,
  updateApplicationStatus: false,
  reviewDocuments: false,
  manageCustomers: false,
  managePayments: false,
  manageUsersAndRoles: false,
};

export function getPermissionsForRole(role: AdminRole | null | undefined): AdminPermissions {
  if (!role) return EMPTY_ADMIN_PERMISSIONS;
  const matched = ADMIN_ROLES_MATRIX.find((item) => item.role === role);
  return matched ? matched.permissions : EMPTY_ADMIN_PERMISSIONS;
}
