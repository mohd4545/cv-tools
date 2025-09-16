import puppeteer from 'puppeteer';
import { CVData } from '@/components/features/cv-builder/cv-builder-core';
import { renderToString } from 'react-dom/server';
import { BaseTemplate } from '@/components/features/cv-builder/template-system';

interface PDFGenerationOptions {
  format: 'pdf' | 'png' | 'jpeg';
  quality: 'standard' | 'high';
  watermark?: boolean;
}

export async function generatePDF(
  data: CVData,
  templateConfig: any,
  options: PDFGenerationOptions
): Promise<Buffer> {
  let browser;
  
  try {
    // Launch browser with optimized settings
    browser = await puppeteer.launch({
      headless: true,
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
        '--disable-accelerated-2d-canvas',
        '--no-first-run',
        '--no-zygote',
        '--single-process',
        '--disable-gpu',
      ],
    });

    const page = await browser.newPage();
    
    // Set viewport for consistent rendering
    await page.setViewport({ width: 794, height: 1123 }); // A4 size at 96 DPI

    // Generate HTML content
    const htmlContent = generateHTMLContent(data, templateConfig, options);
    
    // Set content with base URL for assets
    await page.setContent(htmlContent, {
      waitUntil: ['networkidle0', 'domcontentloaded'],
      timeout: 30000,
    });

    // Generate PDF with optimized settings
    const pdfBuffer = await page.pdf({
      format: 'A4',
      printBackground: true,
      margin: {
        top: '0.5in',
        right: '0.5in',
        bottom: '0.5in',
        left: '0.5in',
      },
      preferCSSPageSize: true,
    });

    return pdfBuffer;

  } catch (error) {
    console.error('PDF generation failed:', error);
    throw new Error('Failed to generate PDF');
  } finally {
    if (browser) {
      await browser.close();
    }
  }
}

function generateHTMLContent(
  data: CVData,
  templateConfig: any,
  options: PDFGenerationOptions
): string {
  // Server-side render React component
  const componentHTML = renderToString(
    React.createElement(BaseTemplate, {
      data,
      config: templateConfig,
      isPreview: false,
    })
  );

  const css = generateTemplateCSS(templateConfig, options);
  const watermarkCSS = options.watermark ? generateWatermarkCSS() : '';

  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>CV - ${data.personalInfo.name}</title>
      <style>
        ${css}
        ${watermarkCSS}
        
        /* Print optimizations */
        @media print {
          body { -webkit-print-color-adjust: exact; }
          .cv-template { page-break-inside: avoid; }
          .cv-section { break-inside: avoid; }
          .cv-experience-item { break-inside: avoid; }
        }
        
        /* Page layout */
        body {
          margin: 0;
          padding: 0;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          line-height: 1.5;
          color: #333;
          background: white;
        }
        
        .cv-template {
          max-width: 8.5in;
          margin: 0 auto;
          padding: 0.5in;
          background: white;
          min-height: 11in;
        }
        
        .cv-two-column {
          display: grid;
          grid-template-columns: 1fr 300px;
          gap: 2rem;
        }
        
        /* Typography */
        h1, h2, h3 { margin: 0 0 0.5rem 0; }
        p { margin: 0 0 1rem 0; }
        
        .cv-section {
          margin-bottom: 2rem;
        }
        
        .cv-section-title {
          font-size: 1.25rem;
          font-weight: 600;
          margin-bottom: 1rem;
          padding-bottom: 0.5rem;
          border-bottom: 2px solid #e5e7eb;
        }
      </style>
    </head>
    <body>
      ${componentHTML}
    </body>
    </html>
  `;
}

function generateTemplateCSS(templateConfig: any, options: PDFGenerationOptions): string {
  return `
    :root {
      --primary-color: ${templateConfig.colors.primary};
      --secondary-color: ${templateConfig.colors.secondary};
      --accent-color: ${templateConfig.colors.accent};
      --text-color: ${templateConfig.colors.text};
    }
    
    .cv-name { color: var(--primary-color); }
    .cv-section-title { color: var(--primary-color); border-color: var(--accent-color); }
    .cv-contact { color: var(--secondary-color); }
  `;
}

function generateWatermarkCSS(): string {
  return `
    .cv-template::after {
      content: "Generated with CV Tools - Upgrade for watermark removal";
      position: fixed;
      bottom: 0.5in;
      right: 0.5in;
      font-size: 8px;
      color: #ccc;
      z-index: 1000;
      transform: rotate(-45deg);
      transform-origin: right bottom;
    }
  `;
}

// File processing utilities
export async function processUploadedFile(file: File): Promise<any> {
  const buffer = await file.arrayBuffer();
  const uint8Array = new Uint8Array(buffer);
  
  // Validate file type and size
  const maxSize = 10 * 1024 * 1024; // 10MB
  if (file.size > maxSize) {
    throw new Error('File size too large. Maximum size is 10MB.');
  }

  const allowedTypes = [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'text/plain',
  ];

  if (!allowedTypes.includes(file.type)) {
    throw new Error('Unsupported file type. Please upload PDF, DOC, DOCX, or TXT files.');
  }

  // Process based on file type
  switch (file.type) {
    case 'application/pdf':
      return await extractTextFromPDF(uint8Array);
    case 'application/msword':
    case 'application/vnd.openxmlformats-officedocument.wordprocessingml.document':
      return await extractTextFromWord(uint8Array);
    case 'text/plain':
      return new TextDecoder().decode(uint8Array);
    default:
      throw new Error('Unsupported file type');
  }
}

async function extractTextFromPDF(buffer: Uint8Array): Promise<string> {
  // Use pdf-parse or similar library
  // This is a placeholder implementation
  return 'Extracted text from PDF';
}

async function extractTextFromWord(buffer: Uint8Array): Promise<string> {
  // Use mammoth.js or similar library
  // This is a placeholder implementation
  return 'Extracted text from Word document';
}

// Optimization utilities
export class PDFCache {
  private static cache = new Map<string, { buffer: Buffer; timestamp: number }>();
  private static readonly CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

  static async get(key: string): Promise<Buffer | null> {
    const cached = this.cache.get(key);
    if (!cached) return null;

    if (Date.now() - cached.timestamp > this.CACHE_DURATION) {
      this.cache.delete(key);
      return null;
    }

    return cached.buffer;
  }

  static set(key: string, buffer: Buffer): void {
    this.cache.set(key, {
      buffer,
      timestamp: Date.now(),
    });

    // Clean up old entries periodically
    if (this.cache.size > 100) {
      const now = Date.now();
      for (const [k, v] of this.cache.entries()) {
        if (now - v.timestamp > this.CACHE_DURATION) {
          this.cache.delete(k);
        }
      }
    }
  }

  static generateKey(data: CVData, templateId: string, options: PDFGenerationOptions): string {
    return Buffer.from(JSON.stringify({ data, templateId, options }))
      .toString('base64')
      .substring(0, 32);
  }
}