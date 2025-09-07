import React from 'react';
import { useParams } from 'react-router-dom';
import { usePublicResume } from '../hooks/useResumes';
import { ResumePreview } from '../components/ResumeBuilder/ResumePreview';
import { AlertTriangle, Loader } from 'lucide-react';

export const PublicResumePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { resume, loading, error } = usePublicResume(id);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center">
        <Loader className="h-12 w-12 animate-spin text-blue-600" />
        <p className="mt-4 text-gray-700">Loading Resume...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4">
        <div className="bg-white p-8 rounded-lg shadow-md text-center">
          <AlertTriangle className="h-16 w-16 text-red-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Oops! Something went wrong.</h1>
          <p className="text-gray-600">{error}</p>
        </div>
      </div>
    );
  }

  if (!resume) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <p>Resume not found.</p>
      </div>
    );
  }

  return <ResumePreview resume={resume} />;
};
