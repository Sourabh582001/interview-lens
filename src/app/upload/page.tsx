'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import MediaUploadForm from '@/components/upload/MediaUploadForm';
import MediaPlayer from '@/components/media-player/MediaPlayer';
import InterviewFeedback from '@/components/feedback/InterviewFeedback';
import { useUploadedInterviews } from '@/lib/providers';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function UploadPage() {
  const [mediaUrl, setMediaUrl] = useState<string | null>(null);
  const [mediaTitle, setMediaTitle] = useState<string>('');
  const [analysisId, setAnalysisId] = useState<string | null>(null);
  const { interviews } = useUploadedInterviews();

  // Find the most recent interview to display
  useEffect(() => {
    if (interviews.length > 0) {
      const mostRecent = interviews[0]; // interviews are sorted with newest first
      setMediaUrl(mostRecent.fileUrl);
      setMediaTitle(mostRecent.title);
      setAnalysisId(mostRecent.id);
    }
  }, [interviews]);

  const handleUploadSuccess = (url: string, title: string, id: string) => {
    setMediaUrl(url);
    setMediaTitle(title);
    setAnalysisId(id);
  };

  const handleReset = () => {
    setMediaUrl(null);
    setMediaTitle('');
    setAnalysisId(null);
  };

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
              <Link href="/dashboard">Dashboard</Link>
            </Button>
          </nav>
        </div>
      </header>

      <main className="flex-1 container py-8 px-4 sm:px-8">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold mb-8">Upload Interview Recording</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              {!mediaUrl ? (
                <Card>
                  <CardHeader>
                    <CardTitle>Upload Media</CardTitle>
                    <CardDescription>
                      Upload your interview recording in audio or video format (webm, mp4, m4a).
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <MediaUploadForm 
                      onUploadSuccess={handleUploadSuccess}
                    />
                  </CardContent>
                </Card>
              ) : (
                <Card>
                  <CardHeader>
                    <CardTitle>{mediaTitle}</CardTitle>
                    <div className="flex flex-col sm:flex-row gap-2 mt-2">
                      <Button className='cursor-pointer' onClick={handleReset} variant="outline" size="sm">
                        Upload Another Interview
                      </Button>
                      <Button asChild variant="outline" size="sm">
                        <Link href="/dashboard">View in Dashboard</Link>
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <MediaPlayer src={mediaUrl} />
                  </CardContent>
                </Card>
              )}
            </div>
            
            <div>
              {analysisId ? (
                <InterviewFeedback analysisId={analysisId} />
              ) : (
                <Card className="h-full flex flex-col justify-center items-center p-8 text-center">
                  <CardContent>
                    <div className="mb-4 text-muted-foreground">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={1.5}
                        stroke="currentColor"
                        className="w-12 h-12 mx-auto mb-4"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z"
                        />
                      </svg>
                    </div>
                    <h3 className="text-xl font-medium mb-2">Analysis Results</h3>
                    <p className="text-muted-foreground">
                      Upload an interview recording to see the analysis results here.
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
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