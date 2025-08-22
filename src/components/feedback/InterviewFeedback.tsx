'use client';

import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import FeedbackCard from './FeedbackCard';
import { AnalysisResponse } from '@/lib/api/interview';
import { useInterviewAnalysis } from '@/lib/api/hooks';
import { Card, CardContent } from '@/components/ui/card';

interface InterviewFeedbackProps {
  analysisId: string;
  analysis?: AnalysisResponse;
}

export default function InterviewFeedback({ analysisId, analysis: providedAnalysis }: InterviewFeedbackProps) {
  const [activeTab, setActiveTab] = useState('interviewee');
  const { data: fetchedAnalysis, isLoading, error } = useInterviewAnalysis(analysisId);
  
  // Use provided analysis if available, otherwise use fetched analysis
  const analysis = providedAnalysis || fetchedAnalysis;
  
  if (isLoading) {
    return (
      <Card>
        <CardContent className="p-6 flex justify-center items-center">
          <p>Loading analysis results...</p>
        </CardContent>
      </Card>
    );
  }
  
  if (error || !analysis) {
    return (
      <Card>
        <CardContent className="p-6">
          <p className="text-red-500">Error loading analysis results. Please try again.</p>
        </CardContent>
      </Card>
    );
  }
  
  const { intervieweeFeedback, recruiterFeedback } = analysis;

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      <h2 className="text-2xl font-bold text-center mb-6">
        Interview Analysis Results
      </h2>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="interviewee" className='cursor-pointer'>For Interviewee</TabsTrigger>
          <TabsTrigger value="recruiter" className='cursor-pointer'>For Recruiter</TabsTrigger>
        </TabsList>

        <TabsContent value="interviewee" className="space-y-4 mt-4">
          <div className="flex flex-col gap-4">
            <FeedbackCard
              title="Strengths"
              description="What went well"
              items={intervieweeFeedback.strengths}
              type="positive"
            />
            <FeedbackCard
              title="Areas for Improvement"
              description="What could be better"
              items={intervieweeFeedback.improvements}
              type="negative"
            />
            <FeedbackCard
              title="Actionable Tips"
              description="What to do next"
              items={intervieweeFeedback.actionableTips}
              type="neutral"
            />
          </div>
        </TabsContent>

        <TabsContent value="recruiter" className="space-y-4 mt-4">
          <div className="flex flex-col gap-4">
            <FeedbackCard
              title="Missed Areas"
              description="Topics that weren't covered"
              items={recruiterFeedback.missedAreas}
              type="negative"
            />
            <FeedbackCard
              title="Suggested Questions"
              description="Questions to consider for next time"
              items={recruiterFeedback.suggestedQuestions}
              type="neutral"
            />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}