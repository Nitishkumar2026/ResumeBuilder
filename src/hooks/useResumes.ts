import { useState, useEffect, useCallback } from 'react';
import { Resume } from '../types';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';

export const useResumes = () => {
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  const loadResumes = useCallback(async () => {
    if (!user) return;
    setLoading(true);

    if (supabase) {
      // Supabase logic
      const { data, error } = await supabase
        .from('resumes')
        .select('*')
        .eq('userId', user.id)
        .order('updatedAt', { ascending: false });

      if (error) {
        console.error('Error fetching resumes from Supabase:', error);
        setResumes([]);
      } else {
        setResumes(data as Resume[]);
      }
    } else {
      // LocalStorage fallback
      const allResumes = JSON.parse(localStorage.getItem('resumes') || '[]');
      const userResumes = allResumes.filter((resume: Resume) => resume.userId === user?.id);
      setResumes(userResumes);
    }
    setLoading(false);
  }, [user]);

  useEffect(() => {
    if (user) {
      loadResumes();
    }
  }, [user, loadResumes]);

  const saveResume = async (resume: Resume) => {
    const updatedResume = { ...resume, updatedAt: new Date().toISOString() };
    
    if (supabase && user) {
      const { data, error } = await supabase
        .from('resumes')
        .upsert({ ...updatedResume, userId: user.id })
        .select();

      if (error) {
        console.error('Error saving resume to Supabase:', error);
      }
    } else {
      const allResumes = JSON.parse(localStorage.getItem('resumes') || '[]');
      const existingIndex = allResumes.findIndex((r: Resume) => r.id === resume.id);
      
      if (existingIndex >= 0) {
        allResumes[existingIndex] = updatedResume;
      } else {
        allResumes.push(updatedResume);
      }
      
      localStorage.setItem('resumes', JSON.stringify(allResumes));
    }
    await loadResumes();
  };

  const deleteResume = async (resumeId: string) => {
    if (supabase) {
      const { error } = await supabase.from('resumes').delete().eq('id', resumeId);
      if (error) {
        console.error('Error deleting resume from Supabase:', error);
      }
    } else {
      const allResumes = JSON.parse(localStorage.getItem('resumes') || '[]');
      const filteredResumes = allResumes.filter((r: Resume) => r.id !== resumeId);
      localStorage.setItem('resumes', JSON.stringify(filteredResumes));
    }
    await loadResumes();
  };

  return {
    resumes,
    loading,
    saveResume,
    deleteResume,
    refreshResumes: loadResumes,
  };
};

export const usePublicResume = (resumeId: string | undefined) => {
    const [resume, setResume] = useState<Resume | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchResume = async () => {
            if (!resumeId) {
                setLoading(false);
                setError("No resume ID provided.");
                return;
            }

            setLoading(true);
            setError(null);

            if (supabase) {
                const { data, error: dbError } = await supabase
                    .from('resumes')
                    .select('*')
                    .eq('id', resumeId)
                    .eq('isPublic', true)
                    .single();
                
                if (dbError || !data) {
                    setError("Resume not found or is not public.");
                    setResume(null);
                } else {
                    setResume(data as Resume);
                }
            } else {
                // LocalStorage fallback
                const allResumes = JSON.parse(localStorage.getItem('resumes') || '[]');
                const publicResume = allResumes.find((r: Resume) => r.id === resumeId && r.isPublic);
                if (publicResume) {
                    setResume(publicResume);
                } else {
                    setError("Resume not found or is not public.");
                }
            }
            setLoading(false);
        };

        fetchResume();
    }, [resumeId]);

    return { resume, loading, error };
};
