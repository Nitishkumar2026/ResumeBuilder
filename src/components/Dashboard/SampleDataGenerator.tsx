import React, { useState } from 'react';
import { Briefcase, Palette, Code, Database, Megaphone, ClipboardList, Brush, Calculator, Users as UsersIcon } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useResumes } from '../../hooks/useResumes';
import { 
  generateSoftwareDeveloperResume, 
  generateProductManagerResume, 
  generateUIDesignerResume,
  generateDataScientistResume,
  generateMarketingManagerResume,
  generateProjectManagerResume,
  generateGraphicDesignerResume,
  generateAccountantResume,
  generateHRManagerResume
} from '../../utils/sampleData';
import toast from 'react-hot-toast';

interface SampleResumeGeneratorProps {
  onDataGenerated: () => void;
}

export const SampleResumeGenerator: React.FC<SampleResumeGeneratorProps> = ({ onDataGenerated }) => {
  const { user } = useAuth();
  const { saveResume } = useResumes();
  const [loading, setLoading] = useState<string | null>(null);

  const handleGenerate = async (role: string) => {
    if (!user) return;
    setLoading(role);
    
    let resume;
    switch (role) {
      case 'dev': resume = generateSoftwareDeveloperResume(user.id); break;
      case 'pm': resume = generateProductManagerResume(user.id); break;
      case 'ui-ux': resume = generateUIDesignerResume(user.id); break;
      case 'data-scientist': resume = generateDataScientistResume(user.id); break;
      case 'marketing': resume = generateMarketingManagerResume(user.id); break;
      case 'project-manager': resume = generateProjectManagerResume(user.id); break;
      case 'graphic-designer': resume = generateGraphicDesignerResume(user.id); break;
      case 'accountant': resume = generateAccountantResume(user.id); break;
      case 'hr-manager': resume = generateHRManagerResume(user.id); break;
      default: setLoading(null); return;
    }

    await saveResume(resume);
    toast.success(`${resume.title} created successfully!`);
    onDataGenerated();
    setLoading(null);
  };

  const sampleRoles = [
    { role: 'dev', title: 'Software Developer', icon: Code, color: 'text-blue-600' },
    { role: 'pm', title: 'Product Manager', icon: Briefcase, color: 'text-green-600' },
    { role: 'ui-ux', title: 'UI/UX Designer', icon: Palette, color: 'text-purple-600' },
    { role: 'data-scientist', title: 'Data Scientist', icon: Database, color: 'text-indigo-600' },
    { role: 'marketing', title: 'Marketing Manager', icon: Megaphone, color: 'text-pink-600' },
    { role: 'project-manager', title: 'Project Manager', icon: ClipboardList, color: 'text-orange-600' },
    { role: 'graphic-designer', title: 'Graphic Designer', icon: Brush, color: 'text-teal-600' },
    { role: 'accountant', title: 'Accountant', icon: Calculator, color: 'text-gray-600' },
    { role: 'hr-manager', title: 'HR Manager', icon: UsersIcon, color: 'text-red-600' },
  ];

  return (
    <div className="bg-white rounded-lg shadow p-6 h-full">
      <h3 className="text-lg font-semibold text-gray-900 mb-2">
        Start with a Pre-Built Sample
      </h3>
      <p className="text-gray-600 mb-6">
        Generate a high-quality resume for a specific role in just one click.
      </p>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {sampleRoles.map((item) => (
          <button
            key={item.role}
            onClick={() => handleGenerate(item.role)}
            disabled={!!loading}
            className="flex flex-col items-center justify-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 hover:shadow-sm transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <item.icon className={`h-8 w-8 mb-2 ${item.color}`} />
            <span className="font-medium text-gray-700 text-center text-sm">
              {loading === item.role ? 'Generating...' : item.title}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};
