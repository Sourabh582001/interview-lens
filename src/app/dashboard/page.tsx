'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import MediaPlayer from '@/components/media-player/MediaPlayer';
import InterviewFeedback from '@/components/feedback/InterviewFeedback';
import { ArrowLeft, Plus, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { useUploadedInterviews } from '@/lib/providers';

export default function DashboardPage() {
  const { interviews, removeInterview } = useUploadedInterviews();
  const [selectedInterview, setSelectedInterview] = useState<any>(null);
  const [activeTab, setActiveTab] = useState('recording');

  // Set the first interview as selected when interviews change
  useEffect(() => {
    if (interviews.length > 0 && !selectedInterview) {
      setSelectedInterview(interviews[0]);
    } else if (interviews.length === 0) {
      setSelectedInterview(null);
    } else if (selectedInterview && !interviews.find(i => i.id === selectedInterview.id)) {
      // If selected interview was deleted, select the first available one
      setSelectedInterview(interviews[0]);
    }
  }, [interviews, selectedInterview]);

  const handleDeleteInterview = (id: string) => {
    if (confirm('Are you sure you want to delete this interview?')) {
      removeInterview(id);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatDuration = (duration?: string) => {
    // For now, we'll use a placeholder duration since we don't have actual duration
    return '45:00';
  };

  if (interviews.length === 0) {
    return (
      <div className="flex flex-col min-h-screen">
        <header className="border-b">
          <div className="container flex h-16 items-center px-4 sm:px-8">
            <Button variant="ghost" size="icon" asChild className="mr-2">
              <Link href="/">
                <ArrowLeft className="h-4 w-4" />
              </Link>
            </Button>
            <h1 className="text-2xl font-bold">InterviewLens</h1>
            <nav className="ml-auto flex gap-4">
              <Button variant="ghost" asChild>
                <Link href="/upload">Upload</Link>
              </Button>
            </nav>
          </div>
        </header>

        <main className="flex-1 container py-8 px-4 sm:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">No Interviews Yet</h2>
            <p className="text-muted-foreground mb-8">
              Upload your first interview recording to get started with analysis and feedback.
            </p>
            <Button asChild size="lg">
              <Link href="/upload">
                <Plus className="mr-2 h-4 w-4" /> Upload First Interview
              </Link>
            </Button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      <header className="border-b">
        <div className="container flex h-16 items-center px-4 sm:px-8">
          <Button variant="ghost" size="icon" asChild className="mr-2">
            <Link href="/">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
          <h1 className="text-2xl font-bold">InterviewLens</h1>
          <nav className="ml-auto flex gap-4">
            <Button variant="ghost" asChild>
              <Link href="/upload">Upload</Link>
            </Button>
          </nav>
        </div>
      </header>

      <main className="flex-1 container py-8 px-4 sm:px-8">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold">Your Interviews</h2>
          <Button asChild>
            <Link href="/upload">
              <Plus className="mr-2 h-4 w-4" /> New Interview
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Recent Interviews</CardTitle>
                <CardDescription>Select an interview to view details</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {interviews.map((interview) => (
                    <div 
                      key={interview.id}
                      className={`p-4 rounded-md cursor-pointer transition-colors relative group ${
                        selectedInterview?.id === interview.id ? 'bg-primary/10' : 'hover:bg-muted'
                      }`}
                      onClick={() => setSelectedInterview(interview)}
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h3 className="font-medium">{interview.title}</h3>
                          <div className="flex justify-between text-sm text-muted-foreground mt-1">
                            <span>{formatDate(interview.createdAt)}</span>
                            <span>{formatDuration()}</span>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="opacity-0 group-hover:opacity-100 transition-opacity ml-2"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteInterview(interview.id);
                          }}
                        >
                          <Trash2 className="h-4 w-4 text-red-500" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full" asChild>
                  <Link href="/upload">Upload New Interview</Link>
                </Button>
              </CardFooter>
            </Card>
          </div>

          <div className="lg:col-span-2">
            {selectedInterview ? (
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="recording" className="cursor-pointer">Recording</TabsTrigger>
                  <TabsTrigger value="feedback" className="cursor-pointer">Feedback</TabsTrigger>
                </TabsList>
                <TabsContent value="recording" className="mt-4">
                  <Card>
                    <CardHeader>
                      <CardTitle>{selectedInterview.title}</CardTitle>
                      <CardDescription>
                        Recorded on {formatDate(selectedInterview.createdAt)} • {formatDuration()}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <MediaPlayer src={selectedInterview.fileUrl} />
                    </CardContent>
                  </Card>
                </TabsContent>
                <TabsContent value="feedback" className="mt-4">
                  <InterviewFeedback analysisId={selectedInterview.id} analysis={selectedInterview} />
                </TabsContent>
              </Tabs>
            ) : (
              <Card className="h-full flex flex-col justify-center items-center p-8 text-center">
                <CardContent>
                  <h3 className="text-xl font-medium mb-2">Select an Interview</h3>
                  <p className="text-muted-foreground">
                    Choose an interview from the left to view details and feedback.
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </main>

      <footer className="border-t py-6">
        <div className="container px-4 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">© 2025 InterviewLens. All rights reserved.</p>
          <div className="flex gap-4">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/privacy">Privacy</Link>
            </Button>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/terms">Terms</Link>
            </Button>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/contact">Contact</Link>
            </Button>
          </div>
        </div>
      </footer>
    </div>
  );
}