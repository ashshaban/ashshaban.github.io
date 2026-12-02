/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import {
  Copy,
  Check,
  Share2,
  Linkedin,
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
export type ModuleId = 'workflows' | 'agents' | 'knowledge' | 'analytics' | 'integration';
export type QrMode = 'url' | 'vcard';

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
// NISRONIX ASSETS & CONTACT DATA
// ============================================================================

const ASSETS = {
  avatar: './assets/aistudio/mohamed_shaban_avatar.jpg',
  logoLight: './assets/aistudio/nisronix_logo_light.png',
  logoDark: './assets/aistudio/nisronix_logo_dark.png',
};

const CONTACT = {
  primaryPhone: '01121891913',
  secondaryPhone: '01100097686',
  personalWhatsapp: '201121891913',
  personalEmail: 'm.shaban@nesronix.com',
  linkedinHandle: 'msalatmani',
  linkedinUrl: 'https://www.linkedin.com/in/msalatmani',
  companyEmail: 'info@nesronix.com',
  website: 'nesronix.com',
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
// REAL ISO-COMPLIANT SCANNABLE QR CODE (REED-SOLOMON LEVEL H)
// ============================================================================

function ScannableBrandedQrCode({
  value,
  logoUrl,
  size = 208,
}: {
  value: string;
  logoUrl: string;
  size?: number;
}) {
  return (
    <div className="p-2 rounded-[20px] nx-row inline-flex items-center justify-center">
      <div className="relative inline-flex items-center justify-center rounded-[14px] bg-white p-4">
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
// QUIET NISRONIX BRAND MARK
// ============================================================================

function NisronixBrandMark({ isAr }: { isAr: boolean }) {
  return (
    <div className="inline-flex items-center gap-2.5">
      <div className="w-9 h-9 rounded-[10px] bg-[#171B24] border border-white/[0.08] flex items-center justify-center p-1.5 shrink-0">
        <img
          src={ASSETS.logoLight}
          alt="Nisronix"
          referrerPolicy="no-referrer"
          className="w-full h-full object-contain"
        />
      </div>
      <div className="flex flex-col leading-none text-start">
        <span dir="ltr" className="font-display text-[15px] font-semibold text-[#F3F5F8]">
          Nisronix
        </span>
        <span className="text-[11px] font-normal text-[#A1AAB8] mt-1">
          {isAr ? 'أنظمة ذكية و AI' : 'Smart Systems & AI'}
        </span>
      </div>
    </div>
  );
}

// ============================================================================
// MAIN NISRONIX EXECUTIVE DIGITAL BUSINESS CARD
// ============================================================================

export default function App() {
  const [lang, setLang] = useState<Language>('ar');
  const isAr = lang === 'ar';

  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [qrMode, setQrMode] = useState<QrMode>('url');
  const [selectedModuleId, setSelectedModuleId] = useState<ModuleId>('workflows');

  const [avatarError, setAvatarError] = useState<boolean>(false);
  const [toast, setToast] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Standard vCard 3.0 payload with both phone numbers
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

  // Modern startup-mix bilingual copy (zero hype, zero trailing periods)
  const t = useMemo(
    () =>
      isAr
        ? {
            name: 'م. محمد شعبان',
            title: 'CEO',
            companySub: 'مؤسس نسرونكس · Nisronix',
            slogan: 'نصمم أنظمة ذكاء اصطناعي وأتمتة تشتغل مع فريقك كل يوم',
            flipBtn: 'QR',
            backBtn: 'رجوع',
            saveContact: 'حفظ الرقم',
            whatsapp: 'واتساب',
            address: 'مركز علي الدين، 6 أكتوبر، الجيزة',
            modulesHeader: 'بنبني إيه في نسرونكس',
            outcomeLabel: 'النتيجة:',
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
          }
        : {
            name: 'Eng. Mohamed Shaban',
            title: 'CEO',
            companySub: 'Founder at Nisronix',
            slogan: 'We design AI systems and automations your team actually uses',
            flipBtn: 'QR',
            backBtn: 'Back',
            saveContact: 'Save contact',
            whatsapp: 'WhatsApp',
            address: 'Ali El-Din Center, 6th of October, Giza',
            modulesHeader: 'What we build',
            outcomeLabel: 'Result:',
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
      title: `${t.name} | CEO - Nisronix`,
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

  const selectedModule = useMemo(
    () => MODULES.find((m) => m.id === selectedModuleId) || MODULES[0],
    [selectedModuleId]
  );

  const moduleCopy = isAr ? selectedModule.ar : selectedModule.en;
  const SelectedIcon = selectedModule.icon;

  const whatsappUrl = `https://wa.me/${CONTACT.personalWhatsapp}?text=${encodeURIComponent(
    isAr
      ? 'أهلاً م. محمد، بتواصل معاك من كارت نسرونكس الرقمي'
      : 'Hi Eng. Mohamed, reaching out from your Nisronix digital card'
  )}`;

  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    CONTACT.mapsQuery
  )}`;

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className={`min-h-screen w-full bg-[#0B0D11] text-[#F3F5F8] py-6 px-4 flex flex-col items-center justify-start sm:justify-center overflow-x-hidden ${
        isAr ? 'font-ar' : 'font-sans'
      }`}
    >
      {/* TOAST FEEDBACK */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-[#171B24] border border-white/15 text-[#F3F5F8] px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap flex items-center gap-2 shadow-lg"
        >
          <Check className="w-3.5 h-3.5 text-[#60A5FA] shrink-0" strokeWidth={1.75} />
          <span>{toast}</span>
        </div>
      )}

      {/* ===================================================================
          3D EXECUTIVE BUSINESS CARD
      =================================================================== */}
      <main className="w-full max-w-[428px] mx-auto perspective-stage">
        <div className={`flip-card-inner relative w-full ${isFlipped ? 'is-flipped' : ''}`}>
          {/* ===============================================================
              FRONT FACE
          =============================================================== */}
          <article
            aria-hidden={isFlipped}
            className={`card-face w-full nx-card rounded-[20px] overflow-hidden transition-opacity duration-300 ${
              isFlipped
                ? 'opacity-0 pointer-events-none h-0 overflow-hidden'
                : 'opacity-100 pointer-events-auto'
            }`}
          >
            {/* -------------------------------------------------------------
                1. HEADER & FOUNDER IDENTITY
            ------------------------------------------------------------- */}
            <div className="p-5 border-b border-white/[0.08]">
              {/* Top Bar */}
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-white/[0.06]">
                <NisronixBrandMark isAr={isAr} />

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setLang((prev) => (prev === 'ar' ? 'en' : 'ar'))}
                    className="nx-btn-quiet h-9 px-3 rounded-[10px] text-xs font-medium text-[#A1AAB8] hover:text-[#F3F5F8] transition-colors cursor-pointer"
                  >
                    {isAr ? 'EN' : 'عربي'}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleFlipToggle(true)}
                    className="nx-btn-quiet h-9 px-3 rounded-[10px] text-xs font-medium text-[#F3F5F8] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <QrCode className="w-4 h-4 text-[#A1AAB8] shrink-0" strokeWidth={1.65} />
                    <span>{t.flipBtn}</span>
                  </button>
                </div>
              </div>

              {/* Identity */}
              <div className="mt-4 flex items-center gap-4">
                <div className="w-[76px] h-[76px] rounded-[14px] overflow-hidden bg-[#171B24] border border-white/12 shrink-0">
                  {!avatarError ? (
                    <img
                      src={ASSETS.avatar}
                      alt={t.name}
                      referrerPolicy="no-referrer"
                      onError={() => setAvatarError(true)}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center font-display text-base font-semibold text-[#F3F5F8]">
                      MS
                    </div>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h1 className="text-[18px] font-semibold text-[#F3F5F8] leading-snug">
                      {t.name}
                    </h1>
                    <span
                      dir="ltr"
                      className="font-mono-tabular text-[11px] font-medium text-[#60A5FA] px-2 py-0.5 rounded-[6px] bg-[#1D5EEB]/15 border border-[#1D5EEB]/30"
                    >
                      {t.title}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-[#A1AAB8] mt-1">{t.companySub}</p>
                  <p className="text-[12.5px] font-normal text-[#D4DAE4] mt-1.5 leading-relaxed">
                    {t.slogan}
                  </p>
                </div>
              </div>
            </div>

            {/* -------------------------------------------------------------
                2. PRIMARY ACTIONS
            ------------------------------------------------------------- */}
            <div className="px-5 py-4 border-b border-white/[0.08]">
              <div className="grid grid-cols-12 gap-2">
                <button
                  type="button"
                  onClick={handleSaveVcf}
                  className="nx-btn-primary col-span-6 h-11 px-3 rounded-[10px] active:scale-[0.98] text-white font-medium text-[13px] flex items-center justify-center gap-2 transition-[background-color,transform] cursor-pointer whitespace-nowrap"
                >
                  <UserPlus className="w-4 h-4 shrink-0" strokeWidth={1.65} />
                  <span>{t.saveContact}</span>
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nx-btn-quiet col-span-4 h-11 px-3 rounded-[10px] active:scale-[0.98] text-[#F3F5F8] font-medium text-[13px] flex items-center justify-center gap-2 transition-[background-color,border-color,transform] whitespace-nowrap"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0 text-[#22C55E]" />
                  <span>{t.whatsapp}</span>
                </a>

                <button
                  type="button"
                  onClick={handleShare}
                  className="nx-btn-quiet col-span-2 h-11 rounded-[10px] active:scale-[0.98] text-[#A1AAB8] hover:text-[#F3F5F8] flex items-center justify-center transition-[background-color,border-color,color,transform] cursor-pointer"
                  aria-label="Share"
                >
                  <Share2 className="w-4 h-4" strokeWidth={1.65} />
                </button>
              </div>
            </div>

            {/* -------------------------------------------------------------
                3. CONTACT CHANNELS (2 PHONES + DIRECT & COMPANY)
            ------------------------------------------------------------- */}
            <div className="p-5 space-y-2">
              {/* Direct Email */}
              <div className="nx-row h-11 rounded-[10px] px-3 flex items-center justify-between gap-2 transition-colors">
                <a
                  href={`mailto:${CONTACT.personalEmail}`}
                  className="flex items-center gap-2.5 min-w-0 flex-1"
                >
                  <Mail className="w-4 h-4 text-[#6C7585] shrink-0" strokeWidth={1.65} />
                  <span dir="ltr" className="text-[13px] font-medium font-mono-tabular text-[#F3F5F8] truncate">
                    {CONTACT.personalEmail}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(CONTACT.personalEmail, 'direct-email')}
                  className="w-7 h-7 rounded-[6px] text-[#6C7585] hover:text-[#F3F5F8] hover:bg-white/[0.06] flex items-center justify-center transition-colors cursor-pointer shrink-0"
                  aria-label="Copy Email"
                >
                  {copiedId === 'direct-email' ? (
                    <Check className="w-3.5 h-3.5 text-[#60A5FA]" strokeWidth={1.75} />
                  ) : (
                    <Copy className="w-3.5 h-3.5" strokeWidth={1.65} />
                  )}
                </button>
              </div>

              {/* Two Direct Mobile Numbers */}
              <div className="grid grid-cols-2 gap-2">
                {/* 01121891913 */}
                <div className="nx-row h-11 rounded-[10px] px-3 flex items-center justify-between gap-1.5 transition-colors">
                  <a
                    href={`tel:+20${CONTACT.primaryPhone.replace(/^0/, '')}`}
                    className="flex items-center gap-2 min-w-0 flex-1"
                  >
                    <Phone className="w-4 h-4 text-[#6C7585] shrink-0" strokeWidth={1.65} />
                    <span dir="ltr" className="text-[12.5px] font-medium font-mono-tabular text-[#F3F5F8] truncate">
                      {CONTACT.primaryPhone}
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(CONTACT.primaryPhone, 'phone-1')}
                    className="w-7 h-7 rounded-[6px] text-[#6C7585] hover:text-[#F3F5F8] hover:bg-white/[0.06] flex items-center justify-center transition-colors cursor-pointer shrink-0"
                    aria-label="Copy Primary Phone"
                  >
                    {copiedId === 'phone-1' ? (
                      <Check className="w-3.5 h-3.5 text-[#60A5FA]" strokeWidth={1.75} />
                    ) : (
                      <Copy className="w-3.5 h-3.5" strokeWidth={1.65} />
                    )}
                  </button>
                </div>

                {/* 01100097686 */}
                <div className="nx-row h-11 rounded-[10px] px-3 flex items-center justify-between gap-1.5 transition-colors">
                  <a
                    href={`tel:+20${CONTACT.secondaryPhone.replace(/^0/, '')}`}
                    className="flex items-center gap-2 min-w-0 flex-1"
                  >
                    <Phone className="w-4 h-4 text-[#6C7585] shrink-0" strokeWidth={1.65} />
                    <span dir="ltr" className="text-[12.5px] font-medium font-mono-tabular text-[#F3F5F8] truncate">
                      {CONTACT.secondaryPhone}
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(CONTACT.secondaryPhone, 'phone-2')}
                    className="w-7 h-7 rounded-[6px] text-[#6C7585] hover:text-[#F3F5F8] hover:bg-white/[0.06] flex items-center justify-center transition-colors cursor-pointer shrink-0"
                    aria-label="Copy Secondary Phone"
                  >
                    {copiedId === 'phone-2' ? (
                      <Check className="w-3.5 h-3.5 text-[#60A5FA]" strokeWidth={1.75} />
                    ) : (
                      <Copy className="w-3.5 h-3.5" strokeWidth={1.65} />
                    )}
                  </button>
                </div>
              </div>

              {/* LinkedIn + Website */}
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={CONTACT.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nx-row h-11 rounded-[10px] px-3 flex items-center justify-between gap-1.5 transition-colors"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <Linkedin className="w-4 h-4 text-[#6C7585] shrink-0" strokeWidth={1.65} />
                    <span dir="ltr" className="text-[12.5px] font-medium text-[#F3F5F8] truncate">
                      in/{CONTACT.linkedinHandle}
                    </span>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#6C7585] shrink-0" strokeWidth={1.65} />
                </a>

                <a
                  href={`https://${CONTACT.website}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nx-row h-11 rounded-[10px] px-3 flex items-center justify-between gap-1.5 transition-colors"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <Globe className="w-4 h-4 text-[#6C7585] shrink-0" strokeWidth={1.65} />
                    <span dir="ltr" className="text-[12.5px] font-medium font-mono-tabular text-[#F3F5F8] truncate">
                      {CONTACT.website}
                    </span>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#6C7585] shrink-0" strokeWidth={1.65} />
                </a>
              </div>

              {/* Company Email */}
              <div className="nx-row h-11 rounded-[10px] px-3 flex items-center justify-between gap-2 transition-colors">
                <a
                  href={`mailto:${CONTACT.companyEmail}`}
                  className="flex items-center gap-2.5 min-w-0 flex-1"
                >
                  <Building2 className="w-4 h-4 text-[#6C7585] shrink-0" strokeWidth={1.65} />
                  <span dir="ltr" className="text-[13px] font-medium font-mono-tabular text-[#A1AAB8] truncate">
                    {CONTACT.companyEmail}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(CONTACT.companyEmail, 'company-email')}
                  className="w-7 h-7 rounded-[6px] text-[#6C7585] hover:text-[#F3F5F8] hover:bg-white/[0.06] flex items-center justify-center transition-colors cursor-pointer shrink-0"
                  aria-label="Copy Company Email"
                >
                  {copiedId === 'company-email' ? (
                    <Check className="w-3.5 h-3.5 text-[#60A5FA]" strokeWidth={1.75} />
                  ) : (
                    <Copy className="w-3.5 h-3.5" strokeWidth={1.65} />
                  )}
                </button>
              </div>

              {/* Clean Shortened HQ Location */}
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="nx-row h-11 rounded-[10px] px-3 flex items-center justify-between gap-2 transition-colors"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <MapPin className="w-4 h-4 text-[#6C7585] shrink-0" strokeWidth={1.65} />
                  <span className="text-[12.5px] font-normal text-[#A1AAB8] truncate">
                    {t.address}
                  </span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-[#6C7585] shrink-0" strokeWidth={1.65} />
              </a>
            </div>

            {/* -------------------------------------------------------------
                4. THE 5 MODULES (ONE BRIGHT EDITORIAL MOMENT)
            ------------------------------------------------------------- */}
            <div className="p-5 border-t border-white/[0.08] bg-[#0E1117]">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium text-[#A1AAB8]">
                  {t.modulesHeader}
                </span>
                <span dir="ltr" className="text-[11px] font-mono-tabular text-[#6C7585]">
                  M-01 / M-05
                </span>
              </div>

              {/* 5 Module Tabs */}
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
                      className={`h-[56px] py-1.5 px-1 rounded-[10px] flex flex-col items-center justify-center gap-1.5 transition-colors cursor-pointer border ${
                        active
                          ? 'bg-[#1D5EEB] border-[#3B82F6] text-white'
                          : 'bg-[#171B24] border-white/[0.08] text-[#A1AAB8] hover:text-[#F3F5F8] hover:border-white/[0.15]'
                      }`}
                    >
                      <ModIcon
                        className={`w-4 h-4 shrink-0 ${active ? 'text-white' : 'text-[#6C7585]'}`}
                        strokeWidth={1.65}
                      />
                      <span className="text-[11px] font-medium truncate max-w-full px-0.5">
                        {label}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Bright Editorial Showcase Card */}
              <div className="mt-3 rounded-[14px] border border-white/[0.08] overflow-hidden bg-[#12151C]">
                <div className="relative h-40 w-full bg-white flex items-center justify-center p-3">
                  <img
                    key={selectedModule.image}
                    src={selectedModule.image}
                    alt={moduleCopy.title}
                    referrerPolicy="no-referrer"
                    className="max-h-full max-w-full object-contain transition-opacity duration-200"
                  />
                  <span
                    dir="ltr"
                    className="absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[6px] bg-[#0F172A] text-[#F3F5F8] text-[11px] font-mono-tabular font-medium"
                  >
                    <span>{selectedModule.code}</span>
                    <span className="text-[#6C7585]">/</span>
                    <span className="text-[#93C5FD]">{selectedModule.tag}</span>
                  </span>
                </div>

                <div className="p-4">
                  <div className="flex items-center gap-2">
                    <SelectedIcon className="w-4 h-4 text-[#60A5FA] shrink-0" strokeWidth={1.65} />
                    <h3 className="text-[14px] font-semibold text-[#F3F5F8] leading-snug">
                      {moduleCopy.title}
                    </h3>
                  </div>

                  <p className="text-[12.5px] font-normal text-[#A1AAB8] mt-1.5 leading-relaxed">
                    {moduleCopy.summary}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-1.5">
                    {moduleCopy.deliverables.map((item, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center gap-1.5 px-2 py-1 rounded-[6px] bg-[#171B24] border border-white/[0.07] text-[#D4DAE4] text-[11px] font-normal"
                      >
                        <Check className="w-3 h-3 text-[#60A5FA] shrink-0" strokeWidth={1.75} />
                        <span>{item}</span>
                      </span>
                    ))}
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-white/[0.07] flex items-center gap-1.5 text-[12px]">
                    <span className="font-medium text-[#60A5FA]">{t.outcomeLabel}</span>
                    <span className="font-normal text-[#D4DAE4]">{moduleCopy.outcome}</span>
                  </div>
                </div>
              </div>

              {/* Quiet Footer */}
              <div className="mt-4 text-center text-[11px] font-normal text-[#6C7585]">
                {t.footerGroup}
              </div>
            </div>
          </article>

          {/* ===============================================================
              BACK FACE (QR PASS)
          =============================================================== */}
          <article
            aria-hidden={!isFlipped}
            className={`card-face card-face-back w-full nx-card rounded-[20px] overflow-hidden transition-opacity duration-300 ${
              isFlipped
                ? 'opacity-100 pointer-events-auto'
                : 'opacity-0 pointer-events-none h-0 overflow-hidden'
            }`}
          >
            <div className="p-5 text-center">
              {/* Top Bar */}
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/[0.06]">
                <NisronixBrandMark isAr={isAr} />

                <button
                  type="button"
                  onClick={() => handleFlipToggle(false)}
                  className="nx-btn-quiet h-9 px-3 rounded-[10px] text-[#F3F5F8] text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-[#A1AAB8]" strokeWidth={1.65} />
                  <span>{t.backBtn}</span>
                </button>
              </div>

              {/* QR Mode Switcher */}
              <div className="inline-flex items-center gap-1 p-1 rounded-[10px] bg-[#171B24] border border-white/[0.08] mb-5">
                <button
                  type="button"
                  onClick={() => setQrMode('url')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[7px] text-xs font-medium transition-colors cursor-pointer ${
                    qrMode === 'url'
                      ? 'bg-[#1D5EEB] text-white'
                      : 'text-[#A1AAB8] hover:text-[#F3F5F8]'
                  }`}
                >
                  <Globe className="w-3.5 h-3.5" strokeWidth={1.65} />
                  <span>{t.qrModeUrl}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setQrMode('vcard')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[7px] text-xs font-medium transition-colors cursor-pointer ${
                    qrMode === 'vcard'
                      ? 'bg-[#1D5EEB] text-white'
                      : 'text-[#A1AAB8] hover:text-[#F3F5F8]'
                  }`}
                >
                  <UserCheck className="w-3.5 h-3.5" strokeWidth={1.65} />
                  <span>{t.qrModeVcard}</span>
                </button>
              </div>

              {/* Scannable QR Code */}
              <div className="flex flex-col items-center">
                <ScannableBrandedQrCode
                  value={qrValue}
                  logoUrl={ASSETS.logoDark}
                  size={208}
                />
                <div className="mt-4 flex items-center justify-center gap-2">
                  <h2 className="text-[17px] font-semibold text-[#F3F5F8]">{t.name}</h2>
                  <span
                    dir="ltr"
                    className="font-mono-tabular text-[11px] font-medium text-[#60A5FA] px-2 py-0.5 rounded-[6px] bg-[#1D5EEB]/15 border border-[#1D5EEB]/30"
                  >
                    {t.title}
                  </span>
                </div>
                <p className="text-xs font-normal text-[#A1AAB8] mt-1">{t.companySub}</p>
                <div className="inline-flex items-center gap-1.5 text-xs text-[#6C7585] mt-1.5">
                  <Scan className="w-3.5 h-3.5" strokeWidth={1.65} />
                  <span>{t.qrHint}</span>
                </div>
              </div>

              {/* Credentials Recap (Both Phones) */}
              <div className="mt-5 rounded-[12px] bg-[#171B24] border border-white/[0.08] px-4 py-2 text-xs">
                <div className="flex items-center justify-between py-2 border-b border-white/[0.06]">
                  <span className="text-[#6C7585]">{t.emailLabel}</span>
                  <span dir="ltr" className="font-mono-tabular font-medium text-[#F3F5F8]">
                    {CONTACT.personalEmail}
                  </span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-white/[0.06]">
                  <span className="text-[#6C7585]">{t.phone1Label}</span>
                  <span dir="ltr" className="font-mono-tabular font-medium text-[#F3F5F8]">
                    {CONTACT.primaryPhone}
                  </span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-white/[0.06]">
                  <span className="text-[#6C7585]">{t.phone2Label}</span>
                  <span dir="ltr" className="font-mono-tabular font-medium text-[#F3F5F8]">
                    {CONTACT.secondaryPhone}
                  </span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-[#6C7585]">{t.websiteLabel}</span>
                  <span dir="ltr" className="font-mono-tabular font-medium text-[#60A5FA]">
                    {CONTACT.website}
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="mt-4 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={handleSaveVcf}
                  className="nx-btn-primary h-11 px-4 rounded-[10px] text-white font-medium text-[13px] flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <UserPlus className="w-4 h-4" strokeWidth={1.65} />
                  <span>{t.saveContact}</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleCopy(window.location.href, 'back-copy')}
                  className="nx-btn-quiet h-11 px-4 rounded-[10px] text-[#F3F5F8] font-medium text-[13px] flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Copy className="w-4 h-4 text-[#A1AAB8]" strokeWidth={1.65} />
                  <span>{t.copyLink}</span>
                </button>
              </div>
            </div>
          </article>
        </div>
      </main>
    </div>
  );
}
