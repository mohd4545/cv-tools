import React from 'react';
import { CVData } from './cv-builder-core';

// Template Configuration
export interface TemplateConfig {
  id: string;
  name: string;
  description: string;
  thumbnail: string;
  category: 'modern' | 'classic' | 'creative' | 'ats-friendly';
  isPremium: boolean;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    text: string;
  };
  fonts: {
    heading: string;
    body: string;
  };
  layout: {
    columns: 1 | 2;
    headerStyle: 'centered' | 'left' | 'right';
    sectionSpacing: 'compact' | 'normal' | 'spacious';
  };
}

// Base Template Component Interface
export interface TemplateProps {
  data: CVData;
  config: TemplateConfig;
  isPreview?: boolean;
  className?: string;
}

// Template Registry
export const TEMPLATE_CONFIGS: TemplateConfig[] = [
  {
    id: 'modern-minimal',
    name: 'Modern Minimal',
    description: 'Clean and professional design perfect for tech roles',
    thumbnail: '/templates/modern-minimal.jpg',
    category: 'modern',
    isPremium: false,
    colors: {
      primary: '#2563eb',
      secondary: '#64748b',
      accent: '#0ea5e9',
      text: '#1e293b',
    },
    fonts: {
      heading: 'Inter',
      body: 'Inter',
    },
    layout: {
      columns: 1,
      headerStyle: 'left',
      sectionSpacing: 'normal',
    },
  },
  {
    id: 'two-column-professional',
    name: 'Two Column Professional',
    description: 'Elegant two-column layout with sidebar for skills',
    thumbnail: '/templates/two-column.jpg',
    category: 'modern',
    isPremium: true,
    colors: {
      primary: '#059669',
      secondary: '#6b7280',
      accent: '#10b981',
      text: '#111827',
    },
    fonts: {
      heading: 'Playfair Display',
      body: 'Source Sans Pro',
    },
    layout: {
      columns: 2,
      headerStyle: 'centered',
      sectionSpacing: 'compact',
    },
  },
  {
    id: 'ats-optimized',
    name: 'ATS Optimized',
    description: 'Simple format designed to pass Applicant Tracking Systems',
    thumbnail: '/templates/ats-optimized.jpg',
    category: 'ats-friendly',
    isPremium: false,
    colors: {
      primary: '#374151',
      secondary: '#6b7280',
      accent: '#4b5563',
      text: '#111827',
    },
    fonts: {
      heading: 'Arial',
      body: 'Arial',
    },
    layout: {
      columns: 1,
      headerStyle: 'left',
      sectionSpacing: 'compact',
    },
  },
];

