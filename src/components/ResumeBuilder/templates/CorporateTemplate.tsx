import React from 'react';
import { Resume } from '../../../types';
import { format } from 'date-fns';

interface CorporateTemplateProps {
  resume: Resume;
}

export const CorporateTemplate: React.FC<CorporateTemplateProps> = ({ resume }) => {
  const { personalDetails, experience, education, skills } = resume;

  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    try {
      return format(new Date(dateString), 'MMM yyyy');
    } catch {
      return dateString;
    }
  };

  return (
    <div className="max-w-4xl mx-auto bg-white p-10 text-gray-800 font-sans">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-900 tracking-tight">
          {personalDetails.fullName}
        </h1>
        <div className="mt-2 text-sm text-gray-600">
          {[personalDetails.address, personalDetails.city, personalDetails.state, personalDetails.zipCode].filter(Boolean).join(', ')}
          <span className="mx-2">|</span>
          {personalDetails.phone}
          <span className="mx-2">|</span>
          {personalDetails.email}
          {personalDetails.linkedin && <><span className="mx-2">|</span> {personalDetails.linkedin}</>}
        </div>
      </div>

      {/* Summary */}
      {personalDetails.summary && (
        <div className="mb-6">
          <h2 className="text-sm font-bold text-gray-700 uppercase tracking-widest border-b-2 border-gray-300 pb-1 mb-3">
            Summary
          </h2>
          <p className="text-gray-700 leading-relaxed">{personalDetails.summary}</p>
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <div className="mb-6">
          <h2 className="text-sm font-bold text-gray-700 uppercase tracking-widest border-b-2 border-gray-300 pb-1 mb-3">
            Experience
          </h2>
          <div className="space-y-4">
            {experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline">
                  <h3 className="text-lg font-semibold text-gray-900">{exp.position}</h3>
                  <span className="text-gray-600 text-sm">{formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}</span>
                </div>
                <div className="flex justify-between items-baseline mb-1">
                  <p className="font-medium text-gray-700">{exp.company}</p>
                  <span className="text-gray-600 text-sm">{exp.location}</span>
                </div>
                <div className="text-gray-700 text-sm leading-relaxed whitespace-pre-line ml-4 list-item" dangerouslySetInnerHTML={{ __html: exp.description.replace(/- /g, '') }}></div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {education.length > 0 && (
        <div className="mb-6">
          <h2 className="text-sm font-bold text-gray-700 uppercase tracking-widest border-b-2 border-gray-300 pb-1 mb-3">
            Education
          </h2>
          <div className="space-y-2">
            {education.map((edu) => (
              <div key={edu.id} className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-gray-900">{edu.institution}</h3>
                  <p className="text-gray-700">{edu.degree}, {edu.field}</p>
                </div>
                <span className="text-gray-600 text-sm">{formatDate(edu.endDate)}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <div>
          <h2 className="text-sm font-bold text-gray-700 uppercase tracking-widest border-b-2 border-gray-300 pb-1 mb-3">
            Skills
          </h2>
          <p className="text-gray-700 text-sm">
            {skills.map(skill => skill.name).join(' | ')}
          </p>
        </div>
      )}
    </div>
  );
};
