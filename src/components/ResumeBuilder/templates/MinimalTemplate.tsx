import React from 'react';
import { Resume } from '../../../types';
import { format } from 'date-fns';

interface MinimalTemplateProps {
  resume: Resume;
}

export const MinimalTemplate: React.FC<MinimalTemplateProps> = ({ resume }) => {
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
    <div className="max-w-4xl mx-auto bg-white p-8 text-gray-900 font-light font-sans">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-5xl font-thin text-gray-900 mb-4">
          {personalDetails.fullName}
        </h1>
        
        <div className="text-gray-600 space-y-1">
          {personalDetails.email && <div>{personalDetails.email}</div>}
          {personalDetails.phone && <div>{personalDetails.phone}</div>}
          {(personalDetails.city || personalDetails.state) && (
            <div>
              {[personalDetails.city, personalDetails.state].filter(Boolean).join(', ')}
            </div>
          )}
          {personalDetails.website && <div>{personalDetails.website}</div>}
        </div>
      </div>

      {/* Summary */}
      {personalDetails.summary && (
        <div className="mb-8">
          <p className="text-gray-700 leading-relaxed text-lg font-light">
            {personalDetails.summary}
          </p>
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <div className="mb-8">
          <h2 className="text-xl font-light text-gray-900 mb-6 pb-2 border-b border-gray-200">
            Experience
          </h2>
          <div className="space-y-6">
            {experience.map((exp) => (
              <div key={exp.id}>
                <div className="mb-2">
                  <h3 className="text-lg font-medium text-gray-900">{exp.position}</h3>
                  <div className="flex justify-between items-baseline">
                    <p className="text-gray-700">{exp.company}</p>
                    <span className="text-gray-500 text-sm">
                      {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}
                    </span>
                  </div>
                  {exp.location && <p className="text-gray-500 text-sm">{exp.location}</p>}
                </div>
                {exp.description && (
                  <div className="text-gray-700 leading-relaxed whitespace-pre-line">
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
        <div className="mb-8">
          <h2 className="text-xl font-light text-gray-900 mb-6 pb-2 border-b border-gray-200">
            Education
          </h2>
          <div className="space-y-4">
            {education.map((edu) => (
              <div key={edu.id}>
                <div className="flex justify-between items-baseline mb-1">
                  <div>
                    <h3 className="text-lg font-medium text-gray-900">
                      {edu.degree}
                    </h3>
                    <p className="text-gray-700">{edu.field}</p>
                    <p className="text-gray-600">{edu.institution}</p>
                    {edu.gpa && <p className="text-gray-500 text-sm">GPA: {edu.gpa}</p>}
                  </div>
                  <span className="text-gray-500 text-sm">
                    {formatDate(edu.startDate)} - {formatDate(edu.endDate)}
                  </span>
                </div>
                {edu.description && (
                  <p className="text-gray-700 mt-2">{edu.description}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <div className="mb-8">
          <h2 className="text-xl font-light text-gray-900 mb-6 pb-2 border-b border-gray-200">
            Skills
          </h2>
          <div className="space-y-3">
            {Object.entries(groupedSkills).map(([category, categorySkills]) => (
              <div key={category}>
                <h3 className="font-medium text-gray-900 mb-1">{category}</h3>
                <div className="text-gray-700">
                  {categorySkills.map(skill => skill.name).join(' • ')}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
