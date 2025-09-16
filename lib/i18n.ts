import { cookies, headers } from 'next/headers';

export type Locale = 'en' | 'ar';
export type Direction = 'ltr' | 'rtl';

export const locales: Locale[] = ['en', 'ar'];
export const defaultLocale: Locale = 'en';

export const localeConfig = {
  en: {
    name: 'English',
    flag: '🇺🇸',
    dir: 'ltr' as Direction,
  },
  ar: {
    name: 'العربية',
    flag: '🇸🇦',
    dir: 'rtl' as Direction,
  },
} as const;

// Get locale from URL or cookies
export function getLocale(): Locale {
  const cookieStore = cookies();
  const headersList = headers();
  
  // Try to get locale from cookie first
  const cookieLocale = cookieStore.get('locale')?.value as Locale;
  if (cookieLocale && locales.includes(cookieLocale)) {
    return cookieLocale;
  }
  
  // Fallback to Accept-Language header
  const acceptLanguage = headersList.get('accept-language') || '';
  const preferredLocale = acceptLanguage.split(',')[0]?.split('-')[0] as Locale;
  
  if (locales.includes(preferredLocale)) {
    return preferredLocale;
  }
  
  return defaultLocale;
}

// Translation keys interface
export interface Translations {
  common: {
    save: string;
    cancel: string;
    delete: string;
    edit: string;
    download: string;
    upload: string;
    loading: string;
    error: string;
    success: string;
    next: string;
    previous: string;
    close: string;
  };
  navigation: {
    home: string;
    tools: string;
    dashboard: string;
    subscription: string;
    support: string;
    profile: string;
    logout: string;
  };
  tools: {
    cvBuilder: {
      title: string;
      description: string;
      personalInfo: string;
      experience: string;
      education: string;
      skills: string;
      languages: string;
      generatePDF: string;
      selectTemplate: string;
    };
    atsAnalyzer: {
      title: string;
      description: string;
      uploadCV: string;
      analyze: string;
      score: string;
      recommendations: string;
    };
    interviewPrep: {
      title: string;
      description: string;
      questions: string;
      practice: string;
      categories: string;
    };
  };
  subscription: {
    free: string;
    professional: string;
    premium: string;
    enterprise: string;
    upgrade: string;
    manage: string;
    features: string;
    billing: string;
  };
  forms: {
    name: string;
    email: string;
    phone: string;
    location: string;
    summary: string;
    jobTitle: string;
    company: string;
    startDate: string;
    endDate: string;
    description: string;
    degree: string;
    institution: string;
    graduationDate: string;
    gpa: string;
  };
}

// English translations
const enTranslations: Translations = {
  common: {
    save: 'Save',
    cancel: 'Cancel',
    delete: 'Delete',
    edit: 'Edit',
    download: 'Download',
    upload: 'Upload',
    loading: 'Loading...',
    error: 'Error',
    success: 'Success',
    next: 'Next',
    previous: 'Previous',
    close: 'Close',
  },
  navigation: {
    home: 'Home',
    tools: 'Tools',
    dashboard: 'Dashboard',
    subscription: 'Subscription',
    support: 'Support',
    profile: 'Profile',
    logout: 'Logout',
  },
  tools: {
    cvBuilder: {
      title: 'CV Builder',
      description: 'Create professional CVs with our intuitive builder',
      personalInfo: 'Personal Information',
      experience: 'Experience',
      education: 'Education',
      skills: 'Skills',
      languages: 'Languages',
      generatePDF: 'Generate PDF',
      selectTemplate: 'Select Template',
    },
    atsAnalyzer: {
      title: 'ATS Analyzer',
      description: 'Check how your CV performs against Applicant Tracking Systems',
      uploadCV: 'Upload CV',
      analyze: 'Analyze',
      score: 'ATS Score',
      recommendations: 'Recommendations',
    },
    interviewPrep: {
      title: 'Interview Preparation',
      description: 'Practice with common interview questions',
      questions: 'Questions',
      practice: 'Practice',
      categories: 'Categories',
    },
  },
  subscription: {
    free: 'Free',
    professional: 'Professional',
    premium: 'Premium',
    enterprise: 'Enterprise',
    upgrade: 'Upgrade',
    manage: 'Manage Subscription',
    features: 'Features',
    billing: 'Billing',
  },
  forms: {
    name: 'Full Name',
    email: 'Email Address',
    phone: 'Phone Number',
    location: 'Location',
    summary: 'Professional Summary',
    jobTitle: 'Job Title',
    company: 'Company',
    startDate: 'Start Date',
    endDate: 'End Date',
    description: 'Description',
    degree: 'Degree',
    institution: 'Institution',
    graduationDate: 'Graduation Date',
    gpa: 'GPA',
  },
};

