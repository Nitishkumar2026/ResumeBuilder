import React from 'react';
import { Resume } from '../../../types';
import { Mail, Phone, MapPin, Globe, Linkedin, Github } from 'lucide-react';
import { format } from 'date-fns';

interface CreativeTemplateProps {
  resume: Resume;
}

export const CreativeTemplate: React.FC<CreativeTemplateProps> = ({ resume }) => {
  const { personalDetails, experience, education, skills } = resume;

  const formatDate = (dateString: string) => {
    if (!dateString) return 'Present';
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
    <div className="max-w-4xl mx-auto bg-white flex font-sans">
      {/* Left Sidebar */}
      <div className="w-1/3 bg-gray-800 text-white p-8">
        <h1 className="text-3xl font-bold text-white mb-2">{personalDetails.fullName}</h1>
        <div className="border-b-2 border-yellow-400 w-1/4 mb-6"></div>

        <div className="space-y-4 text-sm">
          {personalDetails.email && <div className="flex items-center"><Mail className="h-4 w-4 mr-3 text-yellow-400" /><span>{personalDetails.email}</span></div>}
          {personalDetails.phone && <div className="flex items-center"><Phone className="h-4 w-4 mr-3 text-yellow-400" /><span>{personalDetails.phone}</span></div>}
          {(personalDetails.city || personalDetails.state) && <div className="flex items-center"><MapPin className="h-4 w-4 mr-3 text-yellow-400" /><span>{[personalDetails.city, personalDetails.state].filter(Boolean).join(', ')}</span></div>}
          {personalDetails.website && <div className="flex items-center"><Globe className="h-4 w-4 mr-3 text-yellow-400" /><span>{personalDetails.website}</span></div>}
          {personalDetails.linkedin && <div className="flex items-center"><Linkedin className="h-4 w-4 mr-3 text-yellow-400" /><span>LinkedIn</span></div>}
          {personalDetails.github && <div className="flex items-center"><Github className="h-4 w-4 mr-3 text-yellow-400" /><span>GitHub</span></div>}
        </div>

        {skills.length > 0 && (
          <div className="mt-8">
            <h2 className="text-xl font-semibold text-yellow-400 mb-4 uppercase tracking-wider">Skills</h2>
            {Object.entries(groupedSkills).map(([category, categorySkills]) => (
              <div key={category} className="mb-4">
                <h3 className="font-bold text-white mb-2">{category}</h3>
                <ul className="list-disc list-inside text-sm space-y-1">
                  {categorySkills.map(skill => <li key={skill.id}>{skill.name}</li>)}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="w-2/3 p-8">
        {personalDetails.summary && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b-2 border-gray-200 pb-2">Profile</h2>
            <p className="text-gray-700 leading-relaxed">{personalDetails.summary}</p>
          </div>
        )}

        {experience.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b-2 border-gray-200 pb-2">Experience</h2>
            <div className="space-y-6">
              {experience.map(exp => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline">
                    <h3 className="text-lg font-semibold">{exp.position}</h3>
                    <span className="text-sm text-gray-600">{formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}</span>
                  </div>
                  <p className="text-md font-medium text-yellow-600">{exp.company} | {exp.location}</p>
                  <div className="text-sm text-gray-700 mt-2 whitespace-pre-line">{exp.description}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {education.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b-2 border-gray-200 pb-2">Education</h2>
            <div className="space-y-4">
              {education.map(edu => (
                <div key={edu.id}>
                  <div className="flex justify-between items-baseline">
                    <h3 className="text-lg font-semibold">{edu.degree}, {edu.field}</h3>
                    <span className="text-sm text-gray-600">{formatDate(edu.startDate)} - {formatDate(edu.endDate)}</span>
                  </div>
                  <p className="text-md font-medium text-yellow-600">{edu.institution}</p>
                  {edu.description && <p className="text-sm text-gray-700 mt-1">{edu.description}</p>}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
