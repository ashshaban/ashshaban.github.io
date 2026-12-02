/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Copy,
  Check,
  Share2,
  Linkedin,
  Facebook,
  ArrowUpRight,
  Mail,
  Phone,
  Building2,
  Globe,
  MapPin,
  ExternalLink,
  Workflow,
  Bot,
  FileSearch,
  BarChart3,
  Layers,
  RotateCcw,
  QrCode,
  UserPlus,
  UserCheck,
  Scan,
  Sun,
  Moon,
  CalendarCheck,
  Send,
  X,
  Download,
  LucideIcon,
} from 'lucide-react';

// ============================================================================
// CLEAN VECTOR WHATSAPP ICON
// ============================================================================

function WhatsAppIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.456 5.711 1.457h.004c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

// ============================================================================
// TYPES
// ============================================================================

export type Language = 'ar' | 'en';
export type SurfaceTheme = 'light' | 'dark';
export type ModuleId = 'workflows' | 'agents' | 'knowledge' | 'analytics' | 'integration';
export type QrMode = 'url' | 'vcard';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export interface NisronixModuleItem {
  id: ModuleId;
  code: string;
  tag: string;
  icon: LucideIcon;
  image: string;
  ar: {
    tab: string;
    title: string;
    summary: string;
    deliverables: string[];
    outcome: string;
  };
  en: {
    tab: string;
    title: string;
    summary: string;
    deliverables: string[];
    outcome: string;
  };
}

// ============================================================================
// NISRONIX ASSETS & OFFICIAL CONTACT DATA
// ============================================================================

const ASSETS = {
  avatar: './assets/aistudio/mohamed_shaban_avatar.jpg',
  logoLight: './assets/aistudio/nisronix_logo_light.png',
  logoDark: './assets/aistudio/nisronix_logo_dark.png',
};

const CONTACT = {
  primaryPhone: '01121891913',
  primaryWhatsapp: '201121891913',
  secondaryPhone: '01100097686',
  secondaryWhatsapp: '201100097686',
  personalEmail: 'm.shaban@nesronix.com',
  personalSite: 'msalatmani.org',
  linkedinHandle: 'msalatmani',
  linkedinUrl: 'https://www.linkedin.com/in/msalatmani',
  companyEmail: 'info@nesronix.com',
  website: 'nesronix.com',
  companySocials: {
    linkedin: 'https://www.linkedin.com/company/nisronix/',
    facebook: 'https://www.facebook.com/nisronix',
  },
  mapsQuery: 'Ali El-Din Commercial Center 6th of October Giza Egypt',
};

const MODULES: NisronixModuleItem[] = [
  {
    id: 'workflows',
    code: 'M-01',
    tag: 'Workflows',
    icon: Workflow,
    image: './assets/images/nx_m01_workflows.jpg',
    ar: {
      tab: 'الأتمتة',
      title: 'أتمتة المبيعات والـ CRM',
      summary: 'نربط الواتساب والفورمز بالـ CRM عشان كل Lead يدخل مساره أوتوماتيك من غير شغل يدوي',
      deliverables: ['توجيه تلقائي للـ Leads', 'متابعات أوتوماتيك', 'ربط واتساب بالـ CRM'],
      outcome: 'ولا عميل يضيع، وصفقات تقفل أسرع',
    },
    en: {
      tab: 'Workflows',
      title: 'Sales & CRM automation',
      summary: 'Plug WhatsApp and web forms straight into your CRM so leads move without manual data entry',
      deliverables: ['Auto lead routing', 'Timed follow-ups', 'WhatsApp to CRM'],
      outcome: 'Zero dropped leads, faster deal close',
    },
  },
  {
    id: 'agents',
    code: 'M-02',
    tag: 'AI Agents',
    icon: Bot,
    image: './assets/images/nx_m02_agents.jpg',
    ar: {
      tab: 'الوكلاء',
      title: 'AI Agents لخدمة العملاء والمبيعات',
      summary: 'مساعد ذكي يرد على عملاءك عربي وإنجليزي 24/7، يأهل الـ Lead، ويحجز المواعيد لوحده',
      deliverables: ['عربي وإنجليزي', 'تأهيل قبل المبيعات', 'حجز مواعيد 24/7'],
      outcome: 'رد فوري طول اليوم ووقت أقل على الفريق',
    },
    en: {
      tab: 'AI Agents',
      title: 'Support & sales AI agents',
      summary: '24/7 bilingual agents on WhatsApp and web that answer questions, qualify leads, and book calls',
      deliverables: ['Arabic & English', 'Lead qualification', '24/7 booking'],
      outcome: 'Instant replies without growing headcount',
    },
  },
  {
    id: 'knowledge',
    code: 'M-03',
    tag: 'Knowledge',
    icon: FileSearch,
    image: './assets/images/nx_m03_knowledge.jpg',
    ar: {
      tab: 'المعرفة',
      title: 'بحث ذكي في ملفات وعقود الشركة',
      summary: 'حوّل العقود، السياسات، وملفات الـ PDF لمساعد داخلي يجيب لك المعلومة بالمصدر في ثواني',
      deliverables: ['عقود وسياسات', 'إجابات بالمصدر', 'صلاحيات لكل تيم'],
      outcome: 'تلاقي أي معلومة في ثواني وبياناتك مقفولة عليك',
    },
    en: {
      tab: 'Knowledge',
      title: 'Company docs & knowledge AI',
      summary: 'Turn contracts, SOPs, and PDFs into a private internal search assistant that cites exact sources',
      deliverables: ['Contracts & SOPs', 'Cited answers', 'Team permissions'],
      outcome: 'Answers in seconds, data stays in-house',
    },
  },
  {
    id: 'analytics',
    code: 'M-04',
    tag: 'Analytics',
    icon: BarChart3,
    image: './assets/images/nx_m04_analytics.jpg',
    ar: {
      tab: 'التحليلات',
      title: 'Dashboards وتحليل أرقام التشغيل',
      summary: 'نجمع أرقام المبيعات والتشغيل والتكاليف في شاشة واحدة واضحة وتنبيهات أسبوعية للإدارة',
      deliverables: ['توحيد الشيتات والـ DB', 'تنبيهات KPIs', 'تقرير أسبوعي أوتوماتيك'],
      outcome: 'قرارات سريعة على أرقام حقيقية قدامك',
    },
    en: {
      tab: 'Analytics',
      title: 'Live dashboards & BI',
      summary: 'Pull sales, ops, and cost numbers out of messy sheets into one clear executive view',
      deliverables: ['Sheets & DB sync', 'Live KPI alerts', 'Weekly digest'],
      outcome: 'Decisions backed by live numbers, not guesswork',
    },
  },
  {
    id: 'integration',
    code: 'M-05',
    tag: 'Integration',
    icon: Layers,
    image: './assets/images/nx_m05_integration.jpg',
    ar: {
      tab: 'التكامل',
      title: 'دمج الـ AI جوه سيستم شركتك الحالي',
      summary: 'نضيف AI Copilots وربط APIs فوق الـ ERP أو الـ CRM اللي شغال بيه دلوقتي من غير ما تهدّه',
      deliverables: ['ربط APIs مع ERP/CRM', 'Copilot جوه السيستم', 'تطوير من غير توقف'],
      outcome: 'شغلك يتطور على نفس البنية من غير إعادة بناء',
    },
    en: {
      tab: 'Integration',
      title: 'AI layer for existing systems',
      summary: 'Add AI copilots and clean API bridges on top of your current ERP or CRM with zero downtime',
      deliverables: ['ERP & CRM APIs', 'In-app copilots', 'Zero downtime'],
      outcome: 'Upgrade what works instead of starting over',
    },
  },
];

// ============================================================================
// SPATIAL AMBIENT BACKDROP (OPTICAL REFRACTION LAYER)
// ============================================================================

