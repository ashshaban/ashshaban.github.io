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
  ShieldCheck,
  Lock,
  Cpu,
  LucideIcon,
} from 'lucide-react';

// ============================================================================
// CLEAN VECTOR WHATSAPP ICON
// ============================================================================

function WhatsAppIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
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
  index: string;
  icon: LucideIcon;
  image: string;
  ar: {
    tab: string;
    title: string;
    summary: string;
    capabilities: string[];
    outcome: string;
  };
  en: {
    tab: string;
    title: string;
    summary: string;
    capabilities: string[];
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
  secondaryPhone: '01018477546',
  secondaryWhatsapp: '201018477546',
  personalEmail: 'm.shaban@nisronix.com',
  linkedinHandle: 'msalatmani',
  linkedinUrl: 'https://www.linkedin.com/in/msalatmani',
  companyEmail: 'info@nisronix.com',
  website: 'nisronix.com',
  companySocials: {
    linkedin: 'https://www.linkedin.com/company/nisronix/',
    facebook: 'https://www.facebook.com/nisronix',
  },
  mapsQuery: 'Ali El-Din Commercial Center 6th of October Giza Egypt',
};

const MODULES: NisronixModuleItem[] = [
  {
    id: 'workflows',
    index: '01',
    icon: Workflow,
    image: './assets/images/nx_m01_workflows.jpg',
    ar: {
      tab: 'العمليات',
      title: 'أتمتة دورة العمل المؤسسية',
      summary: 'ربط الإدارات ومسارات الاعتماد والطلبات في دورة رقمية موثّقة تقلل التدخل اليدوي والأخطاء التشغيلية.',
      capabilities: ['توجيه آلي للطلبات', 'مسارات اعتماد موثّقة', 'ربط مباشر مع قواعد البيانات'],
      outcome: 'انضباط تشغيلي أعلى وزمن إنجاز أقل عبر الإدارات',
    },
    en: {
      tab: 'Workflows',
      title: 'Institutional workflow automation',
      summary: 'Connect departments, approvals, and service pipelines in a single auditable flow with minimal manual handling.',
      capabilities: ['Automated routing', 'Auditable approvals', 'Direct database sync'],
      outcome: 'Consistent execution and faster turnaround across units',
    },
  },
  {
    id: 'agents',
    index: '02',
    icon: Bot,
    image: './assets/images/nx_m02_agents.jpg',
    ar: {
      tab: 'الوكلاء',
      title: 'الوكلاء الذكيون للخدمة والدعم',
      summary: 'مساعدون ثنائيو اللغة يردّون على الاستفسارات ويوجّهون الطلبات بدقة وفق اللوائح المعتمدة طوال اليوم.',
      capabilities: ['عربي وإنجليزي بدقة', 'التزام باللوائح المعتمدة', 'فرز وتوجيه تلقائي'],
      outcome: 'استجابة فورية ومنضبطة دون زيادة العبء الإداري',
    },
    en: {
      tab: 'Agents',
      title: 'Bilingual service and support agents',
      summary: 'Policy-aligned Arabic and English assistants that answer inquiries, verify requests, and route cases accurately.',
      capabilities: ['Bilingual accuracy', 'Policy guardrails', 'Structured intake'],
      outcome: 'Reliable around-the-clock response without added overhead',
    },
  },
  {
    id: 'knowledge',
    index: '03',
    icon: FileSearch,
    image: './assets/images/nx_m03_knowledge.jpg',
    ar: {
      tab: 'الوثائق',
      title: 'البحث المؤسسي المؤمّن في الوثائق',
      summary: 'استرجاع فوري للمعلومات من اللوائح والعقود والأرشيف مع ذكر المصدر الدقيق وعزل كامل للصلاحيات.',
      capabilities: ['فهرسة العقود واللوائح', 'إجابات موثّقة بالمصدر', 'عزل صلاحيات الإدارات'],
      outcome: 'وصول فوري للمعلومة مع بقاء الوثائق داخل بنيتكم',
    },
    en: {
      tab: 'Knowledge',
      title: 'Private document and archive intelligence',
      summary: 'Search regulations, contracts, and internal archives with exact source citations and role-based access control.',
      capabilities: ['Contracts & regulations', 'Source-cited answers', 'Role-based isolation'],
      outcome: 'Verified answers in seconds while records stay in-house',
    },
  },
  {
    id: 'analytics',
    index: '04',
    icon: BarChart3,
    image: './assets/images/nx_m04_analytics.jpg',
    ar: {
      tab: 'القرار',
      title: 'لوحات المتابعة ودعم القرار',
      summary: 'توحيد مؤشرات التشغيل والأداء والتكاليف في شاشة قيادية واحدة وتقارير دورية منتظمة للإدارة العليا.',
      capabilities: ['توحيد مصادر البيانات', 'تنبيهات انحراف المؤشرات', 'تقارير قيادية مجدولة'],
      outcome: 'قرارات مبنية على بيانات لحظية واضحة لا التقديرات',
    },
    en: {
      tab: 'Analytics',
      title: 'Executive monitoring and decision support',
      summary: 'Consolidate operational metrics, performance, and cost figures into one live leadership view and scheduled briefs.',
      capabilities: ['Unified data feeds', 'KPI variance alerts', 'Scheduled briefings'],
      outcome: 'Leadership decisions anchored in live verified figures',
    },
  },
  {
    id: 'integration',
    index: '05',
    icon: Layers,
    image: './assets/images/nx_m05_integration.jpg',
    ar: {
      tab: 'التكامل',
      title: 'التكامل مع البنية والأنظمة القائمة',
      summary: 'إضافة قدرات الذكاء الاصطناعي والربط البرمجي فوق أنظمة الـ ERP وقواعد البيانات الحالية دون تعطيل التشغيل.',
      capabilities: ['ربط APIs مع الـ ERP', 'مساعد مدمج داخل النظام', 'تشغيل دون توقف الخدمة'],
      outcome: 'تطوير قدرات المؤسسة فوق بنيتها الحالية دون إعادة بناء',
    },
    en: {
      tab: 'Integration',
      title: 'AI layer over existing infrastructure',
      summary: 'Deploy internal copilots and secure API bridges directly over active ERP and legacy databases with zero downtime.',
      capabilities: ['ERP & legacy APIs', 'Embedded copilots', 'Zero-downtime rollout'],
      outcome: 'Modernize critical operations without replacing core systems',
    },
  },
];

