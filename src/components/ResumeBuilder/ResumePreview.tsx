import React from 'react';
import { Resume } from '../../types';
import { ModernTemplate } from './templates/ModernTemplate';
import { ClassicTemplate } from './templates/ClassicTemplate';
import { MinimalTemplate } from './templates/MinimalTemplate';
import { CreativeTemplate } from './templates/CreativeTemplate';
import { CorporateTemplate } from './templates/CorporateTemplate';
import { TechTemplate } from './templates/TechTemplate';
import { ElegantTemplate } from './templates/ElegantTemplate';

interface ResumePreviewProps {
  resume: Resume;
}

export const ResumePreview: React.FC<ResumePreviewProps> = ({ resume }) => {
  const renderTemplate = () => {
    switch (resume.template) {
      case 'classic':
        return <ClassicTemplate resume={resume} />;
      case 'minimal':
        return <MinimalTemplate resume={resume} />;
      case 'creative':
        return <CreativeTemplate resume={resume} />;
      case 'corporate':
        return <CorporateTemplate resume={resume} />;
      case 'tech':
        return <TechTemplate resume={resume} />;
      case 'elegant':
        return <ElegantTemplate resume={resume} />;
      case 'modern':
      default:
        return <ModernTemplate resume={resume} />;
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen py-8">
      <div className="max-w-4xl mx-auto">
        <div id="resume-preview" className="bg-white shadow-lg">
          {renderTemplate()}
        </div>
      </div>
    </div>
  );
};
