'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState, createContext, useContext, useEffect, ReactNode } from 'react';
import { AnalysisResponse } from './api/interview';

// Create context for interviews
interface InterviewContextType {
  interviews: AnalysisResponse[];
  addInterview: (interview: AnalysisResponse) => void;
  removeInterview: (id: string) => void;
  getInterviewById: (id: string) => AnalysisResponse | undefined;
}

const InterviewContext = createContext<InterviewContextType | undefined>(undefined);

// Provider component
export function InterviewProvider({ children }: { children: ReactNode }) {
  const [interviews, setInterviews] = useState<AnalysisResponse[]>([]);

  // Load interviews from localStorage on mount
  useEffect(() => {
    const savedInterviews = localStorage.getItem('uploadedInterviews');
    if (savedInterviews) {
      try {
        setInterviews(JSON.parse(savedInterviews));
      } catch (error) {
        console.error('Error parsing saved interviews:', error);
      }
    }
  }, []);

  // Save interviews to localStorage whenever interviews change
  useEffect(() => {
    localStorage.setItem('uploadedInterviews', JSON.stringify(interviews));
  }, [interviews]);

  const addInterview = (interview: AnalysisResponse) => {
    setInterviews(prev => [interview, ...prev]);
  };

  const removeInterview = (id: string) => {
    setInterviews(prev => prev.filter(interview => interview.id !== id));
  };

  const getInterviewById = (id: string) => {
    return interviews.find(interview => interview.id === id);
  };

  const value = {
    interviews,
    addInterview,
    removeInterview,
    getInterviewById,
  };

  return (
    <InterviewContext.Provider value={value}>
      {children}
    </InterviewContext.Provider>
  );
}

// Custom hook to use the context
export function useUploadedInterviews() {
  const context = useContext(InterviewContext);
  if (context === undefined) {
    throw new Error('useUploadedInterviews must be used within an InterviewProvider');
  }
  return context;
}

// Create a client
const queryClient = new QueryClient();

export function Providers({ children }: { children: ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      <InterviewProvider>
        {children}
      </InterviewProvider>
    </QueryClientProvider>
  );
}