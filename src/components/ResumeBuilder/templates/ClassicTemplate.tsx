import React from 'react';
import { Resume } from '../../../types';
import { format } from 'date-fns';

interface ClassicTemplateProps {
  resume: Resume;
}

export const ClassicTemplate: React.FC<ClassicTemplateProps> = ({ resume }) => {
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
    if (!acc[skill.category]) {
      acc[skill.category] = [];
    }
    acc[skill.category].push(skill);
    return acc;
  }, {} as Record<string, typeof skills>);

  return (
    <div className="max-w-4xl mx-auto bg-white p-8 text-gray-900 font-serif">
      {/* Header */}
      <div className="text-center border-b-2 border-gray-800 pb-4 mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2 uppercase tracking-wide">
          {personalDetails.fullName}
        </h1>
        
        <div className="text-gray-700">
          {personalDetails.address && <div>{personalDetails.address}</div>}
          <div>
            {[personalDetails.city, personalDetails.state, personalDetails.zipCode]
              .filter(Boolean)
              .join(', ')}
          </div>
          <div className="mt-1">
            {personalDetails.phone && <span>{personalDetails.phone}</span>}
            {personalDetails.phone && personalDetails.email && <span> • </span>}
            {personalDetails.email && <span>{personalDetails.email}</span>}
          </div>
          {(personalDetails.website || personalDetails.linkedin) && (
            <div className="mt-1">
              {personalDetails.website && <span>{personalDetails.website}</span>}
              {personalDetails.website && personalDetails.linkedin && <span> • </span>}
              {personalDetails.linkedin && <span>{personalDetails.linkedin}</span>}
            </div>
          )}
        </div>
      </div>

      {/* Summary */}
      {personalDetails.summary && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-3 uppercase tracking-wide border-b border-gray-400 pb-1">
            Professional Summary
          </h2>
          <p className="text-gray-700 leading-relaxed text-justify">{personalDetails.summary}</p>
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-3 uppercase tracking-wide border-b border-gray-400 pb-1">
            Professional Experience
          </h2>
          <div className="space-y-4">
            {experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="text-base font-bold text-gray-900">{exp.position}</h3>
                  <span className="text-gray-700 text-sm">
                    {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}
                  </span>
                </div>
                <div className="flex justify-between items-baseline mb-2">
                  <p className="font-semibold text-gray-800">{exp.company}</p>
                  {exp.location && <span className="text-gray-600 text-sm">{exp.location}</span>}
                </div>
                {exp.description && (
                  <div className="text-gray-700 text-sm leading-relaxed whitespace-pre-line ml-4">
                    {exp.description}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {education.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-3 uppercase tracking-wide border-b border-gray-400 pb-1">
            Education
          </h2>
          <div className="space-y-3">
            {education.map((edu) => (
              <div key={edu.id}>
                <div className="flex justify-between items-baseline">
                  <div>
                    <h3 className="font-bold text-gray-900">
                      {edu.degree} in {edu.field}
                    </h3>
                    <p className="text-gray-800">{edu.institution}</p>
                    {edu.gpa && <p className="text-gray-600 text-sm">GPA: {edu.gpa}</p>}
                  </div>
                  <span className="text-gray-700 text-sm">
                    {formatDate(edu.startDate)} - {formatDate(edu.endDate)}
                  </span>
                </div>
                {edu.description && (
                  <p className="text-gray-700 text-sm mt-1">{edu.description}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-3 uppercase tracking-wide border-b border-gray-400 pb-1">
            Technical Skills
          </h2>
          <div className="space-y-2">
            {Object.entries(groupedSkills).map(([category, categorySkills]) => (
              <div key={category} className="text-sm">
                <span className="font-semibold text-gray-900">{category}: </span>
                <span className="text-gray-700">
                  {categorySkills.map(skill => skill.name).join(', ')}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