// ============================================================================
// MATHEMATICAL CAIRO MAMLUK SECURITY GUILLOCHE SVG BACKDROP (<6KB VECTOR)
// ============================================================================

function generateGuillochePaths(
  cx: number,
  cy: number,
  outerRadius: number,
  petals: number,
  rings: number
): string[] {
  const paths: string[] = [];
  for (let k = 0; k < rings; k++) {
    const tNorm = k / Math.max(1, rings - 1);
    const baseR = outerRadius * (0.44 + 0.56 * tNorm);
    const amp = outerRadius * (0.042 + 0.025 * Math.sin(tNorm * Math.PI));
    const phase = k * (Math.PI / petals) * 0.45;
    const pts: string[] = [];
    const steps = 180;
    for (let i = 0; i <= steps; i++) {
      const theta = (2 * Math.PI * i) / steps;
      const r =
        baseR +
        amp * Math.sin(petals * theta + phase) +
        amp * 0.32 * Math.cos(petals * 2 * theta);
      const x = cx + r * Math.cos(theta);
      const y = cy + r * Math.sin(theta);
      pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    paths.push(pts.join(' '));
  }
  return paths;
}

function generateMamlukStarPoints(cx: number, cy: number, radius: number, rot: number): string {
  const pts: string[] = [];
  const n = 12;
  for (let i = 0; i < n * 2; i++) {
    const ang = (Math.PI * i) / n + rot;
    const r = i % 2 === 0 ? radius : radius * 0.66;
    pts.push(`${(cx + r * Math.cos(ang)).toFixed(1)},${(cy + r * Math.sin(ang)).toFixed(1)}`);
  }
  return pts.join(' ');
}

function SovereignGuillocheBackdrop({
  isDark,
  isAr,
}: {
  isDark: boolean;
  isAr: boolean;
}) {
  const geometry = useMemo(() => {
    return {
      rightRosette: generateGuillochePaths(760, 410, 290, 12, 13),
      leftRosette: generateGuillochePaths(-40, 460, 220, 12, 10),
      topRosette: generateGuillochePaths(390, -50, 190, 8, 9),
      bottomRosette: generateGuillochePaths(720, 960, 230, 12, 10),
      starOuter: generateMamlukStarPoints(760, 410, 185, 0),
      starInner: generateMamlukStarPoints(760, 410, 145, Math.PI / 12),
    };
  }, []);

  const strokePrimary = isDark ? '#94A3B8' : '#334155';
  const strokeAccent = isDark ? '#C8AC70' : '#8A6F3B';

  return (
    <div
      className={`fixed inset-0 pointer-events-none overflow-hidden z-0 transition-colors duration-300 ${
        isDark
          ? 'bg-[#0B111D] nx-paper-grain-dark'
          : 'bg-[#F6F6F3] nx-paper-grain-light'
      }`}
      aria-hidden="true"
    >
      {/* Whisper-Thin Egyptian Tricolor Vertical Sovereign Margin */}
      <div
        className={`fixed top-0 bottom-0 w-[3px] flex z-20 ${
          isAr ? 'right-0' : 'left-0'
        }`}
      >
        <span className="flex-1 bg-[#A61C2B]" />
        <span className="flex-1 bg-white" />
        <span className="flex-1 bg-[#111827]" />
      </div>

      {/* Subtle Sovereign Optical Sheen Layer Beneath Mirror-Glass (Zero Neon Blobs) */}
      <div
        className={`nx-sovereign-aura absolute -top-28 -right-24 w-[420px] h-[420px] rounded-full blur-[80px] ${
          isDark ? 'opacity-20' : 'opacity-25'
        }`}
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(200,172,112,0.34) 0%, rgba(27,59,130,0.22) 45%, transparent 72%)'
            : 'radial-gradient(circle, rgba(27,59,130,0.16) 0%, rgba(158,126,66,0.10) 48%, transparent 72%)',
        }}
      />
      <div
        className={`nx-sovereign-aura absolute bottom-10 -left-24 w-[380px] h-[380px] rounded-full blur-[85px] ${
          isDark ? 'opacity-20' : 'opacity-20'
        }`}
        style={{
          animationDelay: '-9s',
          background: isDark
            ? 'radial-gradient(circle, rgba(27,59,130,0.40) 0%, transparent 72%)'
            : 'radial-gradient(circle, rgba(158,126,66,0.14) 0%, transparent 72%)',
        }}
      />

      {/* Archival Security Guilloche & 12-Point Cairo Mamluk Star (5%–7% opacity) */}
      <svg
        className="w-full h-full object-cover"
        viewBox="0 0 760 1000"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Subtle archival cotton paper fiber flecks */}
        <g opacity={isDark ? 0.14 : 0.20} strokeLinecap="round" fill="none">
          <path d="M 150 140 q 5 -3 9 -1" stroke={strokePrimary} strokeWidth="0.8" />
          <path d="M 520 210 q -4 4 -2 8" stroke={strokeAccent} strokeWidth="0.7" />
          <path d="M 210 510 q 6 2 10 -2" stroke={strokePrimary} strokeWidth="0.7" />
          <path d="M 610 660 q -5 -2 -8 3" stroke="#A61C2B" strokeWidth="0.65" opacity="0.55" />
          <path d="M 120 790 q 7 -1 11 4" stroke={strokeAccent} strokeWidth="0.7" />
        </g>

        <g fill="none" stroke={strokePrimary} strokeWidth="0.85" opacity={isDark ? 0.08 : 0.075}>
          {geometry.rightRosette.map((pts, i) => (
            <polyline key={`r-${i}`} points={pts} />
          ))}
          {geometry.leftRosette.map((pts, i) => (
            <polyline key={`l-${i}`} points={pts} />
          ))}
          {geometry.topRosette.map((pts, i) => (
            <polyline key={`t-${i}`} points={pts} />
          ))}
          {geometry.bottomRosette.map((pts, i) => (
            <polyline key={`b-${i}`} points={pts} />
          ))}
        </g>

        {/* Subtle 12-Point Cairo Algorithmic Star Accent */}
        <g fill="none" stroke={strokeAccent} strokeWidth="0.85" opacity={isDark ? 0.11 : 0.095}>
          <polygon points={geometry.starOuter} />
          <polygon points={geometry.starInner} />
          <circle cx="760" cy="410" r="205" strokeWidth="0.6" />
        </g>
      </svg>
    </div>
  );
}

