import { NextRequest, NextResponse } from 'next/server';
import { getServerSubscription, canUseFeature, hasFeature } from '@/lib/subscription';
import { generatePDF } from '@/lib/pdf-generator';
import { rateLimit } from '@/lib/rate-limit';

export async function POST(request: NextRequest) {
  try {
    // Rate limiting
    const rateLimitResult = await rateLimit(request);
    if (!rateLimitResult.success) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again later.' },
        { status: 429 }
      );
    }

    // Get user subscription
    const subscription = await getServerSubscription();
    if (!subscription) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      );
    }

    // Check if user can download CVs
    if (!canUseFeature(subscription, 'cvDownloads')) {
      return NextResponse.json(
        { 
          error: 'CV download limit reached',
          upgrade_required: true,
          current_usage: subscription.usage.cvDownloads,
          limit: subscription.limits.cvDownloads
        },
        { status: 403 }
      );
    }

    const body = await request.json();
    const { data, template, format = 'pdf' } = body;

    // Validate input
    if (!data || !template) {
      return NextResponse.json(
        { error: 'Missing required fields: data and template' },
        { status: 400 }
      );
    }

    // Check if user has access to the selected template
    const templateConfig = await getTemplateConfig(template);
    if (templateConfig.isPremium && !hasFeature(subscription, 'premium_templates')) {
      return NextResponse.json(
        { 
          error: 'Premium template requires subscription upgrade',
          upgrade_required: true,
          template_id: template
        },
        { status: 403 }
      );
    }

    // Generate PDF
    const pdfBuffer = await generatePDF(data, templateConfig, {
      format,
      quality: subscription.tier === 'free' ? 'standard' : 'high',
      watermark: subscription.tier === 'free',
    });

    // Update usage tracking
    await updateUsage(subscription, 'cvDownloads', 1);

    // Return PDF
    return new NextResponse(pdfBuffer, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="cv-${data.personalInfo.name.replace(/\s+/g, '-').toLowerCase()}.pdf"`,
      },
    });

  } catch (error) {
    console.error('PDF generation error:', error);
    return NextResponse.json(
      { error: 'Failed to generate PDF' },
      { status: 500 }
    );
  }
}

// Helper functions
async function getTemplateConfig(templateId: string) {
  // This would fetch from your template configuration
  return {
    id: templateId,
    name: 'Template Name',
    isPremium: false,
    // ... other config
  };
}

async function updateUsage(subscription: any, feature: string, amount: number) {
  // Update usage in database
  console.log(`Updating usage for ${feature}: +${amount}`);
}