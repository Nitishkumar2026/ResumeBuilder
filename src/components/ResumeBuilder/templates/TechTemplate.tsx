import React from 'react';
import { Resume } from '../../../types';
import { Mail, Phone, MapPin, Globe, Linkedin, Github } from 'lucide-react';
import { format } from 'date-fns';

interface TechTemplateProps {
  resume: Resume;
}

export const TechTemplate: React.FC<TechTemplateProps> = ({ resume }) => {
  const { personalDetails, experience, education, skills } = resume;

  const formatDate = (dateString: string) => {
    if (!dateString) return 'Present';
    try {
      return format(new Date(dateString), 'yyyy');
    } catch {
      return dateString;
    }
  };

  const groupedSkills = skills.reduce((acc, skill) => {
    (acc[skill.category] = acc[skill.category] || []).push(skill);
    return acc;
  }, {} as Record<string, typeof skills>);

  return (
    <div className="max-w-4xl mx-auto bg-gray-900 text-gray-300 font-sans flex">
      {/* Left Sidebar */}
      <div className="w-1/3 bg-gray-800 p-6">
        <h1 className="text-3xl font-bold text-white mb-1">{personalDetails.fullName}</h1>
        <div className="border-b-2 border-cyan-400 w-1/4 mb-6"></div>

        <div className="space-y-4 text-sm">
          {personalDetails.email && <div className="flex items-center"><Mail className="h-4 w-4 mr-3 text-cyan-400" /><span>{personalDetails.email}</span></div>}
          {personalDetails.phone && <div className="flex items-center"><Phone className="h-4 w-4 mr-3 text-cyan-400" /><span>{personalDetails.phone}</span></div>}
          {personalDetails.github && <div className="flex items-center"><Github className="h-4 w-4 mr-3 text-cyan-400" /><span>GitHub</span></div>}
          {personalDetails.linkedin && <div className="flex items-center"><Linkedin className="h-4 w-4 mr-3 text-cyan-400" /><span>LinkedIn</span></div>}
          {personalDetails.website && <div className="flex items-center"><Globe className="h-4 w-4 mr-3 text-cyan-400" /><span>Website</span></div>}
        </div>

        {skills.length > 0 && (
          <div className="mt-8">
            <h2 className="text-lg font-semibold text-cyan-400 mb-4 uppercase tracking-wider">Skills</h2>
            {Object.entries(groupedSkills).map(([category, categorySkills]) => (
              <div key={category} className="mb-4">
                <h3 className="font-bold text-white mb-2">{category}</h3>
                <ul className="text-sm space-y-1">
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
            <h2 className="text-xl font-bold text-white mb-4 border-b-2 border-gray-700 pb-2">Profile</h2>
            <p className="text-gray-400 leading-relaxed">{personalDetails.summary}</p>
          </div>
        )}

        {experience.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-bold text-white mb-4 border-b-2 border-gray-700 pb-2">Experience</h2>
            <div className="space-y-6">
              {experience.map(exp => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline">
                    <h3 className="text-lg font-semibold text-cyan-400">{exp.position}</h3>
                    <span className="text-sm text-gray-500">{formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}</span>
                  </div>
                  <p className="text-md font-medium text-white">{exp.company}</p>
                  <div className="text-sm text-gray-400 mt-2 whitespace-pre-line">{exp.description}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {education.length > 0 && (
          <div>
            <h2 className="text-xl font-bold text-white mb-4 border-b-2 border-gray-700 pb-2">Education</h2>
            <div className="space-y-4">
              {education.map(edu => (
                <div key={edu.id}>
                  <div className="flex justify-between items-baseline">
                    <h3 className="text-lg font-semibold text-cyan-400">{edu.degree}</h3>
                    <span className="text-sm text-gray-500">{formatDate(edu.endDate)}</span>
                  </div>
                  <p className="text-md font-medium text-white">{edu.institution}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
