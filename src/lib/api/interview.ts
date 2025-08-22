import axios from 'axios';

export interface AnalysisRequest {
  fileUrl: string;
  title: string;
  description?: string;
}

export interface IntervieweeFeedback {
  strengths: string[];
  improvements: string[];
  actionableTips: string[];
}

export interface RecruiterFeedback {
  missedAreas: string[];
  suggestedQuestions: string[];
}

export interface AnalysisResponse {
  id: string;
  title: string;
  description?: string;
  fileUrl: string;
  intervieweeFeedback: IntervieweeFeedback;
  recruiterFeedback: RecruiterFeedback;
  createdAt: string;
}

const API_URL = '/api/analyze';

export async function uploadAndAnalyzeInterview(file: File, title: string, description?: string): Promise<AnalysisResponse> {
  // First, we need to upload the file
  const formData = new FormData();
  formData.append('file', file);
  formData.append('title', title);
  if (description) {
    formData.append('description', description);
  }

  try {
    // In a real application, this would upload to a server
    // For now, we'll simulate the API response
    
    // Simulate upload delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Mock response
    return {
      id: `interview-${Date.now()}`,
      title,
      description,
      fileUrl: URL.createObjectURL(file),
      intervieweeFeedback: {
        strengths: [
          'Clear communication skills',
          'Strong technical knowledge in React',
          'Good problem-solving approach'
        ],
        improvements: [
          'Could provide more specific examples',
          'Sometimes speaks too quickly',
          'Could improve explanation of system design concepts'
        ],
        actionableTips: [
          'Practice the STAR method for behavioral questions',
          'Prepare 2-3 strong examples for each common question type',
          'Slow down when explaining complex concepts'
        ]
      },
      recruiterFeedback: {
        missedAreas: [
          'Did not explore candidate\'s experience with testing',
          'Limited discussion on team collaboration',
          'No questions about handling conflicts'
        ],
        suggestedQuestions: [
          'How do you approach testing in your projects?',
          'Can you describe a situation where you had to work with a difficult team member?',
          'How do you handle disagreements with colleagues about technical decisions?'
        ]
      },
      createdAt: new Date().toISOString()
    };
  } catch (error) {
    console.error('Error uploading and analyzing interview:', error);
    throw error;
  }
}

export async function getInterviewAnalysis(id: string): Promise<AnalysisResponse> {
  try {
    // In a real application, this would fetch from an API
    // For now, we'll simulate the API response
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // This is just a mock - in a real app, we would fetch the actual data
    return {
      id,
      title: 'Mock Interview Analysis',
      description: 'This is a mock interview analysis',
      fileUrl: '',
      intervieweeFeedback: {
        strengths: [
          'Clear communication skills',
          'Strong technical knowledge',
          'Good problem-solving approach'
        ],
        improvements: [
          'Could provide more specific examples',
          'Sometimes speaks too quickly',
          'Could improve explanation of system design concepts'
        ],
        actionableTips: [
          'Practice the STAR method for behavioral questions',
          'Prepare 2-3 strong examples for each common question type',
          'Slow down when explaining complex concepts'
        ]
      },
      recruiterFeedback: {
        missedAreas: [
          'Did not explore candidate\'s experience with testing',
          'Limited discussion on team collaboration',
          'No questions about handling conflicts'
        ],
        suggestedQuestions: [
          'How do you approach testing in your projects?',
          'Can you describe a situation where you had to work with a difficult team member?',
          'How do you handle disagreements with colleagues about technical decisions?'
        ]
      },
      createdAt: new Date().toISOString()
    };
  } catch (error) {
    console.error('Error fetching interview analysis:', error);
    throw error;
  }
}