// Arabic translations
const arTranslations: Translations = {
  common: {
    save: 'حفظ',
    cancel: 'إلغاء',
    delete: 'حذف',
    edit: 'تحرير',
    download: 'تحميل',
    upload: 'رفع',
    loading: 'جارٍ التحميل...',
    error: 'خطأ',
    success: 'نجح',
    next: 'التالي',
    previous: 'السابق',
    close: 'إغلاق',
  },
  navigation: {
    home: 'الرئيسية',
    tools: 'الأدوات',
    dashboard: 'لوحة التحكم',
    subscription: 'الاشتراك',
    support: 'الدعم',
    profile: 'الملف الشخصي',
    logout: 'تسجيل الخروج',
  },
  tools: {
    cvBuilder: {
      title: 'منشئ السيرة الذاتية',
      description: 'أنشئ سيرة ذاتية احترافية باستخدام منشئنا البديهي',
      personalInfo: 'المعلومات الشخصية',
      experience: 'الخبرة',
      education: 'التعليم',
      skills: 'المهارات',
      languages: 'اللغات',
      generatePDF: 'إنشاء PDF',
      selectTemplate: 'اختيار القالب',
    },
    atsAnalyzer: {
      title: 'محلل ATS',
      description: 'تحقق من أداء سيرتك الذاتية مقابل أنظمة تتبع المتقدمين',
      uploadCV: 'رفع السيرة الذاتية',
      analyze: 'تحليل',
      score: 'نقاط ATS',
      recommendations: 'التوصيات',
    },
    interviewPrep: {
      title: 'التحضير للمقابلة',
      description: 'تدرب على أسئلة المقابلات الشائعة',
      questions: 'الأسئلة',
      practice: 'ممارسة',
      categories: 'الفئات',
    },
  },
  subscription: {
    free: 'مجاني',
    professional: 'احترافي',
    premium: 'مميز',
    enterprise: 'مؤسسي',
    upgrade: 'ترقية',
    manage: 'إدارة الاشتراك',
    features: 'المميزات',
    billing: 'الفواتير',
  },
  forms: {
    name: 'الاسم الكامل',
    email: 'عنوان البريد الإلكتروني',
    phone: 'رقم الهاتف',
    location: 'الموقع',
    summary: 'الملخص المهني',
    jobTitle: 'المسمى الوظيفي',
    company: 'الشركة',
    startDate: 'تاريخ البداية',
    endDate: 'تاريخ النهاية',
    description: 'الوصف',
    degree: 'الدرجة العلمية',
    institution: 'المؤسسة التعليمية',
    graduationDate: 'تاريخ التخرج',
    gpa: 'المعدل التراكمي',
  },
};

const translations = {
  en: enTranslations,
  ar: arTranslations,
};

// Translation function
export function t(locale: Locale, key: string): string {
  const keys = key.split('.');
  let current: any = translations[locale];
  
  for (const k of keys) {
    if (current[k] === undefined) {
      console.warn(`Translation missing for key: ${key} in locale: ${locale}`);
      return key;
    }
    current = current[k];
  }
  
  return current;
}

// Hook for client-side usage
export function useTranslations(locale: Locale) {
  return {
    t: (key: string) => t(locale, key),
    locale,
    dir: localeConfig[locale].dir,
    isRTL: localeConfig[locale].dir === 'rtl',
  };
}

// Server component helper
export function getTranslations(locale: Locale) {
  return {
    t: (key: string) => t(locale, key),
    locale,
    dir: localeConfig[locale].dir,
    isRTL: localeConfig[locale].dir === 'rtl',
  };
}