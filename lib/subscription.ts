import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import jwt from 'jsonwebtoken';

export type SubscriptionTier = 'free' | 'professional' | 'premium' | 'enterprise';

export interface UserSubscription {
  tier: SubscriptionTier;
  features: string[];
  limits: {
    cvDownloads: number;
    atsScans: number;
    coverLetters: number;
    templates: number;
    storage: number; // in MB
  };
  usage: {
    cvDownloads: number;
    atsScans: number;
    coverLetters: number;
    storageUsed: number;
  };
  expiresAt?: Date;
  isActive: boolean;
}

export const SUBSCRIPTION_FEATURES = {
  free: {
    features: ['basic_templates', 'cv_builder', 'job_tracker_basic'],
    limits: {
      cvDownloads: 3,
      atsScans: 0,
      coverLetters: 0,
      templates: 5,
      storage: 10,
    },
  },
  professional: {
    features: [
      'basic_templates',
      'premium_templates',
      'cv_builder',
      'ats_analyzer',
      'cover_letter_generator',
      'job_tracker_advanced',
      'interview_questions',
    ],
    limits: {
      cvDownloads: -1, // unlimited
      atsScans: 10,
      coverLetters: 20,
      templates: 20,
      storage: 100,
    },
  },
  premium: {
    features: [
      'basic_templates',
      'premium_templates',
      'cv_builder',
      'ats_analyzer',
      'cover_letter_generator',
      'job_tracker_advanced',
      'interview_questions',
      'ai_optimization',
      'linkedin_optimizer',
      'salary_calculator',
      'priority_support',
    ],
    limits: {
      cvDownloads: -1,
      atsScans: -1,
      coverLetters: -1,
      templates: -1,
      storage: 500,
    },
  },
  enterprise: {
    features: [
      'basic_templates',
      'premium_templates',
      'cv_builder',
      'ats_analyzer',
      'cover_letter_generator',
      'job_tracker_advanced',
      'interview_questions',
      'ai_optimization',
      'linkedin_optimizer',
      'salary_calculator',
      'priority_support',
      'team_management',
      'bulk_processing',
      'custom_branding',
      'api_access',
    ],
    limits: {
      cvDownloads: -1,
      atsScans: -1,
      coverLetters: -1,
      templates: -1,
      storage: 5000,
    },
  },
} as const;

// Server-side subscription check
export async function getServerSubscription(): Promise<UserSubscription | null> {
  try {
    const cookieStore = cookies();
    const token = cookieStore.get('auth_token')?.value;

    if (!token) return null;

    // Verify and decode JWT token
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as any;
    const userId = decoded.userId;

    // Fetch subscription data from database
    const subscription = await fetchSubscriptionFromDB(userId);
    return subscription;
  } catch (error) {
    console.error('Failed to get subscription:', error);
    return null;
  }
}

// Feature gate check
export function hasFeature(subscription: UserSubscription | null, feature: string): boolean {
  if (!subscription) return false;
  return subscription.features.includes(feature);
}

// Usage limit check
export function canUseFeature(
  subscription: UserSubscription | null,
  feature: keyof UserSubscription['limits']
): boolean {
  if (!subscription) return false;
  
  const limit = subscription.limits[feature];
  const usage = subscription.usage[feature];
  
  // -1 means unlimited
  if (limit === -1) return true;
  
  return usage < limit;
}

// Server Action with subscription check
export async function requireFeature(feature: string) {
  const subscription = await getServerSubscription();
  
  if (!hasFeature(subscription, feature)) {
    redirect('/subscription?required=' + feature);
  }
  
  return subscription!;
}

// Database fetch function (mock implementation)
async function fetchSubscriptionFromDB(userId: string): Promise<UserSubscription> {
  // This would typically query your database
  // For now, returning a mock subscription
  return {
    tier: 'free',
    features: SUBSCRIPTION_FEATURES.free.features,
    limits: SUBSCRIPTION_FEATURES.free.limits,
    usage: {
      cvDownloads: 1,
      atsScans: 0,
      coverLetters: 0,
      storageUsed: 2,
    },
    isActive: true,
  };
}

// Hook for client-side subscription data
export function useSubscription() {
  // This would typically use React Query or SWR
  // Implementation depends on your data fetching library
  return {
    subscription: null as UserSubscription | null,
    isLoading: false,
    error: null,
    refetch: () => {},
  };
}