// ============================================================================
// REAL ISO-COMPLIANT SCANNABLE QR CODE (REED-SOLOMON LEVEL H)
// ============================================================================

function ScannableBrandedQrCode({
  value,
  logoUrl,
  size = 204,
}: {
  value: string;
  logoUrl: string;
  size?: number;
}) {
  return (
    <div className="inline-flex items-center justify-center rounded-2xl bg-white p-4 border border-slate-200 shadow-xs">
      <QRCodeSVG
        value={value}
        size={size}
        bgColor="#FFFFFF"
        fgColor="#0F172A"
        level="H"
        marginSize={1}
        imageSettings={{
          src: logoUrl,
          height: 42,
          width: 42,
          excavate: true,
        }}
      />
    </div>
  );
}

// ============================================================================
// MAIN APPLICATION
// ============================================================================

export default function App() {
  const [lang, setLang] = useState<Language>('ar');
  const [theme, setTheme] = useState<SurfaceTheme>('light');
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [qrMode, setQrMode] = useState<QrMode>('url');
  const [selectedModuleId, setSelectedModuleId] = useState<ModuleId>('workflows');
  const [avatarError, setAvatarError] = useState<boolean>(false);
  const [toast, setToast] = useState<string | null>(null);
  const [contactSaved, setContactSaved] = useState<boolean>(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Smart Inquiry Drawer state
  const [isInquiryOpen, setIsInquiryOpen] = useState<boolean>(false);
  const [inquiryModuleId, setInquiryModuleId] = useState<ModuleId>('workflows');
  const [inquiryName, setInquiryName] = useState<string>('');
  const [inquiryCompany, setInquiryCompany] = useState<string>('');
  const [inquiryNote, setInquiryNote] = useState<string>('');
  const [inquiryWaLine, setInquiryWaLine] = useState<'primary' | 'secondary'>('primary');

  // PWA Install Prompt
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const isAr = lang === 'ar';
  const isDark = theme === 'dark';

  const selectedModule = useMemo(
    () => MODULES.find((m) => m.id === selectedModuleId) ?? MODULES[0],
    [selectedModuleId]
  );

  const publicCardUrl = useMemo(() => {
    if (typeof window === 'undefined') return 'https://moshaban.me';
    const host = window.location.hostname;
    if (!host || host === 'localhost' || host === '127.0.0.1') {
      return 'https://moshaban.me';
    }
    return `${window.location.origin}${window.location.pathname}`;
  }, []);

  const vCardContent = useMemo(
    () =>
      [
        'BEGIN:VCARD',
        'VERSION:3.0',
        'N:Shaban;Mohamed;;;Eng.',
        'FN:Eng. Mohamed Shaban | CEO — Nisronix',
        'ORG:Nisronix',
        'TITLE:Founder & CEO',
        `TEL;TYPE=CELL,VOICE,PREF:+201121891913`,
        `TEL;TYPE=CELL,VOICE:+201018477546`,
        `EMAIL;TYPE=WORK,INTERNET:${CONTACT.personalEmail}`,
        `EMAIL;TYPE=WORK,INTERNET:${CONTACT.companyEmail}`,
        `URL:https://${CONTACT.website}`,
        `URL:${CONTACT.linkedinUrl}`,
        `ADR;TYPE=WORK:;;Ali El-Din Center;6th of October;Giza;;Egypt`,
        'NOTE:Nisronix — AI Operations, Institutional Workflows & Sovereign Systems',
        'END:VCARD',
      ].join('\r\n'),
    []
  );

  const t = useMemo(
    () =>
      isAr
        ? {
            brandName: 'Nisronix',
            brandSub: 'نسرونكس للأنظمة والذكاء الاصطناعي',
            name: 'م. محمد شعبان',
            roleLine: 'المؤسس والرئيس التنفيذي · Founder & CEO',
            slogan:
              'نهندس أنظمة ذكاء اصطناعي وأتمتة تشغيلية عالية الاعتمادية، تعمل داخل بنيتكم بأعلى معايير الأمان والحوكمة.',
            flipBtn: 'رمز QR',
            backBtn: 'العودة',
            saveContact: 'حفظ التواصل',
            bookCall: 'طلب اجتماع',
            share: 'مشاركة',
            installApp: 'تثبيت',
            address: 'مركز علي الدين، 6 أكتوبر، الجيزة',
            officialPagesLabel: 'القنوات الرسمية',
            governanceHeader: 'معايير التشغيل والاعتماد',
            governanceItems: [
              {
                icon: Lock,
                title: 'الاستضافة المعزولة',
                desc: 'تشغيل كامل داخل بنيتكم (On-Premise) أو سحابة خاصة دون خروج البيانات.',
              },
              {
                icon: ShieldCheck,
                title: 'الحوكمة وسجل التدقيق',
                desc: 'فصل دقيق للصلاحيات مع سجل تدقيق كامل (Audit Trail) لكل إجراء.',
              },
              {
                icon: Cpu,
                title: 'التكامل دون تعطيل',
                desc: 'الربط المباشر مع الأنظمة وقواعد البيانات القائمة دون إعادة بناء.',
              },
            ],
            modulesHeader: 'مجالات العمل والأنظمة',
            outcomeLabel: 'الأثر التشغيلي:',
            requestModuleCta: 'طلب عرض فني لهذا المسار',
            qrModeUrl: 'رابط البطاقة',
            qrModeVcard: 'حفظ مباشر vCard',
            qrHint: 'وجّه كاميرا الهاتف لمسح الرمز مباشرة',
            copyLink: 'نسخ الرابط',
            footerGroup: 'نسرونكس للأنظمة والذكاء الاصطناعي | Nisronix',
            copiedMsg: 'تم النسخ',
            vcfSavedMsg: 'تم تحميل بطاقة التواصل',
            drawerTitle: 'طلب عرض فني أو تنسيق اجتماع',
            drawerSub: 'حدّد المسار المطلوب وأدخل بياناتك لتجهيز رسالة مباشرة ومنظمة.',
            pickModuleLabel: 'المسار المطلوب',
            namePlaceholder: 'الاسم والصفة الوظيفية',
            companyPlaceholder: 'الجهة أو المؤسسة',
            notePlaceholder: 'نبذة مختصرة عن النطاق أو الاحتياج (اختياري)',
            waLineLabel: 'رقم التواصل المباشر (واتساب)',
            sendViaWa: 'إرسال عبر واتساب',
            sendViaEmail: 'إرسال بالبريد الرسمي',
          }
        : {
            brandName: 'Nisronix',
            brandSub: 'Smart Systems & AI',
            name: 'Eng. Mohamed Shaban',
            roleLine: 'Founder & CEO — Nisronix',
            slogan:
              'We engineer dependable AI operations and workflow infrastructure built to run cleanly inside sovereign and enterprise environments.',
            flipBtn: 'QR Code',
            backBtn: 'Back',
            saveContact: 'Save contact',
            bookCall: 'Book briefing',
            share: 'Share',
            installApp: 'Install',
            address: 'Ali El-Din Center, 6th of October, Giza',
            officialPagesLabel: 'Official channels',
            governanceHeader: 'Deployment and governance',
            governanceItems: [
              {
                icon: Lock,
                title: 'Isolated deployment',
                desc: 'Runs fully on-premise or in a private cloud with data kept inside your perimeter.',
              },
              {
                icon: ShieldCheck,
                title: 'Access and audit trail',
                desc: 'Strict role-based permissions with an immutable audit log for every action.',
              },
              {
                icon: Cpu,
                title: 'Zero-disruption integration',
                desc: 'Connects directly to existing ERP and databases without replacing core systems.',
              },
            ],
            modulesHeader: 'Core systems',
            outcomeLabel: 'Operational impact:',
            requestModuleCta: 'Request technical brief',
            qrModeUrl: 'Card URL',
            qrModeVcard: 'Direct vCard',
            qrHint: 'Point your phone camera to scan directly',
            copyLink: 'Copy link',
            footerGroup: 'Nisronix Smart Systems & AI · Cairo, Egypt',
            copiedMsg: 'Copied',
            vcfSavedMsg: 'Contact file saved',
            drawerTitle: 'Request a briefing or technical scope',
            drawerSub: 'Select a capability and enter your details to prepare a direct message.',
            pickModuleLabel: 'Capability',
            namePlaceholder: 'Full name and title',
            companyPlaceholder: 'Organization or authority',
            notePlaceholder: 'Brief note on scope or environment (optional)',
            waLineLabel: 'Direct WhatsApp line',
            sendViaWa: 'Send via WhatsApp',
            sendViaEmail: 'Send via official email',
          },
    [isAr]
  );

  const handleFlipToggle = (targetState: boolean) => {
    setIsFlipped(targetState);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2200);
  };

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const el = document.createElement('textarea');
      el.value = text;
      el.style.position = 'fixed';
      el.style.opacity = '0';
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
    }
    setCopiedKey(key);
    showToast(t.copiedMsg);
    window.setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 1600);
  };

  const handleSaveVcf = () => {
    const blob = new Blob([vCardContent], { type: 'text/vcard;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Eng_Mohamed_Shaban_CEO_Nisronix.vcf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setContactSaved(true);
    showToast(t.vcfSavedMsg);
    window.setTimeout(() => setContactSaved(false), 3000);
  };

  const handleShare = async () => {
    const shareData = {
      title: `${t.name} | ${t.brandName}`,
      text: `${t.name} — ${t.roleLine}`,
      url: publicCardUrl,
    };
    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // Fallback to copy
      }
    }
    handleCopy(publicCardUrl, 'share');
  };

  const handleInstallPwa = async () => {
    if (!installPrompt) return;
    await installPrompt.prompt();
    await installPrompt.userChoice;
    setInstallPrompt(null);
  };

  const openInquiryForModule = (modId: ModuleId) => {
    setInquiryModuleId(modId);
    setIsInquiryOpen(true);
  };

  const buildInquiryMessage = () => {
    const mod = MODULES.find((m) => m.id === inquiryModuleId) ?? MODULES[0];
    const modTitle = isAr ? `${mod.index} — ${mod.ar.title}` : `${mod.index} — ${mod.en.title}`;
    const nameStr = inquiryName.trim();
    const companyStr = inquiryCompany.trim();
    const noteStr = inquiryNote.trim();

    if (isAr) {
      const lines = [
        'تحية طيبة م. محمد،',
        `نرغب في تنسيق اجتماع أو استعراض فني بخصوص: ${modTitle}`,
      ];
      if (nameStr) lines.push(`الاسم: ${nameStr}`);
      if (companyStr) lines.push(`الجهة / المؤسسة: ${companyStr}`);
      if (noteStr) lines.push(`النطاق المقترح: ${noteStr}`);
      return lines.join('\n');
    }

    const lines = [
      'Hello Eng. Mohamed,',
      `We would like to coordinate a briefing regarding: ${modTitle}`,
    ];
    if (nameStr) lines.push(`Name: ${nameStr}`);
    if (companyStr) lines.push(`Organization: ${companyStr}`);
    if (noteStr) lines.push(`Scope note: ${noteStr}`);
    return lines.join('\n');
  };

  const handleSendInquiryWhatsApp = () => {
    const msg = buildInquiryMessage();
    const targetWa =
      inquiryWaLine === 'primary' ? CONTACT.primaryWhatsapp : CONTACT.secondaryWhatsapp;
    window.open(
      `https://wa.me/${targetWa}?text=${encodeURIComponent(msg)}`,
      '_blank',
      'noopener,noreferrer'
    );
    setIsInquiryOpen(false);
  };

  const handleSendInquiryEmail = () => {
    const mod = MODULES.find((m) => m.id === inquiryModuleId) ?? MODULES[0];
    const subject = isAr
      ? `طلب عرض فني — ${mod.ar.title} | نسرونكس`
      : `Technical briefing request — ${mod.en.title} | Nisronix`;
    const body = buildInquiryMessage();
    window.location.href = `mailto:${CONTACT.personalEmail}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    setIsInquiryOpen(false);
  };

  const moduleCopy = isAr ? selectedModule.ar : selectedModule.en;
  const SelectedIcon = selectedModule.icon;

  const panelClass = isDark ? 'nx-panel-dark' : 'nx-panel-light';
  const chromeClass = isDark ? 'nx-chrome-dark' : 'nx-chrome-light';
  const rowClass = isDark ? 'nx-row-dark' : 'nx-row-light';
  const primaryBtnClass = isDark ? 'nx-btn-sovereign-dark' : 'nx-btn-sovereign-light';

  const textMain = isDark ? 'text-slate-100' : 'text-[#0F172A]';
  const textSecondary = isDark ? 'text-slate-300' : 'text-[#334155]';
  const textMuted = isDark ? 'text-slate-400' : 'text-[#64748B]';
  const accentText = isDark ? 'text-[#C8AC70]' : 'text-[#1B3B82]';

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className={`min-h-screen w-full relative overflow-x-hidden transition-colors duration-300 ${textMain}`}
    >
      {/* Mathematical Sovereign Security Guilloche + Egyptian Tricolor Margin */}
      <SovereignGuillocheBackdrop isDark={isDark} isAr={isAr} />

      {/* Quiet Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            role="status"
            aria-live="polite"
            className="fixed top-4 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 bg-[#0F172A] text-white border border-white/15 shadow-lg"
          >
            <Check className="w-3.5 h-3.5 text-[#C8AC70]" />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =================================================================
          SMART BRIEFING / INQUIRY DRAWER
      ================================================================== */}
      <AnimatePresence>
        {isInquiryOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setIsInquiryOpen(false)}
            className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-3 sm:p-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 14 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className={`w-full max-w-[440px] rounded-2xl p-5 border ${
                isDark
                  ? 'bg-[#101827] border-white/12 text-white'
                  : 'bg-white border-slate-200 text-[#0F172A]'
              } shadow-2xl`}
            >
              <div className="flex items-start justify-between gap-3 pb-3.5 border-b border-slate-400/20">
                <div>
                  <h3 className={`text-base font-semibold ${textMain}`}>{t.drawerTitle}</h3>
                  <p className={`text-xs mt-1 leading-relaxed ${textMuted}`}>{t.drawerSub}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsInquiryOpen(false)}
                  aria-label="Close"
                  className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 cursor-pointer border ${
                    isDark
                      ? 'border-white/12 text-slate-300 hover:bg-white/5'
                      : 'border-slate-200 text-slate-500 hover:bg-slate-50'
                  }`}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-4">
                <label className={`block text-xs font-medium mb-2 ${textSecondary}`}>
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
                        className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer border ${
                          active
                            ? isDark
                              ? 'bg-[#F8FAFC] text-[#0B111D] border-[#F8FAFC]'
                              : 'bg-[#0F172A] text-white border-[#0F172A]'
                            : isDark
                              ? 'bg-white/[0.03] border-white/10 text-slate-300 hover:border-white/25'
                              : 'bg-[#F9F9F7] border-slate-200 text-[#334155] hover:border-slate-300'
                        }`}
                      >
                        <span className="font-mono-tabular opacity-70">{m.index}</span>
                        {' · '}
                        {isAr ? m.ar.tab : m.en.tab}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-4 space-y-2.5">
                <input
                  type="text"
                  value={inquiryName}
                  onChange={(e) => setInquiryName(e.target.value)}
                  placeholder={t.namePlaceholder}
                  className={`w-full h-10 px-3 rounded-lg text-xs border outline-none transition-colors ${
                    isDark
                      ? 'bg-[#0B111D] border-white/12 text-white placeholder:text-slate-500 focus:border-[#C8AC70]'
                      : 'bg-[#F9F9F7] border-slate-200 text-[#0F172A] placeholder:text-slate-400 focus:border-[#1B3B82]'
                  }`}
                />
                <input
                  type="text"
                  value={inquiryCompany}
                  onChange={(e) => setInquiryCompany(e.target.value)}
                  placeholder={t.companyPlaceholder}
                  className={`w-full h-10 px-3 rounded-lg text-xs border outline-none transition-colors ${
                    isDark
                      ? 'bg-[#0B111D] border-white/12 text-white placeholder:text-slate-500 focus:border-[#C8AC70]'
                      : 'bg-[#F9F9F7] border-slate-200 text-[#0F172A] placeholder:text-slate-400 focus:border-[#1B3B82]'
                  }`}
                />
                <textarea
                  rows={2}
                  value={inquiryNote}
                  onChange={(e) => setInquiryNote(e.target.value)}
                  placeholder={t.notePlaceholder}
                  className={`w-full p-3 rounded-lg text-xs border outline-none resize-none transition-colors ${
                    isDark
                      ? 'bg-[#0B111D] border-white/12 text-white placeholder:text-slate-500 focus:border-[#C8AC70]'
                      : 'bg-[#F9F9F7] border-slate-200 text-[#0F172A] placeholder:text-slate-400 focus:border-[#1B3B82]'
                  }`}
                />
              </div>

              <div className="mt-3.5 flex items-center justify-between gap-2">
                <span className={`text-xs ${textMuted}`}>{t.waLineLabel}</span>
                <div
                  dir="ltr"
                  className={`inline-flex p-0.5 rounded-lg border ${
                    isDark ? 'bg-[#0B111D] border-white/10' : 'bg-[#F6F6F3] border-slate-200'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setInquiryWaLine('primary')}
                    className={`px-2 py-1 rounded-md text-[11px] font-mono-tabular font-medium cursor-pointer transition-colors ${
                      inquiryWaLine === 'primary'
                        ? isDark
                          ? 'bg-[#F8FAFC] text-[#0B111D]'
                          : 'bg-[#0F172A] text-white'
                        : textMuted
                    }`}
                  >
                    {CONTACT.primaryPhone}
                  </button>
                  <button
                    type="button"
                    onClick={() => setInquiryWaLine('secondary')}
                    className={`px-2 py-1 rounded-md text-[11px] font-mono-tabular font-medium cursor-pointer transition-colors ${
                      inquiryWaLine === 'secondary'
                        ? isDark
                          ? 'bg-[#F8FAFC] text-[#0B111D]'
                          : 'bg-[#0F172A] text-white'
                        : textMuted
                    }`}
                  >
                    {CONTACT.secondaryPhone}
                  </button>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={handleSendInquiryWhatsApp}
                  className={`${primaryBtnClass} h-10 text-xs`}
                >
                  <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
                  <span>{t.sendViaWa}</span>
                </button>
                <button
                  type="button"
                  onClick={handleSendInquiryEmail}
                  className={`${rowClass} h-10 rounded-[10px] text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer ${textMain}`}
                >
                  <Send className="w-3.5 h-3.5 shrink-0" />
                  <span>{t.sendViaEmail}</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =================================================================
          MAIN CENTERED EXECUTIVE SHELL
      ================================================================== */}
      <main className="relative z-10 w-full max-w-[468px] mx-auto px-4 pt-4 pb-28">
        {/* Quiet Institutional Top Bar */}
        <header
          className={`no-print mb-4 px-3.5 py-2.5 rounded-xl flex items-center justify-between gap-2 ${chromeClass}`}
        >
          <div className="inline-flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center p-1 shrink-0">
              <img
                src={ASSETS.logoDark}
                alt="Nisronix"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="leading-tight min-w-0">
              <div className={`text-[14px] font-semibold tracking-tight ${textMain}`}>
                {t.brandName}
              </div>
              <div className={`text-[11px] truncate ${textMuted}`}>{t.brandSub}</div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {installPrompt && (
              <button
                type="button"
                onClick={handleInstallPwa}
                aria-label={t.installApp}
                title={t.installApp}
                className={`${rowClass} h-8 w-8 rounded-lg flex items-center justify-center cursor-pointer ${textSecondary}`}
              >
                <Download className="w-3.5 h-3.5" />
              </button>
            )}

            <button
              type="button"
              onClick={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className={`${rowClass} h-8 w-8 rounded-lg flex items-center justify-center cursor-pointer ${textSecondary}`}
            >
              {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </button>

            <button
              type="button"
              onClick={() => setLang((prev) => (prev === 'ar' ? 'en' : 'ar'))}
              className={`${rowClass} h-8 px-2.5 rounded-lg text-xs font-semibold cursor-pointer ${textMain}`}
            >
              {isAr ? 'EN' : 'عربي'}
            </button>

            <button
              type="button"
              onClick={() => handleFlipToggle(!isFlipped)}
              aria-pressed={isFlipped}
              className={`${primaryBtnClass} h-8 px-2.5 text-xs`}
            >
              {isFlipped ? (
                <>
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{t.backBtn}</span>
                </>
              ) : (
                <>
                  <QrCode className="w-3.5 h-3.5" />
                  <span>{t.flipBtn}</span>
                </>
              )}
            </button>
          </div>
        </header>

        {/* Flip Stage */}
        <div className="nx-flip-scene">
          <div className={`nx-flip-stage ${isFlipped ? 'is-flipped' : ''}`}>
            {/* =============================================================
                FRONT FACE
            ============================================================== */}
            <article
              aria-hidden={isFlipped}
              className={`nx-flip-face space-y-4 ${
                isFlipped ? 'pointer-events-none select-none' : ''
              }`}
            >
              {/* 1. Executive Identity Panel (Zero Pills, Zero Slop) */}
              <section className={`${panelClass} rounded-2xl p-5 overflow-hidden relative`}>
                <div className="flex items-start gap-4">
                  <div
                    className={`w-[74px] h-[74px] rounded-xl overflow-hidden shrink-0 border ${
                      isDark ? 'border-white/15 bg-slate-900' : 'border-slate-200 bg-slate-100'
                    }`}
                  >
                    {!avatarError ? (
                      <img
                        src={ASSETS.avatar}
                        alt={t.name}
                        referrerPolicy="no-referrer"
                        onError={() => setAvatarError(true)}
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-base font-semibold text-slate-600">
                        MS
                      </div>
                    )}
                  </div>

                  <div className="min-w-0 flex-1 pt-0.5">
                    <h1 className={`text-[20px] font-semibold tracking-tight leading-snug ${textMain}`}>
                      {t.name}
                    </h1>
                    <p className={`text-[13px] font-medium mt-0.5 ${accentText}`}>
                      {t.roleLine}
                    </p>
                  </div>
                </div>

                <p className={`text-[13px] mt-4 leading-relaxed ${textSecondary}`}>
                  {t.slogan}
                </p>

                {/* Primary & Secondary Action Pair */}
                <div className="mt-5 pt-4 border-t border-slate-400/15 grid grid-cols-12 gap-2">
                  <button
                    type="button"
                    onClick={handleSaveVcf}
                    className={`${primaryBtnClass} col-span-5 h-10 px-2.5 text-xs`}
                  >
                    {contactSaved ? (
                      <UserCheck className="w-4 h-4 shrink-0" />
                    ) : (
                      <UserPlus className="w-4 h-4 shrink-0" />
                    )}
                    <span className="truncate">{t.saveContact}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => openInquiryForModule(selectedModuleId)}
                    className={`${rowClass} col-span-5 h-10 px-2.5 rounded-[10px] text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer ${textMain}`}
                  >
                    <CalendarCheck className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{t.bookCall}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleShare}
                    aria-label={t.share}
                    className={`${rowClass} col-span-2 h-10 rounded-[10px] flex items-center justify-center cursor-pointer ${textSecondary}`}
                  >
                    <Share2 className="w-4 h-4" />
                  </button>
                </div>
              </section>

              {/* 2. Direct Executive Contact Ledger */}
              <section className={`${panelClass} rounded-2xl p-4 space-y-2`}>
                {/* Official Personal Email */}
                <div className={`${rowClass} flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl`}>
                  <a
                    href={`mailto:${CONTACT.personalEmail}`}
                    className="flex items-center gap-3 min-w-0 flex-1"
                  >
                    <Mail className={`w-4 h-4 shrink-0 ${textMuted}`} />
                    <span
                      dir="ltr"
                      className={`text-[13px] font-medium font-mono-tabular truncate ${textMain}`}
                    >
                      {CONTACT.personalEmail}
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(CONTACT.personalEmail, 'email')}
                    aria-label="Copy email"
                    className={`p-1.5 rounded-lg cursor-pointer transition-colors ${textMuted} hover:${textMain}`}
                  >
                    {copiedKey === 'email' ? (
                      <Check className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                {/* Primary Mobile (Call + WhatsApp + Copy) */}
                <div className={`${rowClass} flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl`}>
                  <a
                    href={`tel:${CONTACT.primaryPhone}`}
                    className="flex items-center gap-3 min-w-0 flex-1"
                  >
                    <Phone className={`w-4 h-4 shrink-0 ${textMuted}`} />
                    <span
                      dir="ltr"
                      className={`text-[13px] font-medium font-mono-tabular ${textMain}`}
                    >
                      {CONTACT.primaryPhone}
                    </span>
                  </a>
                  <div className="flex items-center gap-1 shrink-0">
                    <a
                      href={`https://wa.me/${CONTACT.primaryWhatsapp}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="WhatsApp primary"
                      className="p-1.5 rounded-lg text-emerald-600 hover:bg-emerald-500/10 transition-colors"
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(CONTACT.primaryPhone, 'phone1')}
                      aria-label="Copy primary number"
                      className={`p-1.5 rounded-lg cursor-pointer transition-colors ${textMuted}`}
                    >
                      {copiedKey === 'phone1' ? (
                        <Check className="w-4 h-4 text-emerald-600" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Secondary Mobile (Call + WhatsApp + Copy) */}
                <div className={`${rowClass} flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl`}>
                  <a
                    href={`tel:${CONTACT.secondaryPhone}`}
                    className="flex items-center gap-3 min-w-0 flex-1"
                  >
                    <Phone className={`w-4 h-4 shrink-0 ${textMuted}`} />
                    <span
                      dir="ltr"
                      className={`text-[13px] font-medium font-mono-tabular ${textMain}`}
                    >
                      {CONTACT.secondaryPhone}
                    </span>
                  </a>
                  <div className="flex items-center gap-1 shrink-0">
                    <a
                      href={`https://wa.me/${CONTACT.secondaryWhatsapp}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="WhatsApp secondary"
                      className="p-1.5 rounded-lg text-emerald-600 hover:bg-emerald-500/10 transition-colors"
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(CONTACT.secondaryPhone, 'phone2')}
                      aria-label="Copy secondary number"
                      className={`p-1.5 rounded-lg cursor-pointer transition-colors ${textMuted}`}
                    >
                      {copiedKey === 'phone2' ? (
                        <Check className="w-4 h-4 text-emerald-600" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Official Corporate Website (Full Row) */}
                <a
                  href={`https://${CONTACT.website}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${rowClass} flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Globe className={`w-4 h-4 shrink-0 ${textMuted}`} />
                    <span dir="ltr" className={`text-[13px] font-medium font-mono-tabular truncate ${textMain}`}>
                      {CONTACT.website}
                    </span>
                  </div>
                  <ArrowUpRight className={`w-3.5 h-3.5 shrink-0 ${textMuted}`} />
                </a>

                {/* Corporate Email & Executive LinkedIn Grid */}
                <div className="grid grid-cols-2 gap-2 pt-0.5">
                  <button
                    type="button"
                    onClick={() => handleCopy(CONTACT.companyEmail, 'companyEmail')}
                    className={`${rowClass} flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl cursor-pointer`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <Building2 className={`w-4 h-4 shrink-0 ${textMuted}`} />
                      <span dir="ltr" className={`text-xs font-medium font-mono-tabular truncate ${textMain}`}>
                        {CONTACT.companyEmail}
                      </span>
                    </div>
                    {copiedKey === 'companyEmail' ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    ) : (
                      <Copy className={`w-3.5 h-3.5 shrink-0 ${textMuted}`} />
                    )}
                  </button>

                  <a
                    href={CONTACT.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${rowClass} flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <Linkedin className={`w-4 h-4 shrink-0 ${textMuted}`} />
                      <span dir="ltr" className={`text-xs font-medium font-mono-tabular truncate ${textMain}`}>
                        in/{CONTACT.linkedinHandle}
                      </span>
                    </div>
                    <ArrowUpRight className={`w-3.5 h-3.5 shrink-0 ${textMuted}`} />
                  </a>
                </div>

                {/* Official Nisronix Channels */}
                <div className={`${rowClass} flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl`}>
                  <span className={`text-xs font-medium ${textMuted}`}>{t.officialPagesLabel}</span>
                  <div className="flex items-center gap-3">
                    <a
                      href={CONTACT.companySocials.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1.5 text-xs font-medium transition-colors ${textSecondary} hover:${textMain}`}
                    >
                      <Linkedin className="w-3.5 h-3.5" />
                      <span>{isAr ? 'لينكدان الشركة' : 'Nisronix LinkedIn'}</span>
                    </a>
                    <span className={`text-xs ${textMuted}`}>·</span>
                    <a
                      href={CONTACT.companySocials.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1.5 text-xs font-medium transition-colors ${textSecondary} hover:${textMain}`}
                    >
                      <Facebook className="w-3.5 h-3.5" />
                      <span>Facebook</span>
                    </a>
                  </div>
                </div>

                {/* Office Location */}
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    CONTACT.mapsQuery
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${rowClass} flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <MapPin className={`w-4 h-4 shrink-0 ${textMuted}`} />
                    <span className={`text-xs font-medium truncate ${textSecondary}`}>
                      {t.address}
                    </span>
                  </div>
                  <ExternalLink className={`w-3.5 h-3.5 shrink-0 ${textMuted}`} />
                </a>
              </section>

              {/* 3. Sovereign Deployment & Governance Architecture */}
              <section className={`${panelClass} rounded-2xl p-5`}>
                <h2 className={`text-[13px] font-semibold mb-3.5 ${textMain}`}>
                  {t.governanceHeader}
                </h2>
                <div className="divide-y divide-slate-400/15">
                  {t.governanceItems.map((item, idx) => {
                    const GovIcon = item.icon;
                    return (
                      <div
                        key={idx}
                        className={`flex items-start gap-3 ${idx === 0 ? 'pb-3' : idx === t.governanceItems.length - 1 ? 'pt-3' : 'py-3'}`}
                      >
                        <GovIcon className={`w-4 h-4 shrink-0 mt-0.5 ${accentText}`} />
                        <div className="min-w-0">
                          <div className={`text-[13px] font-semibold ${textMain}`}>
                            {item.title}
                          </div>
                          <p className={`text-xs mt-0.5 leading-relaxed ${textMuted}`}>
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* 4. Core Systems & Capabilities (Quiet Tab Architecture — Zero Pill Clutter) */}
              <section className={`${panelClass} rounded-2xl p-5`}>
                <div className="flex items-center justify-between mb-3.5">
                  <h2 className={`text-[13px] font-semibold ${textMain}`}>{t.modulesHeader}</h2>
                  <span dir="ltr" className={`text-[11px] font-mono-tabular ${textMuted}`}>
                    {selectedModule.index} / 05
                  </span>
                </div>

                {/* Spring-Animated Sovereign Mirror-Glass Tab Strip */}
                <div
                  className={`grid grid-cols-5 gap-1 p-1 rounded-xl border ${
                    isDark ? 'bg-[#090F1A]/85 border-white/10' : 'bg-[#EFEFE9]/90 border-slate-200/80'
                  }`}
                  role="tablist"
                >
                  {MODULES.map((mod) => {
                    const active = selectedModuleId === mod.id;
                    const label = isAr ? mod.ar.tab : mod.en.tab;
                    return (
                      <button
                        key={mod.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSelectedModuleId(mod.id)}
                        className={`relative py-2 px-1 rounded-lg text-[11px] font-medium transition-colors cursor-pointer truncate ${
                          active
                            ? isDark
                              ? 'text-white font-semibold'
                              : 'text-[#0F172A] font-semibold'
                            : `${textMuted} hover:${textMain}`
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="sovereignActiveTab"
                            transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                            className={`absolute inset-0 rounded-lg border ${
                              isDark
                                ? 'bg-[#18243A] border-[#C8AC70]/35 shadow-xs'
                                : 'bg-white border-slate-200 shadow-xs'
                            }`}
                          />
                        )}
                        <span className="relative z-10">{label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Active Module Panel */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedModule.id}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                    className={`mt-3.5 rounded-xl overflow-hidden border ${
                      isDark ? 'bg-[#0D1524] border-white/10' : 'bg-white border-slate-200/90'
                    }`}
                  >
                    {/* Clean Illustration Frame (No Sticker Badge Overlay) */}
                    <div className="h-36 w-full bg-white flex items-center justify-center p-3 border-b border-slate-200/80">
                      <img
                        src={selectedModule.image}
                        alt={moduleCopy.title}
                        referrerPolicy="no-referrer"
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>

                    <div className="p-4">
                      <div className="flex items-center gap-2">
                        <SelectedIcon className={`w-4 h-4 shrink-0 ${accentText}`} />
                        <h3 className={`text-[14px] font-semibold ${textMain}`}>
                          {moduleCopy.title}
                        </h3>
                      </div>

                      <p className={`text-xs mt-1.5 leading-relaxed ${textSecondary}`}>
                        {moduleCopy.summary}
                      </p>

                      {/* Quiet Inline Deliverables Line (No Pill Spam) */}
                      <p className={`text-[11.5px] mt-3 leading-relaxed ${textMuted}`}>
                        {moduleCopy.capabilities.join('  ·  ')}
                      </p>

                      <div className="mt-3 pt-2.5 border-t border-slate-400/15 text-xs">
                        <span className={`font-semibold ${accentText}`}>{t.outcomeLabel} </span>
                        <span className={textMain}>{moduleCopy.outcome}</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => openInquiryForModule(selectedModule.id)}
                        className={`${rowClass} mt-3.5 w-full h-9 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer ${textMain}`}
                      >
                        <CalendarCheck className="w-3.5 h-3.5 shrink-0" />
                        <span>{t.requestModuleCta}</span>
                      </button>
                    </div>
                  </motion.div>
                </AnimatePresence>

                <p className={`mt-4 text-center text-[11px] ${textMuted}`}>
                  {t.footerGroup}
                </p>
              </section>
            </article>

            {/* =============================================================
                BACK FACE — EXECUTIVE QR PASS
            ============================================================== */}
            <article
              aria-hidden={!isFlipped}
              className={`nx-flip-face nx-flip-back ${
                !isFlipped ? 'pointer-events-none select-none' : ''
              }`}
            >
              <section className={`${panelClass} rounded-2xl p-6 text-center`}>
                <div className="inline-flex items-center gap-2 mb-2">
                  <Scan className={`w-4 h-4 ${accentText}`} />
                  <span className={`text-xs font-semibold ${accentText}`}>
                    {t.brandName} · QR
                  </span>
                </div>

                <h2 className={`text-lg font-semibold ${textMain}`}>{t.name}</h2>
                <p className={`text-xs mt-0.5 ${textMuted}`}>{t.roleLine}</p>

                {/* QR Mode Switch */}
                <div
                  className={`mt-4 inline-flex p-1 rounded-lg border ${
                    isDark ? 'bg-[#0B111D] border-white/10' : 'bg-[#F3F3EF] border-slate-200'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setQrMode('url')}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-colors ${
                      qrMode === 'url'
                        ? isDark
                          ? 'bg-[#182338] text-white'
                          : 'bg-white text-[#0F172A] shadow-2xs'
                        : textMuted
                    }`}
                  >
                    {t.qrModeUrl}
                  </button>
                  <button
                    type="button"
                    onClick={() => setQrMode('vcard')}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-colors ${
                      qrMode === 'vcard'
                        ? isDark
                          ? 'bg-[#182338] text-white'
                          : 'bg-white text-[#0F172A] shadow-2xs'
                        : textMuted
                    }`}
                  >
                    {t.qrModeVcard}
                  </button>
                </div>

                <div className="mt-5 flex justify-center">
                  <ScannableBrandedQrCode
                    value={qrMode === 'url' ? publicCardUrl : vCardContent}
                    logoUrl={ASSETS.logoDark}
                    size={204}
                  />
                </div>

                <p className={`mt-4 text-xs ${textMuted}`}>{t.qrHint}</p>

                <div className="mt-4 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopy(publicCardUrl, 'qrlink')}
                    className={`${rowClass} h-10 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer ${textMain}`}
                  >
                    {copiedKey === 'qrlink' ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    <span>{t.copyLink}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleSaveVcf}
                    className={`${primaryBtnClass} h-10 text-xs`}
                  >
                    <UserPlus className="w-3.5 h-3.5" />
                    <span>{t.saveContact}</span>
                  </button>
                </div>
              </section>
            </article>
          </div>
        </div>
      </main>

      {/* =================================================================
          QUIET FLOATING BOTTOM EXECUTIVE DOCK
      ================================================================== */}
      <nav
        aria-label="Quick executive actions"
        className="no-print fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2rem)] max-w-[436px]"
      >
        <div
          className={`${chromeClass} rounded-xl px-2 py-2 flex items-center justify-between gap-1.5`}
        >
          <button
            type="button"
            onClick={handleSaveVcf}
            className={`${primaryBtnClass} flex-1 h-9 text-xs`}
          >
            <UserPlus className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{t.saveContact}</span>
          </button>

          <a
            href={`https://wa.me/${CONTACT.primaryWhatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className={`${rowClass} h-9 px-3 rounded-lg flex items-center justify-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400`}
          >
            <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
            <span>{isAr ? 'واتساب' : 'WhatsApp'}</span>
          </a>

          <button
            type="button"
            onClick={() => handleFlipToggle(!isFlipped)}
            aria-label="QR Code"
            className={`${rowClass} h-9 w-9 rounded-lg flex items-center justify-center cursor-pointer ${textMain}`}
          >
            <QrCode className="w-4 h-4" />
          </button>
        </div>
      </nav>
    </div>
  );
}
