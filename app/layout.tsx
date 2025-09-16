import './globals.css';
import { getLocale, localeConfig } from '@/lib/i18n';
import { getServerSubscription } from '@/lib/subscription';

export const metadata = {
  title: 'CV Tools - Professional Resume Builder | أدوات السيرة الذاتية',
  description: 'Create professional CVs, analyze ATS compatibility, and prepare for interviews. Free and premium tools for job seekers. | أنشئ سيرة ذاتية احترافية وحلل توافق ATS وتحضر للمقابلات',
  keywords: 'CV builder, resume maker, ATS analyzer, interview preparation, job search tools, سيرة ذاتية, منشئ السيرة الذاتية',
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = getLocale();
  const { dir } = localeConfig[locale];
  const subscription = await getServerSubscription();

  return (
    <html lang={locale} dir={dir}>
      <head>
        {/* Preload fonts for better performance */}
        <link
          rel="preload"
          href="/fonts/inter-var.woff2"
          as="font"
          type="font/woff2"
          crossOrigin=""
        />
        {locale === 'ar' && (
          <link
            rel="preload"
            href="/fonts/cairo-var.woff2"
            as="font"
            type="font/woff2"
            crossOrigin=""
          />
        )}
        
        {/* Viewport meta for mobile optimization */}
        <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />
        
        {/* Theme color */}
        <meta name="theme-color" content="#2563eb" />
      </head>
      <body 
        className={`min-h-screen bg-gray-50 ${locale === 'ar' ? 'font-arabic' : 'font-inter'}`}
        suppressHydrationWarning
      >
        {/* Global state providers would go here */}
        <div id="app-root" className="app-container" data-locale={locale} data-subscription={subscription?.tier}>
          {children}
        </div>
        
        {/* Performance monitoring */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.addEventListener('load', function() {
                if ('performance' in window) {
                  const perfData = performance.getEntriesByType('navigation')[0];
                  if (perfData && perfData.loadEventEnd - perfData.loadEventStart > 3000) {
                    console.warn('Slow page load detected');
                  }
                }
              });
            `,
          }}
        />
      </body>
    </html>
  );
}