function SpatialAmbientBackdrop({ isDark }: { isDark: boolean }) {
  return (
    <div
      className={`fixed inset-0 pointer-events-none overflow-hidden z-0 transition-colors duration-500 ${
        isDark ? 'bg-[#090B12] nx-grid-dark' : 'bg-[#ECEFF6] nx-grid-light'
      }`}
      aria-hidden="true"
    >
      {/* Chromatic Ambient Orbs */}
      <div
        className={`nx-orb-float-slow absolute -top-28 -right-20 w-[440px] h-[440px] rounded-full blur-[95px] ${
          isDark ? 'opacity-35' : 'opacity-45'
        }`}
        style={{
          background: 'radial-gradient(circle, rgba(29,94,235,0.65) 0%, rgba(29,94,235,0) 70%)',
        }}
      />
      <div
        className={`nx-orb-float-reverse absolute top-1/3 -left-24 w-[380px] h-[380px] rounded-full blur-[95px] ${
          isDark ? 'opacity-28' : 'opacity-40'
        }`}
        style={{
          background: 'radial-gradient(circle, rgba(56,189,248,0.65) 0%, rgba(56,189,248,0) 70%)',
        }}
      />
      <div
        className={`nx-orb-float-slow absolute -bottom-24 right-1/4 w-[420px] h-[420px] rounded-full blur-[95px] ${
          isDark ? 'opacity-25' : 'opacity-35'
        }`}
        style={{
          background: 'radial-gradient(circle, rgba(99,102,241,0.5) 0%, rgba(99,102,241,0) 70%)',
        }}
      />

      {/* Drifting Blurred Geometric Mirror Squares for Optical Glass Refraction */}
      <div
        className={`nx-square-drift absolute top-[12%] left-[8%] sm:left-[18%] w-36 h-36 rounded-3xl blur-[18px] ${
          isDark
            ? 'bg-gradient-to-br from-[#1D5EEB]/40 to-[#38BDF8]/20 border border-white/10'
            : 'bg-gradient-to-br from-[#1D5EEB]/30 to-[#38BDF8]/25 border border-white/60'
        }`}
        style={{ '--nx-rot': '14deg' } as React.CSSProperties}
      />
      <div
        className={`nx-square-drift absolute top-[46%] right-[6%] sm:right-[16%] w-44 h-44 rounded-[30px] blur-[22px] ${
          isDark
            ? 'bg-gradient-to-tr from-[#38BDF8]/30 to-[#6366F1]/25 border border-white/10'
            : 'bg-gradient-to-tr from-[#38BDF8]/35 to-[#1D5EEB]/22 border border-white/70'
        }`}
        style={{ '--nx-rot': '-18deg', animationDelay: '-6s' } as React.CSSProperties}
      />
      <div
        className={`nx-square-drift absolute bottom-[14%] left-[12%] sm:left-[24%] w-32 h-32 rounded-2xl blur-[16px] ${
          isDark
            ? 'bg-gradient-to-br from-[#60A5FA]/30 to-[#1D5EEB]/20 border border-white/10'
            : 'bg-gradient-to-br from-[#1D5EEB]/26 to-[#93C5FD]/35 border border-white/70'
        }`}
        style={{ '--nx-rot': '24deg', animationDelay: '-11s' } as React.CSSProperties}
      />
    </div>
  );
}

// ============================================================================
// REAL ISO-COMPLIANT SCANNABLE QR CODE (REED-SOLOMON LEVEL H)
// ============================================================================

function ScannableBrandedQrCode({
  value,
  logoUrl,
  size = 208,
  isDark,
}: {
  value: string;
  logoUrl: string;
  size?: number;
  isDark: boolean;
}) {
  return (
    <div
      className={`p-2.5 rounded-[26px] inline-flex items-center justify-center ${
        isDark ? 'mirror-subtile-dark' : 'mirror-subtile-light'
      }`}
    >
      <div className="relative inline-flex items-center justify-center rounded-2xl bg-white p-4 shadow-md border border-slate-200/80">
        <QRCodeSVG
          value={value}
          size={size}
          bgColor="#FFFFFF"
          fgColor="#0F172A"
          level="H"
          marginSize={1}
          imageSettings={{
            src: logoUrl,
            height: 44,
            width: 44,
            excavate: true,
          }}
        />
      </div>
    </div>
  );
}

// ============================================================================
// SPATIAL TOP BRAND MARK
// ============================================================================

function NisronixBrandBadge({ isAr, isDark }: { isAr: boolean; isDark: boolean }) {
  return (
    <div className="inline-flex items-center gap-2.5">
      <div className="w-9 h-9 rounded-xl bg-white border border-slate-200 shadow-xs flex items-center justify-center p-1.5 shrink-0">
        <img
          src={ASSETS.logoDark}
          alt="Nisronix"
          referrerPolicy="no-referrer"
          className="w-full h-full object-contain"
        />
      </div>
      <div className="flex flex-col leading-none text-start">
        <span
          dir="ltr"
          className={`text-[14px] font-extrabold tracking-tight ${
            isDark ? 'text-white' : 'text-[#0F172A]'
          }`}
        >
          Nisronix
        </span>
        <span
          className={`text-[10.5px] font-semibold mt-0.5 ${
            isDark ? 'text-[#60A5FA]' : 'text-[#1D5EEB]'
          }`}
        >
          {isAr ? 'أنظمة ذكية و AI' : 'Smart Systems & AI'}
        </span>
      </div>
    </div>
  );
}

// ============================================================================
// MAIN SPATIAL MIRROR-GLASS EXECUTIVE DIGITAL BUSINESS CARD
// ============================================================================

