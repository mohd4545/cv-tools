import { ReactNode } from 'react';
import { Locale, Direction, getTranslations } from '@/lib/i18n';

interface RTLLayoutProps {
  children: ReactNode;
  locale: Locale;
  className?: string;
}

export function RTLLayout({ children, locale, className = '' }: RTLLayoutProps) {
  const { dir, isRTL } = getTranslations(locale);

  return (
    <div
      className={`rtl-layout ${className}`}
      dir={dir}
      data-locale={locale}
      style={{
        direction: dir,
        textAlign: isRTL ? 'right' : 'left',
      }}
    >
      {children}
      
      <style jsx>{`
        .rtl-layout {
          /* CSS Custom Properties for RTL support */
          --padding-start: ${isRTL ? 'padding-right' : 'padding-left'};
          --padding-end: ${isRTL ? 'padding-left' : 'padding-right'};
          --margin-start: ${isRTL ? 'margin-right' : 'margin-left'};
          --margin-end: ${isRTL ? 'margin-left' : 'margin-right'};
          --border-start: ${isRTL ? 'border-right' : 'border-left'};
          --border-end: ${isRTL ? 'border-left' : 'border-right'};
          --start: ${isRTL ? 'right' : 'left'};
          --end: ${isRTL ? 'left' : 'right'};
          --rotate-180: ${isRTL ? 'rotate(180deg)' : 'none'};
        }

        /* RTL-specific styles */
        .rtl-layout[dir="rtl"] {
          font-family: 'Cairo', 'Tajawal', 'Amiri', sans-serif;
        }

        .rtl-layout[dir="rtl"] .navigation-arrow {
          transform: scaleX(-1);
        }

        .rtl-layout[dir="rtl"] .breadcrumb::before {
          content: "\\2039"; /* Left-pointing angle quotation mark */
        }

        .rtl-layout[dir="ltr"] .breadcrumb::before {
          content: "\\203A"; /* Right-pointing angle quotation mark */
        }

        /* Form layouts for RTL */
        .rtl-layout[dir="rtl"] .form-group {
          text-align: right;
        }

        .rtl-layout[dir="rtl"] .form-label {
          margin-right: 0;
          margin-left: 0.5rem;
        }

        .rtl-layout[dir="rtl"] .form-input {
          text-align: right;
        }

        /* Button groups */
        .rtl-layout[dir="rtl"] .button-group {
          flex-direction: row-reverse;
        }

        /* Flex utilities for RTL */
        .rtl-layout .flex-start {
          justify-content: ${isRTL ? 'flex-end' : 'flex-start'};
        }

        .rtl-layout .flex-end {
          justify-content: ${isRTL ? 'flex-start' : 'flex-end'};
        }

        /* Text utilities */
        .rtl-layout .text-start {
          text-align: ${isRTL ? 'right' : 'left'};
        }

        .rtl-layout .text-end {
          text-align: ${isRTL ? 'left' : 'right'};
        }

        /* Margin and padding utilities */
        .rtl-layout .ms-auto {
          ${isRTL ? 'margin-right' : 'margin-left'}: auto;
        }

        .rtl-layout .me-auto {
          ${isRTL ? 'margin-left' : 'margin-right'}: auto;
        }

        /* Border utilities */
        .rtl-layout .border-start {
          ${isRTL ? 'border-right' : 'border-left'}: 1px solid #e5e7eb;
        }

        .rtl-layout .border-end {
          ${isRTL ? 'border-left' : 'border-right'}: 1px solid #e5e7eb;
        }
      `}</style>
    </div>
  );
}

// Navigation component with RTL support
interface NavigationProps {
  locale: Locale;
  items: Array<{
    label: string;
    href: string;
    icon?: ReactNode;
  }>;
}