// Base Template Component
export function BaseTemplate({ data, config, isPreview = false, className = '' }: TemplateProps) {
  const { personalInfo, experience, education, skills, languages } = data;

  return (
    <div
      className={`cv-template cv-template-${config.id} ${className}`}
      style={{
        fontFamily: config.fonts.body,
        color: config.colors.text,
      }}
    >
      {/* Header Section */}
      <header className="cv-header" style={{ textAlign: config.layout.headerStyle }}>
        <h1
          className="cv-name"
          style={{
            fontFamily: config.fonts.heading,
            color: config.colors.primary,
            fontSize: isPreview ? '1.5rem' : '2rem',
            fontWeight: 'bold',
            marginBottom: '0.5rem',
          }}
        >
          {personalInfo.name}
        </h1>
        <div className="cv-contact" style={{ color: config.colors.secondary }}>
          <span>{personalInfo.email}</span>
          {personalInfo.phone && <span> • {personalInfo.phone}</span>}
          {personalInfo.location && <span> • {personalInfo.location}</span>}
        </div>
        {personalInfo.summary && (
          <p
            className="cv-summary"
            style={{
              marginTop: '1rem',
              lineHeight: '1.6',
              fontSize: isPreview ? '0.875rem' : '1rem',
            }}
          >
            {personalInfo.summary}
          </p>
        )}
      </header>

      {/* Main Content */}
      <div className={`cv-content ${config.layout.columns === 2 ? 'cv-two-column' : ''}`}>
        {/* Experience Section */}
        {experience.length > 0 && (
          <section className="cv-section">
            <h2
              className="cv-section-title"
              style={{
                color: config.colors.primary,
                fontFamily: config.fonts.heading,
                fontSize: isPreview ? '1.125rem' : '1.25rem',
                fontWeight: '600',
                marginBottom: '1rem',
                paddingBottom: '0.25rem',
                borderBottom: `2px solid ${config.colors.accent}`,
              }}
            >
              Experience
            </h2>
            {experience.map((exp) => (
              <div key={exp.id} className="cv-experience-item" style={{ marginBottom: '1.5rem' }}>
                <div className="cv-experience-header">
                  <h3
                    style={{
                      fontWeight: '600',
                      fontSize: isPreview ? '1rem' : '1.125rem',
                      color: config.colors.text,
                    }}
                  >
                    {exp.title}
                  </h3>
                  <p
                    style={{
                      color: config.colors.secondary,
                      fontSize: isPreview ? '0.875rem' : '1rem',
                    }}
                  >
                    {exp.company} • {exp.startDate} - {exp.endDate || 'Present'}
                  </p>
                </div>
                <p
                  style={{
                    marginTop: '0.5rem',
                    lineHeight: '1.6',
                    fontSize: isPreview ? '0.75rem' : '0.875rem',
                  }}
                >
                  {exp.description}
                </p>
                {exp.skills.length > 0 && (
                  <div className="cv-skills-tags" style={{ marginTop: '0.5rem' }}>
                    {exp.skills.map((skill, index) => (
                      <span
                        key={index}
                        style={{
                          display: 'inline-block',
                          backgroundColor: config.colors.accent + '20',
                          color: config.colors.accent,
                          padding: '0.25rem 0.5rem',
                          borderRadius: '0.25rem',
                          fontSize: '0.75rem',
                          marginRight: '0.5rem',
                          marginBottom: '0.25rem',
                        }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </section>
        )}

        {/* Skills Section */}
        {skills.length > 0 && (
          <section className="cv-section">
            <h2
              className="cv-section-title"
              style={{
                color: config.colors.primary,
                fontFamily: config.fonts.heading,
                fontSize: isPreview ? '1.125rem' : '1.25rem',
                fontWeight: '600',
                marginBottom: '1rem',
                paddingBottom: '0.25rem',
                borderBottom: `2px solid ${config.colors.accent}`,
              }}
            >
              Skills
            </h2>
            <div className="cv-skills-grid">
              {skills.map((skill, index) => (
                <span
                  key={index}
                  style={{
                    display: 'inline-block',
                    backgroundColor: config.colors.primary + '10',
                    color: config.colors.primary,
                    padding: '0.5rem 1rem',
                    borderRadius: '0.5rem',
                    fontSize: isPreview ? '0.75rem' : '0.875rem',
                    marginRight: '0.5rem',
                    marginBottom: '0.5rem',
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Education Section */}
        {education.length > 0 && (
          <section className="cv-section">
            <h2
              className="cv-section-title"
              style={{
                color: config.colors.primary,
                fontFamily: config.fonts.heading,
                fontSize: isPreview ? '1.125rem' : '1.25rem',
                fontWeight: '600',
                marginBottom: '1rem',
                paddingBottom: '0.25rem',
                borderBottom: `2px solid ${config.colors.accent}`,
              }}
            >
              Education
            </h2>
            {education.map((edu) => (
              <div key={edu.id} className="cv-education-item" style={{ marginBottom: '1rem' }}>
                <h3
                  style={{
                    fontWeight: '600',
                    fontSize: isPreview ? '1rem' : '1.125rem',
                    color: config.colors.text,
                  }}
                >
                  {edu.degree}
                </h3>
                <p
                  style={{
                    color: config.colors.secondary,
                    fontSize: isPreview ? '0.875rem' : '1rem',
                  }}
                >
                  {edu.institution} • {edu.graduationDate}
                  {edu.gpa && ` • GPA: ${edu.gpa}`}
                </p>
              </div>
            ))}
          </section>
        )}

        {/* Languages Section */}
        {languages.length > 0 && (
          <section className="cv-section">
            <h2
              className="cv-section-title"
              style={{
                color: config.colors.primary,
                fontFamily: config.fonts.heading,
                fontSize: isPreview ? '1.125rem' : '1.25rem',
                fontWeight: '600',
                marginBottom: '1rem',
                paddingBottom: '0.25rem',
                borderBottom: `2px solid ${config.colors.accent}`,
              }}
            >
              Languages
            </h2>
            <div className="cv-languages">
              {languages.map((lang, index) => (
                <div key={index} style={{ marginBottom: '0.5rem' }}>
                  <span style={{ fontWeight: '600' }}>{lang.language}</span>
                  <span
                    style={{
                      color: config.colors.secondary,
                      marginLeft: '0.5rem',
                      textTransform: 'capitalize',
                    }}
                  >
                    ({lang.proficiency})
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

// Template Selector Component
export interface TemplateSelectorProps {
  selectedTemplate: string;
  onSelectTemplate: (templateId: string) => void;
  userSubscription: 'free' | 'professional' | 'premium';
}

export function TemplateSelector({ 
  selectedTemplate, 
  onSelectTemplate, 
  userSubscription 
}: TemplateSelectorProps) {
  const availableTemplates = TEMPLATE_CONFIGS.filter(template => {
    if (userSubscription === 'free') {
      return !template.isPremium;
    }
    return true;
  });

  return (
    <div className="template-selector-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {availableTemplates.map((template) => (
        <div
          key={template.id}
          className={`template-card cursor-pointer border-2 rounded-lg p-4 transition-all duration-200 ${
            selectedTemplate === template.id
              ? 'border-blue-500 bg-blue-50'
              : 'border-gray-200 hover:border-gray-300'
          }`}
          onClick={() => onSelectTemplate(template.id)}
        >
          <div className="template-thumbnail mb-3">
            <img
              src={template.thumbnail}
              alt={template.name}
              className="w-full h-40 object-cover rounded-md"
            />
          </div>
          <h3 className="font-semibold text-lg mb-1">{template.name}</h3>
          <p className="text-gray-600 text-sm mb-2">{template.description}</p>
          <div className="flex items-center justify-between">
            <span className="text-xs px-2 py-1 bg-gray-100 rounded-full text-gray-700 capitalize">
              {template.category.replace('-', ' ')}
            </span>
            {template.isPremium && (
              <span className="text-xs px-2 py-1 bg-yellow-100 text-yellow-700 rounded-full">
                Premium
              </span>
            )}
          </div>
        </div>
      ))}
      
      {/* Premium Upgrade Prompt for Free Users */}
      {userSubscription === 'free' && (
        <div className="template-card border-2 border-dashed border-gray-300 rounded-lg p-4 flex items-center justify-center">
          <div className="text-center">
            <div className="text-4xl mb-2">🔒</div>
            <h3 className="font-semibold text-lg mb-1">Premium Templates</h3>
            <p className="text-gray-600 text-sm mb-3">
              Unlock {TEMPLATE_CONFIGS.filter(t => t.isPremium).length} additional premium templates
            </p>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm hover:bg-blue-700 transition-colors">
              Upgrade to Pro
            </button>
          </div>
        </div>
      )}
    </div>
  );
}