export default function App() {
  const [lang, setLang] = useState<Language>('ar');
  const isAr = lang === 'ar';

  const [theme, setTheme] = useState<SurfaceTheme>('light');
  const isDark = theme === 'dark';

  useEffect(() => {
    document.body.style.backgroundColor = isDark ? '#090B12' : '#ECEFF6';
  }, [isDark]);

  // PWA Install Prompt Capture
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [qrMode, setQrMode] = useState<QrMode>('url');
  const [selectedModuleId, setSelectedModuleId] = useState<ModuleId>('workflows');

  // Smart Inquiry Drawer State
  const [isInquiryOpen, setIsInquiryOpen] = useState<boolean>(false);
  const [inquiryModuleId, setInquiryModuleId] = useState<ModuleId>('workflows');
  const [inquiryPhoneKey, setInquiryPhoneKey] = useState<'primary' | 'secondary'>('primary');
  const [clientName, setClientName] = useState<string>('');
  const [clientCompany, setClientCompany] = useState<string>('');
  const [clientNote, setClientNote] = useState<string>('');

  const [avatarError, setAvatarError] = useState<boolean>(false);
  const [toast, setToast] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Standard vCard 3.0 payload with both phone numbers & both websites
  const vcardPayload = useMemo(() => {
    return [
      'BEGIN:VCARD',
      'VERSION:3.0',
      'N:Shaban;Mohamed;;Eng.;',
      'FN:Eng. Mohamed Shaban',
      'ORG:Nisronix',
      'TITLE:CEO',
      `TEL;TYPE=CELL,VOICE,PREF:+20${CONTACT.primaryPhone.replace(/^0/, '')}`,
      `TEL;TYPE=WORK,CELL,VOICE:+20${CONTACT.secondaryPhone.replace(/^0/, '')}`,
      `EMAIL;TYPE=PREF,WORK,INTERNET:${CONTACT.personalEmail}`,
      `EMAIL;TYPE=WORK,INTERNET:${CONTACT.companyEmail}`,
      `URL:https://${CONTACT.website}`,
      `URL:https://${CONTACT.personalSite}`,
      'ADR;TYPE=WORK:;;Ali El-Din Center, 6th of October;Giza;;;Egypt',
      'END:VCARD',
    ].join('\n');
  }, []);

  const qrValue = useMemo(() => {
    if (qrMode === 'vcard') {
      return vcardPayload;
    }
    if (typeof window !== 'undefined' && window.location.href) {
      return window.location.href;
    }
    return `https://${CONTACT.website}`;
  }, [qrMode, vcardPayload]);

  // Modern startup-mix bilingual copy
  const t = useMemo(
    () =>
      isAr
        ? {
            name: 'م. محمد شعبان',
            title: 'CEO',
            companySub: 'مؤسس نسرونكس · Nisronix',
            slogan: 'نصمم أنظمة ذكاء اصطناعي وأتمتة تشتغل مع فريقك كل يوم',
            flipBtn: 'QR Pass',
            backBtn: 'رجوع',
            saveContact: 'حفظ الرقم',
            whatsapp: 'واتساب',
            bookCall: 'احجز مكالمة',
            share: 'مشاركة',
            installApp: 'تثبيت الكارت',
            address: 'مركز علي الدين، 6 أكتوبر، الجيزة',
            officialPagesLabel: 'صفحات نسرونكس',
            modulesHeader: 'بنبني إيه في نسرونكس',
            outcomeLabel: 'النتيجة:',
            requestModuleCta: 'اطلب الموديول / احجز مكالمة سريعة',
            qrModeUrl: 'رابط الكارت',
            qrModeVcard: 'حفظ مباشر vCard',
            qrHint: 'وجّه كاميرا الموبايل للمسح المباشر',
            copyLink: 'نسخ الرابط',
            footerGroup: 'Nisronix · نسرونكس للأنظمة الذكية',
            copiedMsg: 'تم النسخ',
            vcfSavedMsg: 'تم تحميل جهة الاتصال',
            emailLabel: 'الإيميل',
            phone1Label: 'موبايل 1',
            phone2Label: 'موبايل 2',
            websiteLabel: 'الموقع',
            pillModules: '5 وحدات ذكية',
            pillAgents: 'تشغيل 24/7',
            drawerTitle: 'اطلب موديول أو احجز مكالمة',
            drawerSub: 'اختر الخدمة واكتب بياناتك وهنجهز رسالة منظمة تدخل في الموضوع فوراً',
            pickModuleLabel: 'الخدمة المطلوبة',
            namePlaceholder: 'اسمك (مثال: أحمد طارق)',
            companyPlaceholder: 'اسم الشركة أو النشاط',
            notePlaceholder: 'تفاصيل مختصرة عن احتياجك (اختياري)',
            waLineLabel: 'رقم الواتساب المستلم',
            sendViaWa: 'إرسال عبر واتساب',
            sendViaEmail: 'إرسال بالإيميل',
          }
        : {
            name: 'Eng. Mohamed Shaban',
            title: 'CEO',
            companySub: 'Founder at Nisronix',
            slogan: 'We design AI systems and automations your team actually uses',
            flipBtn: 'QR Pass',
            backBtn: 'Back',
            saveContact: 'Save contact',
            whatsapp: 'WhatsApp',
            bookCall: 'Book call',
            share: 'Share',
            installApp: 'Install app',
            address: 'Ali El-Din Center, 6th of October, Giza',
            officialPagesLabel: 'Nisronix channels',
            modulesHeader: 'What we build',
            outcomeLabel: 'Result:',
            requestModuleCta: 'Request this module / Book a call',
            qrModeUrl: 'Card link',
            qrModeVcard: 'vCard',
            qrHint: 'Point your phone camera to scan',
            copyLink: 'Copy link',
            footerGroup: 'Nisronix · Smart Systems & AI',
            copiedMsg: 'Copied',
            vcfSavedMsg: 'Contact downloaded',
            emailLabel: 'Email',
            phone1Label: 'Mobile 1',
            phone2Label: 'Mobile 2',
            websiteLabel: 'Website',
            pillModules: '5 AI Modules',
            pillAgents: '24/7 Agents',
            drawerTitle: 'Request a module or book a call',
            drawerSub: 'Pick a module and add your details to send a clean brief right away',
            pickModuleLabel: 'Select module',
            namePlaceholder: 'Your name',
            companyPlaceholder: 'Company or project name',
            notePlaceholder: 'Quick note on what you want to automate (optional)',
            waLineLabel: 'WhatsApp line',
            sendViaWa: 'Send via WhatsApp',
            sendViaEmail: 'Send via Email',
          },
    [isAr]
  );

  const handleFlipToggle = (targetState: boolean) => {
    setIsFlipped(targetState);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const triggerToast = (message: string) => {
    setToast(message);
    window.clearTimeout((window as unknown as { __nxTimer?: number }).__nxTimer);
    (window as unknown as { __nxTimer?: number }).__nxTimer = window.setTimeout(() => {
      setToast(null);
    }, 2000);
  };

  const handleCopy = async (value: string, id: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      triggerToast(t.copiedMsg);
      setTimeout(() => setCopiedId(null), 1600);
    } catch {
      triggerToast(value);
    }
  };

  const handleSaveVcf = () => {
    const blob = new Blob([vcardPayload.replace(/\n/g, '\r\n')], {
      type: 'text/vcard;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'Eng_Mohamed_Shaban_Nisronix.vcf');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    triggerToast(t.vcfSavedMsg);
  };

  const handleShare = async () => {
    const shareData = {
      title: `${t.name} | CEO — Nisronix`,
      text: `${t.name} | ${t.companySub}`,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // Fallback to copy
      }
    }
    handleCopy(window.location.href, 'share-url');
  };

  const handleInstallPwa = async () => {
    if (!installPrompt) return;
    await installPrompt.prompt();
    const res = await installPrompt.userChoice;
    if (res.outcome === 'accepted') {
      setInstallPrompt(null);
    }
  };

  const openInquiryForModule = (modId: ModuleId) => {
    setInquiryModuleId(modId);
    setIsInquiryOpen(true);
  };

  const buildBriefText = () => {
    const mod = MODULES.find((m) => m.id === inquiryModuleId) || MODULES[0];
    const modTitle = isAr ? `${mod.code} — ${mod.ar.title}` : `${mod.code} — ${mod.en.title}`;
    const sender = clientName.trim() || (isAr ? 'عميل جديد' : 'New client');
    const org = clientCompany.trim();
    const note = clientNote.trim();

    if (isAr) {
      return [
        `أهلاً م. محمد، بتواصل معاك عبر كارت Nisronix`,
        `الاسم: ${sender}${org ? ` (${org})` : ''}`,
        `الخدمة المطلوبة: ${modTitle}`,
        note ? `التفاصيل: ${note}` : `عايزين نرتب مكالمة سريعة لمناقشة التنفيذ`,
      ].join('\n');
    }
    return [
      `Hi Eng. Mohamed, reaching out via your Nisronix card`,
      `Name: ${sender}${org ? ` (${org})` : ''}`,
      `Module: ${modTitle}`,
      note ? `Notes: ${note}` : `Let's schedule a quick call to discuss next steps`,
    ].join('\n');
  };

  const handleSendInquiryWhatsApp = () => {
    const phone =
      inquiryPhoneKey === 'primary' ? CONTACT.primaryWhatsapp : CONTACT.secondaryWhatsapp;
    const text = buildBriefText();
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
    setIsInquiryOpen(false);
  };

  const handleSendInquiryEmail = () => {
    const mod = MODULES.find((m) => m.id === inquiryModuleId) || MODULES[0];
    const subject = isAr
      ? `طلب تنفيذ ${mod.code}: ${mod.ar.title}`
      : `Inquiry for ${mod.code}: ${mod.en.title}`;
    const body = buildBriefText();
    window.location.href = `mailto:${CONTACT.personalEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setIsInquiryOpen(false);
  };

  const selectedModule = useMemo(
    () => MODULES.find((m) => m.id === selectedModuleId) || MODULES[0],
    [selectedModuleId]
  );

  const moduleCopy = isAr ? selectedModule.ar : selectedModule.en;
  const SelectedIcon = selectedModule.icon;

  const primaryWaUrl = `https://wa.me/${CONTACT.primaryWhatsapp}?text=${encodeURIComponent(
    isAr
      ? 'أهلاً م. محمد، بتواصل معاك من كارت نسرونكس الرقمي'
      : 'Hi Eng. Mohamed, reaching out from your Nisronix digital card'
  )}`;

  const secondaryWaUrl = `https://wa.me/${CONTACT.secondaryWhatsapp}?text=${encodeURIComponent(
    isAr
      ? 'أهلاً م. محمد، بتواصل معاك من كارت نسرونكس الرقمي'
      : 'Hi Eng. Mohamed, reaching out from your Nisronix digital card'
  )}`;

  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    CONTACT.mapsQuery
  )}`;

  const subtileClass = isDark
    ? 'mirror-subtile-dark surface-specular-dark'
    : 'mirror-subtile-light surface-specular';

  const cardSurfaceClass = isDark ? 'mirror-glass-dark' : 'mirror-glass';

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className={`relative min-h-screen w-full py-4 sm:py-8 px-3 sm:px-4 pb-8 flex flex-col items-center justify-start overflow-x-clip transition-colors duration-500 ${
        isDark ? 'text-white' : 'text-[#0F172A]'
      }`}
    >
      {/* ANIMATED SPATIAL AMBIENT BACKDROP WITH REFRACTING SHAPES */}
      <SpatialAmbientBackdrop isDark={isDark} />

      {/* TOAST FEEDBACK */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.96 }}
            role="status"
            aria-live="polite"
            className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap flex items-center gap-2 shadow-xl ${
              isDark ? 'nx-glass-chrome-dark text-white' : 'nx-glass-chrome-light text-[#0F172A]'
            }`}
          >
            <Check className={`w-4 h-4 shrink-0 ${isDark ? 'text-[#60A5FA]' : 'text-[#1D5EEB]'}`} />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ===================================================================
          SMART INQUIRY / QUICK BOOKING DRAWER MODAL
      =================================================================== */}
      <AnimatePresence>
        {isInquiryOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-end sm:items-center justify-center p-3"
            onClick={() => setIsInquiryOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className={`w-full max-w-[432px] rounded-3xl p-5 shadow-2xl ${
                isDark ? 'mirror-glass-dark text-white' : 'mirror-glass text-[#0F172A]'
              }`}
            >
              <div className="flex items-start justify-between gap-3 pb-3 border-b border-slate-400/20">
                <div>
                  <h3 className="text-base font-extrabold">{t.drawerTitle}</h3>
                  <p className={`text-xs mt-0.5 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                    {t.drawerSub}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsInquiryOpen(false)}
                  className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 cursor-pointer ${
                    isDark ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-white/80 hover:bg-white text-slate-700 border border-slate-200'
                  }`}
                  aria-label="Close"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Pick Module Chips */}
              <div className="mt-3.5">
                <label className={`block text-[11px] font-bold mb-2 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                  {t.pickModuleLabel}
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {MODULES.map((m) => {
                    const active = inquiryModuleId === m.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setInquiryModuleId(m.id)}
                        className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#1D5EEB] text-white shadow-xs'
                            : isDark
                              ? 'bg-white/10 text-slate-200 hover:bg-white/15 border border-white/10'
                              : 'bg-white/85 text-slate-700 hover:bg-white border border-slate-200'
                        }`}
                      >
                        <span dir="ltr" className="font-mono-tabular opacity-80 me-1">{m.code}</span>
                        {isAr ? m.ar.tab : m.en.tab}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Client Inputs */}
              <div className="mt-3.5 space-y-2.5">
                <input
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder={t.namePlaceholder}
                  className={`w-full h-10 px-3 rounded-xl text-xs font-semibold outline-none border transition-colors ${
                    isDark
                      ? 'bg-white/10 border-white/15 text-white placeholder:text-slate-400 focus:border-[#60A5FA]'
                      : 'bg-white/95 border-slate-200 text-[#0F172A] placeholder:text-slate-400 focus:border-[#1D5EEB]'
                  }`}
                />
                <input
                  type="text"
                  value={clientCompany}
                  onChange={(e) => setClientCompany(e.target.value)}
                  placeholder={t.companyPlaceholder}
                  className={`w-full h-10 px-3 rounded-xl text-xs font-semibold outline-none border transition-colors ${
                    isDark
                      ? 'bg-white/10 border-white/15 text-white placeholder:text-slate-400 focus:border-[#60A5FA]'
                      : 'bg-white/95 border-slate-200 text-[#0F172A] placeholder:text-slate-400 focus:border-[#1D5EEB]'
                  }`}
                />
                <textarea
                  rows={2}
                  value={clientNote}
                  onChange={(e) => setClientNote(e.target.value)}
                  placeholder={t.notePlaceholder}
                  className={`w-full p-3 rounded-xl text-xs font-semibold outline-none border resize-none transition-colors ${
                    isDark
                      ? 'bg-white/10 border-white/15 text-white placeholder:text-slate-400 focus:border-[#60A5FA]'
                      : 'bg-white/95 border-slate-200 text-[#0F172A] placeholder:text-slate-400 focus:border-[#1D5EEB]'
                  }`}
                />
              </div>

              {/* Choose WhatsApp Receiver Number */}
              <div className="mt-3 flex items-center justify-between gap-2">
                <span className={`text-[11px] font-bold ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                  {t.waLineLabel}
                </span>
                <div className="inline-flex items-center gap-1 p-0.5 rounded-lg border border-slate-400/20">
                  <button
                    type="button"
                    onClick={() => setInquiryPhoneKey('primary')}
                    dir="ltr"
                    className={`px-2 py-1 rounded-md text-[11px] font-mono-tabular font-bold cursor-pointer ${
                      inquiryPhoneKey === 'primary'
                        ? 'bg-[#1D5EEB] text-white'
                        : isDark
                          ? 'text-slate-300'
                          : 'text-slate-600'
                    }`}
                  >
                    {CONTACT.primaryPhone}
                  </button>
                  <button
                    type="button"
                    onClick={() => setInquiryPhoneKey('secondary')}
                    dir="ltr"
                    className={`px-2 py-1 rounded-md text-[11px] font-mono-tabular font-bold cursor-pointer ${
                      inquiryPhoneKey === 'secondary'
                        ? 'bg-[#1D5EEB] text-white'
                        : isDark
                          ? 'text-slate-300'
                          : 'text-slate-600'
                    }`}
                  >
                    {CONTACT.secondaryPhone}
                  </button>
                </div>
              </div>

              {/* Send CTAs */}
              <div className="mt-4 grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleSendInquiryWhatsApp}
                  className="nx-btn-primary h-11 px-3 text-xs font-bold"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>{t.sendViaWa}</span>
                </button>
                <button
                  type="button"
                  onClick={handleSendInquiryEmail}
                  className={`${subtileClass} h-11 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer ${
                    isDark ? 'text-white' : 'text-[#0F172A]'
                  }`}
                >
                  <Send className="w-3.5 h-3.5 text-[#1D5EEB]" />
                  <span>{t.sendViaEmail}</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ===================================================================
          1. FLOATING SPATIAL TOP CHROME
      =================================================================== */}
      <header className="relative z-20 w-full max-w-[448px] mx-auto mb-3.5">
        <div
          className={`h-[56px] px-3.5 rounded-2xl flex items-center justify-between gap-2 ${
            isDark ? 'nx-glass-chrome-dark' : 'nx-glass-chrome-light'
          }`}
        >
          <NisronixBrandBadge isAr={isAr} isDark={isDark} />

          <div className="flex items-center gap-1.5">
            {installPrompt && (
              <button
                type="button"
                onClick={handleInstallPwa}
                className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors cursor-pointer ${
                  isDark
                    ? 'bg-white/10 hover:bg-white/15 text-[#60A5FA] border border-white/15'
                    : 'bg-[#EFF4FF] hover:bg-[#DBEAFE] text-[#1D5EEB] border border-[#BFDBFE]'
                }`}
                title={t.installApp}
                aria-label={t.installApp}
              >
                <Download className="w-4 h-4" />
              </button>
            )}

            {/* Theme Toggle (Mirror Light / Obsidian Dark) */}
            <button
              type="button"
              onClick={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
              className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors cursor-pointer ${
                isDark
                  ? 'bg-white/10 hover:bg-white/15 text-amber-300 border border-white/15'
                  : 'bg-white/80 hover:bg-white text-slate-700 border border-slate-200/90 shadow-2xs'
              }`}
              aria-label={isDark ? 'Switch to Light Mirror Glass' : 'Switch to Obsidian Glass'}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4 text-[#1D5EEB]" />}
            </button>

            {/* Language Switch */}
            <button
              type="button"
              onClick={() => setLang((prev) => (prev === 'ar' ? 'en' : 'ar'))}
              className={`h-9 px-3 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                isDark
                  ? 'bg-white/10 hover:bg-white/15 text-white border border-white/15'
                  : 'bg-white/80 hover:bg-white text-[#0F172A] border border-slate-200/90 shadow-2xs'
              }`}
            >
              {isAr ? 'EN' : 'عربي'}
            </button>

            {/* 3D Flip QR Pass Button */}
            <button
              type="button"
              onClick={() => handleFlipToggle(!isFlipped)}
              className="nx-btn-primary h-9 px-3 text-xs font-bold"
            >
              {isFlipped ? (
                <>
                  <RotateCcw className="w-3.5 h-3.5 shrink-0" />
                  <span>{t.backBtn}</span>
                </>
              ) : (
                <>
                  <QrCode className="w-3.5 h-3.5 shrink-0" />
                  <span>{t.flipBtn}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* ===================================================================
          2. 3D OPTICAL MIRROR-GLASS BUSINESS CARD STAGE
      =================================================================== */}
      <main className="relative z-10 w-full max-w-[448px] mx-auto perspective-stage">
        <div className={`flip-card-inner relative w-full ${isFlipped ? 'is-flipped' : ''}`}>
          {/* ===============================================================
              FRONT FACE
          =============================================================== */}
          <article
            aria-hidden={isFlipped}
            className={`card-face w-full space-y-3.5 transition-opacity duration-300 ${
              isFlipped
                ? 'opacity-0 pointer-events-none h-0 overflow-hidden'
                : 'opacity-100 pointer-events-auto'
            }`}
          >
            {/* -------------------------------------------------------------
                MODULE A: MIRROR-GLASS EXECUTIVE HERO CARD
            ------------------------------------------------------------- */}
            <section className={`${cardSurfaceClass} rounded-[22px] p-5 overflow-hidden`}>
              <div className="flex items-center gap-4">
                {/* Portrait with Specular Cobalt Frame */}
                <div className="relative w-20 h-20 rounded-2xl p-[2px] bg-gradient-to-br from-[#1D5EEB] via-[#38BDF8] to-white/70 shrink-0 shadow-lg">
                  <div className="w-full h-full rounded-[14px] overflow-hidden bg-slate-900">
                    {!avatarError ? (
                      <img
                        src={ASSETS.avatar}
                        alt={t.name}
                        referrerPolicy="no-referrer"
                        onError={() => setAvatarError(true)}
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-lg font-bold text-white">
                        MS
                      </div>
                    )}
                  </div>
                </div>

                {/* Founder Identity */}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h1
                      className={`text-xl font-extrabold tracking-tight leading-snug ${
                        isDark ? 'text-white' : 'text-[#0F172A]'
                      }`}
                    >
                      {t.name}
                    </h1>
                    <span
                      dir="ltr"
                      className={isDark ? 'metric-capsule-dark' : 'metric-capsule'}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#1D5EEB]" />
                      {t.title}
                    </span>
                  </div>
                  <p
                    className={`text-xs font-bold mt-1 ${
                      isDark ? 'text-[#60A5FA]' : 'text-[#1D5EEB]'
                    }`}
                  >
                    {t.companySub}
                  </p>
                  <p
                    className={`text-xs font-medium mt-1.5 leading-relaxed ${
                      isDark ? 'text-slate-300' : 'text-[#334155]'
                    }`}
                  >
                    {t.slogan}
                  </p>
                </div>
              </div>

              {/* Metric Capsules Strip */}
              <div className="mt-4 pt-3.5 border-t border-slate-400/20 flex flex-wrap items-center gap-2">
                <span className={isDark ? 'metric-capsule-dark' : 'metric-capsule'}>
                  {t.pillModules}
                </span>
                <span className={isDark ? 'metric-capsule-dark' : 'metric-capsule'}>
                  {t.pillAgents}
                </span>
                <span dir="ltr" className={isDark ? 'metric-capsule-dark' : 'metric-capsule'}>
                  {CONTACT.website}
                </span>
              </div>

              {/* Primary Action Row */}
              <div className="mt-4 grid grid-cols-12 gap-2">
                <button
                  type="button"
                  onClick={handleSaveVcf}
                  className="nx-btn-primary col-span-5 h-11 px-2.5 text-[12.5px] whitespace-nowrap"
                >
                  <UserPlus className="w-4 h-4 shrink-0" />
                  <span>{t.saveContact}</span>
                </button>

                <button
                  type="button"
                  onClick={() => openInquiryForModule(selectedModuleId)}
                  className={`${subtileClass} col-span-5 h-11 px-2.5 rounded-xl font-bold text-[12.5px] flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer ${
                    isDark ? 'text-[#93C5FD]' : 'text-[#1D5EEB]'
                  }`}
                >
                  <CalendarCheck className="w-4 h-4 shrink-0" />
                  <span>{t.bookCall}</span>
                </button>

                <button
                  type="button"
                  onClick={handleShare}
                  className={`${subtileClass} col-span-2 h-11 rounded-xl flex items-center justify-center cursor-pointer ${
                    isDark ? 'text-slate-200' : 'text-[#334155]'
                  }`}
                  aria-label={t.share}
                >
                  <Share2 className="w-4 h-4" />
                </button>
              </div>
            </section>

            {/* -------------------------------------------------------------
                MODULE B: MIRROR-GLASS CONTACT MATRIX (2 PHONES + WHATSAPP + LINKS)
            ------------------------------------------------------------- */}
            <section className={`${cardSurfaceClass} rounded-[22px] p-4 space-y-2`}>
              {/* Direct Email */}
              <div className={`${subtileClass} h-11 rounded-xl px-3 flex items-center justify-between gap-2`}>
                <a
                  href={`mailto:${CONTACT.personalEmail}`}
                  className="flex items-center gap-2.5 min-w-0 flex-1"
                >
                  <div
                    className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                      isDark ? 'bg-[#1D5EEB]/20 text-[#60A5FA]' : 'bg-[#EFF4FF] text-[#1D5EEB]'
                    }`}
                  >
                    <Mail className="w-3.5 h-3.5" />
                  </div>
                  <span
                    dir="ltr"
                    className={`text-[13px] font-bold font-mono-tabular truncate ${
                      isDark ? 'text-white' : 'text-[#0F172A]'
                    }`}
                  >
                    {CONTACT.personalEmail}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(CONTACT.personalEmail, 'direct-email')}
                  className={`w-7 h-7 rounded-lg flex items-center justify-center cursor-pointer transition-colors ${
                    isDark
                      ? 'text-slate-400 hover:text-white hover:bg-white/10'
                      : 'text-slate-500 hover:text-[#1D5EEB] hover:bg-slate-100'
                  }`}
                  aria-label="Copy Email"
                >
                  {copiedId === 'direct-email' ? (
                    <Check className="w-3.5 h-3.5 text-[#1D5EEB]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              {/* Dual Mobile Numbers — Each with Direct Call + WhatsApp + Copy */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {/* 01121891913 */}
                <div className={`${subtileClass} h-11 rounded-xl px-2.5 flex items-center justify-between gap-1`}>
                  <a
                    href={`tel:+20${CONTACT.primaryPhone.replace(/^0/, '')}`}
                    className="flex items-center gap-2 min-w-0 flex-1"
                  >
                    <div
                      className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                        isDark ? 'bg-[#1D5EEB]/20 text-[#60A5FA]' : 'bg-[#EFF4FF] text-[#1D5EEB]'
                      }`}
                    >
                      <Phone className="w-3.5 h-3.5" />
                    </div>
                    <span
                      dir="ltr"
                      className={`text-xs font-bold font-mono-tabular truncate ${
                        isDark ? 'text-white' : 'text-[#0F172A]'
                      }`}
                    >
                      {CONTACT.primaryPhone}
                    </span>
                  </a>
                  <div className="flex items-center gap-0.5 shrink-0">
                    <a
                      href={primaryWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-7 h-7 rounded-lg flex items-center justify-center text-[#16A34A] hover:bg-[#16A34A]/10 transition-colors"
                      aria-label="WhatsApp 01121891913"
                    >
                      <WhatsAppIcon className="w-3.5 h-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(CONTACT.primaryPhone, 'phone-1')}
                      className={`w-7 h-7 rounded-lg flex items-center justify-center cursor-pointer transition-colors ${
                        isDark
                          ? 'text-slate-400 hover:text-white hover:bg-white/10'
                          : 'text-slate-500 hover:text-[#1D5EEB] hover:bg-slate-100'
                      }`}
                      aria-label="Copy Phone 1"
                    >
                      {copiedId === 'phone-1' ? (
                        <Check className="w-3.5 h-3.5 text-[#1D5EEB]" />
                      ) : (
                        <Copy className="w-3 h-3" />
                      )}
                    </button>
                  </div>
                </div>

                {/* 01100097686 */}
                <div className={`${subtileClass} h-11 rounded-xl px-2.5 flex items-center justify-between gap-1`}>
                  <a
                    href={`tel:+20${CONTACT.secondaryPhone.replace(/^0/, '')}`}
                    className="flex items-center gap-2 min-w-0 flex-1"
                  >
                    <div
                      className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                        isDark ? 'bg-[#1D5EEB]/20 text-[#60A5FA]' : 'bg-[#EFF4FF] text-[#1D5EEB]'
                      }`}
                    >
                      <Phone className="w-3.5 h-3.5" />
                    </div>
                    <span
                      dir="ltr"
                      className={`text-xs font-bold font-mono-tabular truncate ${
                        isDark ? 'text-white' : 'text-[#0F172A]'
                      }`}
                    >
                      {CONTACT.secondaryPhone}
                    </span>
                  </a>
                  <div className="flex items-center gap-0.5 shrink-0">
                    <a
                      href={secondaryWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-7 h-7 rounded-lg flex items-center justify-center text-[#16A34A] hover:bg-[#16A34A]/10 transition-colors"
                      aria-label="WhatsApp 01100097686"
                    >
                      <WhatsAppIcon className="w-3.5 h-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(CONTACT.secondaryPhone, 'phone-2')}
                      className={`w-7 h-7 rounded-lg flex items-center justify-center cursor-pointer transition-colors ${
                        isDark
                          ? 'text-slate-400 hover:text-white hover:bg-white/10'
                          : 'text-slate-500 hover:text-[#1D5EEB] hover:bg-slate-100'
                      }`}
                      aria-label="Copy Phone 2"
                    >
                      {copiedId === 'phone-2' ? (
                        <Check className="w-3.5 h-3.5 text-[#1D5EEB]" />
                      ) : (
                        <Copy className="w-3 h-3" />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Personal LinkedIn + Personal Website (msalatmani.org) */}
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={CONTACT.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${subtileClass} h-11 rounded-xl px-2.5 flex items-center justify-between gap-1`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <div
                      className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                        isDark ? 'bg-[#0A66C2]/25 text-[#60A5FA]' : 'bg-[#EFF6FF] text-[#0A66C2]'
                      }`}
                    >
                      <Linkedin className="w-3.5 h-3.5" />
                    </div>
                    <span
                      dir="ltr"
                      className={`text-xs font-bold truncate ${
                        isDark ? 'text-white' : 'text-[#0F172A]'
                      }`}
                    >
                      in/{CONTACT.linkedinHandle}
                    </span>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#1D5EEB] shrink-0" />
                </a>

                <a
                  href={`https://${CONTACT.personalSite}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${subtileClass} h-11 rounded-xl px-2.5 flex items-center justify-between gap-1`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <div
                      className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                        isDark ? 'bg-[#1D5EEB]/20 text-[#60A5FA]' : 'bg-[#EFF4FF] text-[#1D5EEB]'
                      }`}
                    >
                      <Globe className="w-3.5 h-3.5" />
                    </div>
                    <span
                      dir="ltr"
                      className={`text-xs font-bold font-mono-tabular truncate ${
                        isDark ? 'text-white' : 'text-[#0F172A]'
                      }`}
                    >
                      {CONTACT.personalSite}
                    </span>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#1D5EEB] shrink-0" />
                </a>
              </div>

              {/* Nisronix Website + Company Info Email */}
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={`https://${CONTACT.website}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${subtileClass} h-11 rounded-xl px-2.5 flex items-center justify-between gap-1`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <div
                      className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                        isDark ? 'bg-[#1D5EEB]/20 text-[#60A5FA]' : 'bg-[#EFF4FF] text-[#1D5EEB]'
                      }`}
                    >
                      <Globe className="w-3.5 h-3.5" />
                    </div>
                    <span
                      dir="ltr"
                      className={`text-xs font-bold font-mono-tabular truncate ${
                        isDark ? 'text-white' : 'text-[#0F172A]'
                      }`}
                    >
                      {CONTACT.website}
                    </span>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#1D5EEB] shrink-0" />
                </a>

                <div className={`${subtileClass} h-11 rounded-xl px-2.5 flex items-center justify-between gap-1`}>
                  <a
                    href={`mailto:${CONTACT.companyEmail}`}
                    className="flex items-center gap-2 min-w-0 flex-1"
                  >
                    <div
                      className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                        isDark ? 'bg-[#1D5EEB]/20 text-[#60A5FA]' : 'bg-[#EFF4FF] text-[#1D5EEB]'
                      }`}
                    >
                      <Building2 className="w-3.5 h-3.5" />
                    </div>
                    <span
                      dir="ltr"
                      className={`text-xs font-semibold font-mono-tabular truncate ${
                        isDark ? 'text-slate-200' : 'text-[#334155]'
                      }`}
                    >
                      {CONTACT.companyEmail}
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(CONTACT.companyEmail, 'company-email')}
                    className={`w-7 h-7 rounded-lg flex items-center justify-center cursor-pointer transition-colors ${
                      isDark
                        ? 'text-slate-400 hover:text-white hover:bg-white/10'
                        : 'text-slate-500 hover:text-[#1D5EEB] hover:bg-slate-100'
                    }`}
                    aria-label="Copy Company Email"
                  >
                    {copiedId === 'company-email' ? (
                      <Check className="w-3.5 h-3.5 text-[#1D5EEB]" />
                    ) : (
                      <Copy className="w-3 h-3" />
                    )}
                  </button>
                </div>
              </div>

              {/* Official Nisronix Channels (LinkedIn & Facebook) + Location */}
              <div className={`${subtileClass} h-11 rounded-xl px-3 flex items-center justify-between gap-2`}>
                <span className={`text-xs font-bold ${isDark ? 'text-slate-200' : 'text-[#334155]'}`}>
                  {t.officialPagesLabel}
                </span>
                <div className="flex items-center gap-1.5">
                  <a
                    href={CONTACT.companySocials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`h-7 px-2.5 rounded-lg inline-flex items-center gap-1.5 text-[11px] font-bold transition-colors ${
                      isDark
                        ? 'bg-[#0A66C2]/20 hover:bg-[#0A66C2]/30 text-[#93C5FD] border border-[#60A5FA]/25'
                        : 'bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#0A66C2] border border-[#BFDBFE]'
                    }`}
                    aria-label="Nisronix LinkedIn"
                  >
                    <Linkedin className="w-3.5 h-3.5" />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={CONTACT.companySocials.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`h-7 px-2.5 rounded-lg inline-flex items-center gap-1.5 text-[11px] font-bold transition-colors ${
                      isDark
                        ? 'bg-[#1877F2]/20 hover:bg-[#1877F2]/30 text-[#93C5FD] border border-[#60A5FA]/25'
                        : 'bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#1877F2] border border-[#BFDBFE]'
                    }`}
                    aria-label="Nisronix Facebook"
                  >
                    <Facebook className="w-3.5 h-3.5" />
                    <span>Facebook</span>
                  </a>
                </div>
              </div>

              {/* Shortened HQ Location */}
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${subtileClass} h-11 rounded-xl px-3 flex items-center justify-between gap-2`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div
                    className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                      isDark ? 'bg-[#1D5EEB]/20 text-[#60A5FA]' : 'bg-[#EFF4FF] text-[#1D5EEB]'
                    }`}
                  >
                    <MapPin className="w-3.5 h-3.5" />
                  </div>
                  <span
                    className={`text-xs font-semibold truncate ${
                      isDark ? 'text-slate-200' : 'text-[#334155]'
                    }`}
                  >
                    {t.address}
                  </span>
                </div>
                <ExternalLink
                  className={`w-3.5 h-3.5 shrink-0 ${
                    isDark ? 'text-slate-400' : 'text-slate-500'
                  }`}
                />
              </a>
            </section>

            {/* -------------------------------------------------------------
                MODULE C: SPATIAL MIRROR 5 MODULES STUDIO (M-01 — M-05)
            ------------------------------------------------------------- */}
            <section className={`${cardSurfaceClass} rounded-[22px] p-4`}>
              <div className="flex items-center justify-between mb-3 px-0.5">
                <h2
                  className={`text-xs font-extrabold ${
                    isDark ? 'text-slate-200' : 'text-[#0F172A]'
                  }`}
                >
                  {t.modulesHeader}
                </h2>
                <span
                  dir="ltr"
                  className={isDark ? 'metric-capsule-dark' : 'metric-capsule'}
                >
                  M-01 / M-05
                </span>
              </div>

              {/* Spring-Animated Module Selector Tabs */}
              <div className="grid grid-cols-5 gap-1.5" role="tablist">
                {MODULES.map((mod) => {
                  const active = selectedModuleId === mod.id;
                  const label = isAr ? mod.ar.tab : mod.en.tab;
                  const ModIcon = mod.icon;

                  return (
                    <button
                      key={mod.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedModuleId(mod.id)}
                      className={`relative h-[56px] py-1.5 px-1 rounded-xl flex flex-col items-center justify-center gap-1.5 transition-colors cursor-pointer overflow-hidden ${
                        active
                          ? 'text-white'
                          : isDark
                            ? 'mirror-subtile-dark text-slate-300 hover:text-white'
                            : 'mirror-subtile-light text-[#334155] hover:text-[#0F172A]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="activeModulePill"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 bg-gradient-to-br from-[#1D5EEB] to-[#1649BA] rounded-xl shadow-md"
                        />
                      )}
                      <ModIcon
                        className={`relative z-10 w-4 h-4 shrink-0 ${
                          active ? 'text-white' : isDark ? 'text-[#60A5FA]' : 'text-[#1D5EEB]'
                        }`}
                      />
                      <span className="relative z-10 text-[10.5px] font-bold truncate max-w-full px-0.5">
                        {label}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Animated Module Visual Showcase */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedModule.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className={`mt-3 rounded-2xl overflow-hidden border ${
                    isDark
                      ? 'bg-[#0F1422]/85 border-white/15'
                      : 'bg-white/90 border-white shadow-sm'
                  }`}
                >
                  {/* Crisp Editorial Vector Stage */}
                  <div className="relative h-40 w-full bg-white flex items-center justify-center p-3 border-b border-slate-200/80">
                    <img
                      src={selectedModule.image}
                      alt={moduleCopy.title}
                      referrerPolicy="no-referrer"
                      className="max-h-full max-w-full object-contain"
                    />
                    <span
                      dir="ltr"
                      className="absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#0F172A] text-white text-[10.5px] font-mono-tabular font-semibold shadow-sm"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]" />
                      <span>{selectedModule.code}</span>
                      <span className="text-slate-400">/</span>
                      <span className="text-[#93C5FD]">{selectedModule.tag}</span>
                    </span>
                  </div>

                  {/* Module Details */}
                  <div className="p-4">
                    <div className="flex items-center gap-2">
                      <div
                        className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 ${
                          isDark ? 'bg-[#1D5EEB]/20 text-[#60A5FA]' : 'bg-[#EFF4FF] text-[#1D5EEB]'
                        }`}
                      >
                        <SelectedIcon className="w-3.5 h-3.5" />
                      </div>
                      <h3
                        className={`text-[14px] font-extrabold leading-snug ${
                          isDark ? 'text-white' : 'text-[#0F172A]'
                        }`}
                      >
                        {moduleCopy.title}
                      </h3>
                    </div>

                    <p
                      className={`text-xs font-medium mt-1.5 leading-relaxed ${
                        isDark ? 'text-slate-300' : 'text-[#475569]'
                      }`}
                    >
                      {moduleCopy.summary}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center gap-1.5">
                      {moduleCopy.deliverables.map((item, i) => (
                        <span
                          key={i}
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold ${
                            isDark
                              ? 'bg-white/[0.06] border border-white/10 text-slate-200'
                              : 'bg-[#F8FAFC] border border-slate-200 text-[#1E293B]'
                          }`}
                        >
                          <Check className="w-3 h-3 text-[#1D5EEB] shrink-0" />
                          <span>{item}</span>
                        </span>
                      ))}
                    </div>

                    <div
                      className={`mt-3 pt-2.5 border-t flex items-center gap-1.5 text-xs ${
                        isDark ? 'border-white/10' : 'border-slate-200/80'
                      }`}
                    >
                      <span
                        className={`font-bold ${
                          isDark ? 'text-[#60A5FA]' : 'text-[#1D5EEB]'
                        }`}
                      >
                        {t.outcomeLabel}
                      </span>
                      <span
                        className={`font-semibold ${
                          isDark ? 'text-slate-200' : 'text-[#0F172A]'
                        }`}
                      >
                        {moduleCopy.outcome}
                      </span>
                    </div>

                    {/* Direct Smart Inquiry Trigger Inside Module Card */}
                    <button
                      type="button"
                      onClick={() => openInquiryForModule(selectedModule.id)}
                      className={`mt-3 w-full h-10 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                        isDark
                          ? 'bg-[#1D5EEB]/20 hover:bg-[#1D5EEB]/30 text-[#93C5FD] border border-[#60A5FA]/30'
                          : 'bg-[#EFF4FF] hover:bg-[#DBEAFE] text-[#1D5EEB] border border-[#BFDBFE]'
                      }`}
                    >
                      <CalendarCheck className="w-3.5 h-3.5 shrink-0" />
                      <span>{t.requestModuleCta}</span>
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div
                className={`mt-3.5 text-center text-[11px] font-semibold ${
                  isDark ? 'text-slate-400' : 'text-slate-500'
                }`}
              >
                {t.footerGroup}
              </div>
            </section>
          </article>

          {/* ===============================================================
              BACK FACE (MIRROR-GLASS QR PASS)
          =============================================================== */}
          <article
            aria-hidden={!isFlipped}
            className={`card-face card-face-back w-full ${cardSurfaceClass} rounded-[22px] p-5 text-center transition-opacity duration-300 ${
              isFlipped
                ? 'opacity-100 pointer-events-auto'
                : 'opacity-0 pointer-events-none h-0 overflow-hidden'
            }`}
          >
            {/* QR Mode Switcher */}
            <div
              className={`inline-flex items-center gap-1 p-1 rounded-xl mb-5 ${
                isDark ? 'mirror-subtile-dark' : 'mirror-subtile-light'
              }`}
            >
              <button
                type="button"
                onClick={() => setQrMode('url')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  qrMode === 'url'
                    ? 'bg-[#1D5EEB] text-white shadow-xs'
                    : isDark
                      ? 'text-slate-300 hover:text-white'
                      : 'text-[#334155] hover:text-[#0F172A]'
                }`}
              >
                <Globe className="w-3.5 h-3.5" />
                <span>{t.qrModeUrl}</span>
              </button>
              <button
                type="button"
                onClick={() => setQrMode('vcard')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  qrMode === 'vcard'
                    ? 'bg-[#1D5EEB] text-white shadow-xs'
                    : isDark
                      ? 'text-slate-300 hover:text-white'
                      : 'text-[#334155] hover:text-[#0F172A]'
                }`}
              >
                <UserCheck className="w-3.5 h-3.5" />
                <span>{t.qrModeVcard}</span>
              </button>
            </div>

            {/* Scannable QR Code */}
            <div className="flex flex-col items-center">
              <ScannableBrandedQrCode
                value={qrValue}
                logoUrl={ASSETS.logoDark}
                size={208}
                isDark={isDark}
              />
              <div className="mt-4 flex items-center justify-center gap-2">
                <h2
                  className={`text-lg font-extrabold ${
                    isDark ? 'text-white' : 'text-[#0F172A]'
                  }`}
                >
                  {t.name}
                </h2>
                <span
                  dir="ltr"
                  className={isDark ? 'metric-capsule-dark' : 'metric-capsule'}
                >
                  {t.title}
                </span>
              </div>
              <p
                className={`text-xs font-bold mt-1 ${
                  isDark ? 'text-[#60A5FA]' : 'text-[#1D5EEB]'
                }`}
              >
                {t.companySub}
              </p>
              <div
                className={`inline-flex items-center gap-1.5 text-xs mt-1.5 ${
                  isDark ? 'text-slate-400' : 'text-slate-500'
                }`}
              >
                <Scan className="w-3.5 h-3.5" />
                <span>{t.qrHint}</span>
              </div>
            </div>

            {/* Mirror Credentials Recap */}
            <div className={`${subtileClass} mt-5 rounded-2xl px-4 py-2 text-xs`}>
              <div
                className={`flex items-center justify-between py-2 border-b ${
                  isDark ? 'border-white/10' : 'border-slate-200/80'
                }`}
              >
                <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>
                  {t.emailLabel}
                </span>
                <span
                  dir="ltr"
                  className={`font-mono-tabular font-bold ${
                    isDark ? 'text-white' : 'text-[#0F172A]'
                  }`}
                >
                  {CONTACT.personalEmail}
                </span>
              </div>
              <div
                className={`flex items-center justify-between py-2 border-b ${
                  isDark ? 'border-white/10' : 'border-slate-200/80'
                }`}
              >
                <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>
                  {t.phone1Label}
                </span>
                <span
                  dir="ltr"
                  className={`font-mono-tabular font-bold ${
                    isDark ? 'text-white' : 'text-[#0F172A]'
                  }`}
                >
                  {CONTACT.primaryPhone}
                </span>
              </div>
              <div
                className={`flex items-center justify-between py-2 border-b ${
                  isDark ? 'border-white/10' : 'border-slate-200/80'
                }`}
              >
                <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>
                  {t.phone2Label}
                </span>
                <span
                  dir="ltr"
                  className={`font-mono-tabular font-bold ${
                    isDark ? 'text-white' : 'text-[#0F172A]'
                  }`}
                >
                  {CONTACT.secondaryPhone}
                </span>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>
                  {t.websiteLabel}
                </span>
                <span
                  dir="ltr"
                  className={`font-mono-tabular font-bold ${
                    isDark ? 'text-[#60A5FA]' : 'text-[#1D5EEB]'
                  }`}
                >
                  {CONTACT.website} · {CONTACT.personalSite}
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={handleSaveVcf}
                className="nx-btn-primary h-11 px-4 text-[13px]"
              >
                <UserPlus className="w-4 h-4" />
                <span>{t.saveContact}</span>
              </button>

              <button
                type="button"
                onClick={() => handleCopy(window.location.href, 'back-copy')}
                className={`${subtileClass} h-11 px-4 rounded-xl font-bold text-[13px] flex items-center justify-center gap-2 cursor-pointer ${
                  isDark ? 'text-white' : 'text-[#0F172A]'
                }`}
              >
                <Copy className="w-4 h-4" />
                <span>{t.copyLink}</span>
              </button>
            </div>
          </article>
        </div>
      </main>

      {/* ===================================================================
          3. FLOATING SPATIAL BOTTOM DOCK
      =================================================================== */}
      <nav
        aria-label="Quick actions"
        className="sticky bottom-4 z-30 mt-5 w-full max-w-[420px] mx-auto"
      >
        <div
          className={`px-2.5 py-2 rounded-2xl flex items-center justify-between gap-2 ${
            isDark ? 'nx-glass-dock-dark' : 'nx-glass-dock-light'
          }`}
        >
          <button
            type="button"
            onClick={handleSaveVcf}
            className="nx-btn-primary flex-1 h-10 px-2.5 text-xs font-bold rounded-xl whitespace-nowrap"
          >
            <UserPlus className="w-3.5 h-3.5 shrink-0" />
            <span>{t.saveContact}</span>
          </button>

          <button
            type="button"
            onClick={() => openInquiryForModule(selectedModuleId)}
            className={`h-10 px-3 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer ${
              isDark
                ? 'bg-white/10 hover:bg-white/15 text-white border border-white/15'
                : 'bg-white/90 hover:bg-white text-[#0F172A] border border-slate-200'
            }`}
          >
            <CalendarCheck className="w-3.5 h-3.5 text-[#1D5EEB] shrink-0" />
            <span>{t.bookCall}</span>
          </button>

          <a
            href={primaryWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`h-10 px-3 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap ${
              isDark
                ? 'bg-white/10 hover:bg-white/15 text-white border border-white/15'
                : 'bg-white/90 hover:bg-white text-[#0F172A] border border-slate-200'
            }`}
          >
            <WhatsAppIcon className="w-3.5 h-3.5 text-[#16A34A]" />
            <span>{t.whatsapp}</span>
          </a>

          <button
            type="button"
            onClick={() => handleFlipToggle(!isFlipped)}
            className={`h-10 px-3 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1 transition-colors cursor-pointer ${
              isDark
                ? 'bg-white/10 hover:bg-white/15 text-[#60A5FA] border border-white/15'
                : 'bg-[#EFF4FF] hover:bg-[#DBEAFE] text-[#1D5EEB] border border-[#BFDBFE]'
            }`}
            aria-label={isFlipped ? t.backBtn : 'QR'}
          >
            {isFlipped ? (
              <RotateCcw className="w-3.5 h-3.5" />
            ) : (
              <QrCode className="w-3.5 h-3.5" />
            )}
            <span>{isFlipped ? t.backBtn : 'QR'}</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