export function RTLNavigation({ locale, items }: NavigationProps) {
  const { isRTL } = getTranslations(locale);

  return (
    <nav className="rtl-navigation">
      <ul className="navigation-list">
        {items.map((item, index) => (
          <li key={index} className="navigation-item">
            <a href={item.href} className="navigation-link">
              {item.icon && (
                <span className={`navigation-icon ${isRTL ? 'icon-rtl' : ''}`}>
                  {item.icon}
                </span>
              )}
              <span className="navigation-label">{item.label}</span>
            </a>
          </li>
        ))}
      </ul>

      <style jsx>{`
        .navigation-list {
          display: flex;
          list-style: none;
          margin: 0;
          padding: 0;
          gap: 1rem;
          direction: ${isRTL ? 'rtl' : 'ltr'};
        }

        .navigation-link {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          text-decoration: none;
          padding: 0.5rem 1rem;
          border-radius: 0.5rem;
          transition: background-color 0.2s;
        }

        .navigation-link:hover {
          background-color: #f3f4f6;
        }

        .navigation-icon.icon-rtl {
          order: 2;
        }

        .icon-rtl + .navigation-label {
          order: 1;
        }
      `}</style>
    </nav>
  );
}

// Form component with RTL support
interface RTLFormFieldProps {
  label: string;
  type?: string;
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  required?: boolean;
  locale: Locale;
  className?: string;
}

export function RTLFormField({
  label,
  type = 'text',
  placeholder,
  value,
  onChange,
  required = false,
  locale,
  className = '',
}: RTLFormFieldProps) {
  const { isRTL } = getTranslations(locale);

  return (
    <div className={`form-field ${className}`}>
      <label className="form-label">
        {label}
        {required && <span className="required-indicator">*</span>}
      </label>
      <input
        type={type}
        className="form-input"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        required={required}
      />

      <style jsx>{`
        .form-field {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          margin-bottom: 1rem;
        }

        .form-label {
          font-weight: 500;
          color: #374151;
          text-align: ${isRTL ? 'right' : 'left'};
        }

        .required-indicator {
          color: #ef4444;
          margin-${isRTL ? 'right' : 'left'}: 0.25rem;
        }

        .form-input {
          padding: 0.75rem;
          border: 1px solid #d1d5db;
          border-radius: 0.5rem;
          font-size: 1rem;
          text-align: ${isRTL ? 'right' : 'left'};
          transition: border-color 0.2s, box-shadow 0.2s;
        }

        .form-input:focus {
          outline: none;
          border-color: #2563eb;
          box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
        }

        .form-input::placeholder {
          text-align: ${isRTL ? 'right' : 'left'};
          color: #9ca3af;
        }
      `}</style>
    </div>
  );
}

// Card component with RTL support
interface RTLCardProps {
  title?: string;
  children: ReactNode;
  locale: Locale;
  className?: string;
  actions?: ReactNode;
}

export function RTLCard({ title, children, locale, className = '', actions }: RTLCardProps) {
  const { isRTL } = getTranslations(locale);

  return (
    <div className={`rtl-card ${className}`}>
      {title && (
        <div className="card-header">
          <h3 className="card-title">{title}</h3>
          {actions && <div className="card-actions">{actions}</div>}
        </div>
      )}
      <div className="card-content">{children}</div>

      <style jsx>{`
        .rtl-card {
          background: white;
          border: 1px solid #e5e7eb;
          border-radius: 0.75rem;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
          overflow: hidden;
        }

        .card-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.5rem;
          border-bottom: 1px solid #e5e7eb;
          flex-direction: ${isRTL ? 'row-reverse' : 'row'};
        }

        .card-title {
          margin: 0;
          font-size: 1.25rem;
          font-weight: 600;
          color: #111827;
        }

        .card-actions {
          display: flex;
          gap: 0.5rem;
          flex-direction: ${isRTL ? 'row-reverse' : 'row'};
        }

        .card-content {
          padding: 1.5rem;
        }
      `}</style>
    </div>
  );
}