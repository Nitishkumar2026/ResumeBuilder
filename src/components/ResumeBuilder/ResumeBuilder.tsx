import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Save, Download, Eye, ArrowLeft, Users, Share2, Info } from 'lucide-react';
import toast from 'react-hot-toast';
import { PersonalDetailsForm } from './PersonalDetailsForm';
import { EducationForm } from './EducationForm';
import { ExperienceForm } from './ExperienceForm';
import { SkillsForm } from './SkillsForm';
import { ResumePreview } from './ResumePreview';
import { TemplateSelector } from './TemplateSelector';
import { Modal } from '../common/Modal';
import { useAuth } from '../../contexts/AuthContext';
import { useResumes } from '../../hooks/useResumes';
import { Resume, PersonalDetails, Education, Experience, Skill } from '../../types';
import { generatePDF } from '../../utils/pdfGenerator';
import { supabase } from '../../lib/supabase';

const tabs = [
  { id: 'personal', label: 'Personal Details' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
];

export const ResumeBuilder: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { resumes, saveResume } = useResumes();
  
  const [activeTab, setActiveTab] = useState('personal');
  const [showPreview, setShowPreview] = useState(false);
  const [saving, setSaving] = useState(false);
  const [collaborationModalOpen, setCollaborationModalOpen] = useState(false);
  const [resumeData, setResumeData] = useState<Resume>({
    id: id || `resume-${Date.now()}`,
    userId: user?.id || '',
    title: 'My Resume',
    personalDetails: { fullName: '', email: '', phone: '', address: '', city: '', state: '', zipCode: '', website: '', linkedin: '', github: '', summary: '' },
    education: [],
    experience: [],
    skills: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    template: 'modern',
    isPublic: false,
  });

  useEffect(() => {
    if (id && resumes.length > 0) {
      const existingResume = resumes.find(r => r.id === id);
      if (existingResume) {
        setResumeData(existingResume);
      }
    }
  }, [id, resumes]);

  const handleSave = async () => {
    setSaving(true);
    const updatedResume = { ...resumeData, updatedAt: new Date().toISOString() };
    await saveResume(updatedResume);
    setResumeData(updatedResume); // To get the latest version if any server-side changes happened
    setSaving(false);
    toast.success('Resume saved successfully!');
  };

  const handleDownload = () => {
     toast.promise(generatePDF(resumeData), {
        loading: 'Generating PDF...',
        success: <b>PDF Downloaded!</b>,
        error: <b>Could not generate PDF.</b>
      });
  };

  const updateField = (field: keyof Resume, value: any) => {
    setResumeData(prev => ({ ...prev, [field]: value }));
  };

  const ActiveComponent = (() => {
    switch (activeTab) {
      case 'personal': return PersonalDetailsForm;
      case 'experience': return ExperienceForm;
      case 'education': return EducationForm;
      case 'skills': return SkillsForm;
      default: return () => null;
    }
  })();
  
  const componentProps = {
    personalDetails: resumeData.personalDetails, onChange: (d: PersonalDetails) => updateField('personalDetails', d),
    experience: resumeData.experience, onExperienceChange: (e: Experience[]) => updateField('experience', e),
    education: resumeData.education, onEducationChange: (e: Education[]) => updateField('education', e),
    skills: resumeData.skills, onSkillsChange: (s: Skill[]) => updateField('skills', s),
  };
  
  const getComponentProps = () => {
    switch (activeTab) {
        case 'personal': return { personalDetails: resumeData.personalDetails, onChange: (d: PersonalDetails) => updateField('personalDetails', d) };
        case 'experience': return { experience: resumeData.experience, onChange: (e: Experience[]) => updateField('experience', e) };
        case 'education': return { education: resumeData.education, onChange: (e: Education[]) => updateField('education', e) };
        case 'skills': return { skills: resumeData.skills, onChange: (s: Skill[]) => updateField('skills', s) };
        default: return {};
    }
  };

  if (showPreview) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white shadow-sm border-b border-gray-200 px-4 py-4 sticky top-0 z-20">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <button onClick={() => setShowPreview(false)} className="flex items-center text-gray-600 hover:text-gray-900">
              <ArrowLeft className="h-5 w-5 mr-2" /> Back to Editor
            </button>
            <div className="flex space-x-4">
              <button onClick={handleSave} disabled={saving} className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 disabled:opacity-50">
                {saving ? 'Saving...' : 'Save'}
              </button>
              <button onClick={handleDownload} className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700">
                <Download className="h-4 w-4 mr-2 inline" /> Download PDF
              </button>
            </div>
          </div>
        </div>
        <ResumePreview resume={resumeData} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <button onClick={() => navigate('/dashboard')} className="flex items-center text-gray-600 hover:text-gray-900 mr-4">
                <ArrowLeft className="h-5 w-5 mr-2" /> Dashboard
              </button>
              <input type="text" value={resumeData.title} onChange={(e) => updateField('title', e.target.value)} className="text-xl font-semibold text-gray-900 bg-transparent border-none focus:outline-none focus:ring-2 focus:ring-blue-500 rounded px-2 py-1" placeholder="Resume Title" />
            </div>
            <div className="flex items-center space-x-4">
              <button onClick={() => setCollaborationModalOpen(true)} className="flex items-center text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm">
                <Users className="h-4 w-4 mr-2" /> Collaborate
              </button>
              <button onClick={() => setShowPreview(true)} className="flex items-center text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm">
                <Eye className="h-4 w-4 mr-2" /> Preview
              </button>
              <button onClick={handleSave} disabled={saving} className="flex items-center bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 disabled:opacity-50 text-sm">
                <Save className="h-4 w-4 mr-2" /> {saving ? 'Saving...' : 'Save'}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <nav className="space-y-2 sticky top-24">
              {tabs.map((tab, index) => (
                <motion.button key={tab.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.1 }} onClick={() => setActiveTab(tab.id)} className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${activeTab === tab.id ? 'bg-blue-50 text-blue-700 border border-blue-200' : 'text-gray-700 hover:bg-gray-100'}`}>
                  {tab.label}
                </motion.button>
              ))}
              <div className="pt-4">
                <TemplateSelector selected={resumeData.template} onSelect={(t) => updateField('template', t)} />
              </div>
              <div className="pt-4">
                 <div className="bg-white p-4 rounded-lg border">
                    <div className="flex items-center justify-between">
                        <label htmlFor="isPublic" className="flex items-center text-sm font-medium text-gray-700">
                            <Share2 className="h-4 w-4 mr-2" /> Public Sharing
                        </label>
                        <div className="relative inline-block w-10 mr-2 align-middle select-none transition duration-200 ease-in">
                            <input type="checkbox" name="isPublic" id="isPublic" checked={resumeData.isPublic} onChange={(e) => updateField('isPublic', e.target.checked)} className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer"/>
                            <label htmlFor="isPublic" className="toggle-label block overflow-hidden h-6 rounded-full bg-gray-300 cursor-pointer"></label>
                        </div>
                    </div>
                    <p className="text-xs text-gray-500 mt-2">Enable to share a public, view-only link to your resume.</p>
                </div>
              </div>
            </nav>
          </div>

          <div className="lg:col-span-3">
            <motion.div key={activeTab} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} className="bg-white rounded-lg shadow-sm p-6">
              <ActiveComponent {...getComponentProps()} />
            </motion.div>
          </div>
        </div>
      </div>
      <Modal isOpen={collaborationModalOpen} onClose={() => setCollaborationModalOpen(false)} title="Real-time Collaboration">
        <div className="text-center">
            <Info className="h-12 w-12 text-blue-500 mx-auto mb-4" />
            <p className="text-gray-600">
                This feature requires a backend connection for real-time updates.
            </p>
            {supabase ? (
                 <p className="mt-2 text-green-600 font-semibold">Supabase is connected! Collaboration features can now be implemented.</p>
            ) : (
                 <p className="mt-2 text-orange-600 font-semibold">Please connect a Supabase project to enable real-time collaboration.</p>
            )}
        </div>
      </Modal>
    </div>
  );
};
