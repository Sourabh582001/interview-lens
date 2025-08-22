'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { mediaFileSchema, MediaFileFormValues, validateFile } from '@/lib/validators';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useUploadedInterviews } from '@/lib/providers';

interface MediaUploadFormProps {
  onUploadSuccess: (url: string, title: string, id: string) => void;
}

export default function MediaUploadForm({ onUploadSuccess }: MediaUploadFormProps) {
  const [internalIsUploading, setInternalIsUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const { addInterview } = useUploadedInterviews();
  
  const isUploading = internalIsUploading;

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<MediaFileFormValues>({
    resolver: zodResolver(mediaFileSchema),
    defaultValues: {
      title: '',
      description: '',
    },
  });

  const onSubmit = async (data: MediaFileFormValues) => {
    // Validate file first
    if (!selectedFile) {
      setFileError('Please select a file');
      return;
    }
    
    const fileValidation = validateFile(selectedFile);
    if (!fileValidation.valid) {
      setFileError(fileValidation.message || 'Invalid file');
      return;
    }
    
    setInternalIsUploading(true);
    try {
      // In a real app, we would upload the file to a server here
      console.log('Submitting form with data:', { ...data, file: selectedFile });
      
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));
      
      // Create a blob URL for the file to simulate a server URL
      const fileUrl = URL.createObjectURL(selectedFile);
      const mockAnalysisId = 'analysis-' + Math.random().toString(36).substring(2, 10);
      
      // Create the interview object
      const interview = {
        id: mockAnalysisId,
        title: data.title,
        description: data.description,
        fileUrl: fileUrl,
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
      
      // Save to local storage
      addInterview(interview);
      
      // Call the onUploadSuccess callback with the URL, title, and analysis ID
      onUploadSuccess(fileUrl, data.title, mockAnalysisId);
      
      // Reset form after successful upload
      reset();
      setSelectedFile(null);
      setFileError(null);
    } catch (error) {
      console.error('Error uploading file:', error);
      alert('Error uploading file. Please try again.');
    } finally {
      setInternalIsUploading(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setSelectedFile(file);
    
    if (file) {
      const validation = validateFile(file);
      if (!validation.valid) {
        setFileError(validation.message || 'Invalid file');
      } else {
        setFileError(null);
      }
    } else {
      setFileError('Please select a file');
    }
  };

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle>Upload Interview Recording</CardTitle>
        <CardDescription>
          Upload your audio or video interview recording for analysis.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="file" className="text-sm font-medium">
              Interview Recording (webm, m4a)
            </label>
            <Input
              id="file"
              type="file"
              accept="audio/webm,video/webm,audio/mp4,audio/x-m4a"
              onChange={handleFileChange}
              className="cursor-pointer"
            />
            {fileError && (
              <p className="text-sm text-red-500">{fileError}</p>
            )}
            {selectedFile && !fileError && (
              <p className="text-sm text-green-600">
                Selected: {selectedFile.name} ({Math.round(selectedFile.size / 1024 / 1024 * 10) / 10} MB)
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label htmlFor="title" className="text-sm font-medium">
              Title
            </label>
            <Input
              id="title"
              placeholder="Interview for Frontend Developer"
              {...register('title')}
            />
            {errors.title && (
              <p className="text-sm text-red-500">{errors.title.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <label htmlFor="description" className="text-sm font-medium">
              Description (optional)
            </label>
            <Input
              id="description"
              placeholder="Brief description of the interview"
              {...register('description')}
            />
          </div>

          <Button type="submit" className="w-full cursor-pointer" disabled={isUploading}>
            {isUploading ? 'Uploading...' : 'Upload and Analyze'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}