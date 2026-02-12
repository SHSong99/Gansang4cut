import { useState, useRef } from "react";
import type { FaceAnalysisApiResponse } from "@/shared/api/faceAnalysisApi";

export interface UsePersonalAnalysisFlowOptions {
  setIsAnalyzing: (v: boolean) => void;
  setAnalysisError: (v: string | null) => void;
}

/**
 * 개인 관상 분석 플로우 전용 상태·ref.
 * isAnalyzing, analysisError는 App과 공유하므로 options로 setter만 받음.
 */
export function usePersonalAnalysisFlow(options: UsePersonalAnalysisFlowOptions) {
  const [faceAnalysisResult, setFaceAnalysisResult] =
    useState<FaceAnalysisApiResponse | null>(null);
  const [loadingRemaining, setLoadingRemaining] = useState(false);
  const [loadingConstitution, setLoadingConstitution] = useState(false);
  const [currentPersonalUuid, setCurrentPersonalUuid] = useState<string | null>(null);

  const personalAnalyzingRef = useRef(false);
  const firstSavePromiseRef = useRef<Promise<void> | null>(null);

  return {
    faceAnalysisResult,
    setFaceAnalysisResult,
    loadingRemaining,
    setLoadingRemaining,
    loadingConstitution,
    setLoadingConstitution,
    currentPersonalUuid,
    setCurrentPersonalUuid,
    personalAnalyzingRef,
    firstSavePromiseRef,
  };
}
