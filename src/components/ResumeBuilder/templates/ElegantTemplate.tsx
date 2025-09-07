import React from 'react';
import { Resume } from '../../../types';
import { format } from 'date-fns';

interface ElegantTemplateProps {
  resume: Resume;
}

export const ElegantTemplate: React.FC<ElegantTemplateProps> = ({ resume }) => {
  const { personalDetails, experience, education, skills } = resume;

  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    try {
      return format(new Date(dateString), 'MMM yyyy');
    } catch {
      return dateString;
    }
  };
  
  const groupedSkills = skills.reduce((acc, skill) => {
    (acc[skill.category] = acc[skill.category] || []).push(skill);
    return acc;
  }, {} as Record<string, typeof skills>);

  return (
    <div className="max-w-4xl mx-auto bg-white p-12 text-gray-800 font-serif">
      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="text-5xl font-light text-gray-900 tracking-widest uppercase">
          {personalDetails.fullName}
        </h1>
        <p className="mt-3 text-lg text-gray-500 tracking-wider">
          {[personalDetails.email, personalDetails.phone, personalDetails.website].filter(Boolean).join(' | ')}
        </p>
      </div>

      {/* Summary */}
      {personalDetails.summary && (
        <div className="mb-8">
          <p className="text-center text-gray-700 italic text-lg leading-relaxed">{personalDetails.summary}</p>
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <div className="mb-8">
          <h2 className="text-2xl font-normal text-center text-gray-700 tracking-widest uppercase mb-6">Experience</h2>
          <div className="space-y-6">
            {experience.map((exp) => (
              <div key={exp.id} className="relative pl-8">
                <div className="absolute left-0 top-1 h-full w-px bg-gray-200"></div>
                <div className="absolute left-[-4px] top-1 h-3 w-3 rounded-full bg-gray-400"></div>
                <p className="text-sm text-gray-500 mb-1">{formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}</p>
                <h3 className="text-xl font-semibold text-gray-900">{exp.position}</h3>
                <p className="font-medium text-gray-700">{exp.company} - {exp.location}</p>
                <div className="text-gray-600 text-sm mt-2 leading-relaxed whitespace-pre-line">{exp.description}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {education.length > 0 && (
        <div className="mb-8">
          <h2 className="text-2xl font-normal text-center text-gray-700 tracking-widest uppercase mb-6">Education</h2>
          {education.map((edu) => (
            <div key={edu.id} className="text-center mb-3">
              <h3 className="font-semibold text-gray-900">{edu.degree}, {edu.field}</h3>
              <p className="text-gray-700">{edu.institution} | {formatDate(edu.endDate)}</p>
            </div>
          ))}
        </div>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <div>
          <h2 className="text-2xl font-normal text-center text-gray-700 tracking-widest uppercase mb-6">Skills</h2>
          <div className="space-y-3">
            {Object.entries(groupedSkills).map(([category, categorySkills]) => (
              <div key={category} className="text-center">
                <h3 className="font-semibold text-gray-800">{category}</h3>
                <p className="text-gray-600 text-sm">
                  {categorySkills.map(skill => skill.name).join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
