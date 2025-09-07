import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plus, FileText, Edit, Download, Trash2, Calendar, MoreVertical, Share2, Inbox } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../contexts/AuthContext';
import { useResumes } from '../hooks/useResumes';
import { Resume } from '../types';
import { format } from 'date-fns';
import { generatePDF } from '../utils/pdfGenerator';
import { SampleResumeGenerator } from '../components/Dashboard/SampleDataGenerator';

export const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const { resumes, loading, deleteResume, refreshResumes } = useResumes();
  const [menuOpen, setMenuOpen] = useState<string | null>(null);

  const handleDownload = async (resume: Resume) => {
    toast.promise(
      generatePDF(resume),
      {
        loading: 'Generating PDF...',
        success: <b>PDF Downloaded!</b>,
        error: <b>Could not generate PDF.</b>
      }
    );
  };

  const handleDelete = (resumeId: string) => {
    if (window.confirm('Are you sure you want to delete this resume?')) {
      deleteResume(resumeId);
      toast.success('Resume deleted successfully.');
    }
  };

  const handleShare = (resume: Resume) => {
    if (!resume.isPublic) {
      toast.error('This resume is not public. Please enable sharing in the editor.');
      return;
    }
    const shareUrl = `${window.location.origin}/share/${resume.id}`;
    navigator.clipboard.writeText(shareUrl);
    toast.success('Public link copied to clipboard!');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your resumes...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back, {user?.name}!
          </h1>
          <p className="mt-2 text-gray-600">
            Here's your resume dashboard. Let's get you hired!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
        >
          {/* Stats Cards */}
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <FileText className="h-8 w-8 text-blue-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Resumes</p>
                <p className="text-2xl font-bold text-gray-900">{resumes.length}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <Calendar className="h-8 w-8 text-green-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Last Updated</p>
                <p className="text-2xl font-bold text-gray-900">
                  {resumes.length > 0 
                    ? format(new Date(resumes.sort((a,b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())[0].updatedAt), 'MMM dd')
                    : 'N/A'
                  }
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <Download className="h-8 w-8 text-purple-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Downloads</p>
                <p className="text-2xl font-bold text-gray-900">
                  {resumes.length * 2}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Action Section */}
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8"
        >
          <div className="lg:col-span-1 bg-white rounded-lg shadow p-6 flex flex-col items-center justify-center text-center h-full">
             <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Create a New Resume
              </h3>
              <p className="text-gray-600 mb-6">
                Start from scratch and build your resume step-by-step.
              </p>
            <Link
              to="/builder"
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 transition-colors shadow-sm"
            >
              <Plus className="h-5 w-5 mr-2" />
              Start From Blank
            </Link>
          </div>

          <div className="lg:col-span-2">
            <SampleResumeGenerator onDataGenerated={refreshResumes} />
          </div>
        </motion.div>

        {/* Resume List Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Resumes</h2>
          {resumes.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-lg shadow-sm border-2 border-dashed border-gray-200">
              <Inbox className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Your resume list is empty
              </h3>
              <p className="text-gray-600">
                Create a new resume or generate a sample to get started.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {resumes.map((resume, index) => (
                <motion.div
                  key={resume.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                  className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow overflow-hidden"
                >
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 mb-1">
                          {resume.title}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {resume.personalDetails.fullName}
                        </p>
                      </div>
                      <div className="relative">
                        <button
                          onClick={() => setMenuOpen(menuOpen === resume.id ? null : resume.id)}
                          className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
                        >
                          <MoreVertical className="h-5 w-5" />
                        </button>
                        {menuOpen === resume.id && (
                          <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-10 border border-gray-200">
                            <div className="py-1">
                              <Link
                                to={`/builder/${resume.id}`}
                                className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                                onClick={() => setMenuOpen(null)}
                              >
                                <Edit className="h-4 w-4 mr-2" />
                                Edit Resume
                              </Link>
                              <button
                                onClick={() => {
                                  handleDownload(resume);
                                  setMenuOpen(null);
                                }}
                                className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                              >
                                <Download className="h-4 w-4 mr-2" />
                                Download PDF
                              </button>
                               <button
                                onClick={() => {
                                  handleShare(resume);
                                  setMenuOpen(null);
                                }}
                                className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                              >
                                <Share2 className="h-4 w-4 mr-2" />
                                Share Public Link
                              </button>
                              <button
                                onClick={() => {
                                  handleDelete(resume.id);
                                  setMenuOpen(null);
                                }}
                                className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                              >
                                <Trash2 className="h-4 w-4 mr-2" />
                                Delete Resume
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center text-sm text-gray-600">
                        <span className="font-medium">Template:</span>
                        <span className="ml-1 capitalize">{resume.template}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <span className="font-medium">Public:</span>
                        <span className={`ml-1 px-2 py-0.5 rounded-full text-xs ${resume.isPublic ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                          {resume.isPublic ? 'Yes' : 'No'}
                        </span>
                      </div>
                    </div>

                    <div className="text-xs text-gray-500 mb-4">
                      Updated {format(new Date(resume.updatedAt), 'PPp')}
                    </div>

                    <div className="flex space-x-2">
                      <Link
                        to={`/builder/${resume.id}`}
                        className="flex-1 bg-blue-600 text-white text-center py-2 px-4 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors"
                      >
                        Edit
                      </Link>
                      <button
                        onClick={() => handleDownload(resume)}
                        className="flex-1 bg-gray-100 text-gray-700 py-2 px-4 rounded-md text-sm font-medium hover:bg-gray-200 transition-colors"
                      >
                        Download
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};
