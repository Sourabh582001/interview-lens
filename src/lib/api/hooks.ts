'use client';

import { useMutation, useQuery } from '@tanstack/react-query';
import { uploadAndAnalyzeInterview, getInterviewAnalysis, AnalysisResponse } from './interview';

export function useUploadInterview() {
  return useMutation({
    mutationFn: ({ file, title, description }: { file: File; title: string; description?: string }) => {
      return uploadAndAnalyzeInterview(file, title, description);
    },
  });
}

export function useInterviewAnalysis(id: string) {
  return useQuery<AnalysisResponse>({
    queryKey: ['interview', id],
    queryFn: () => getInterviewAnalysis(id),
    enabled: !!id,
  });
}