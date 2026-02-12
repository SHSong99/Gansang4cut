import { useState, useRef } from "react";
import type { GroupMember } from "@/shared/types";

/** 모임 궁합 API 응답 (members, overall, pairs). 결과 화면 렌더링용 */
export interface GroupAnalysisResultState {
  success: boolean;
  timestamp?: string;
  members: Array<{ id?: number; name: string; sajuInfo?: unknown }>;
  groupCombination?: string;
  overall?: unknown;
  pairs?: unknown[];
}

export interface UseGroupAnalysisFlowOptions {
  // 2·3단계에서 주입 예정 (setIsAnalyzing, setAnalysisError, setAnalysisDone, pathnameRef 등)
}

/**
 * 모임 궁합 분석 플로우 전용 상태·ref.
 * isAnalyzing, analysisError는 App과 공유하므로 이후 단계에서 options로 setter만 받음.
 */
export function useGroupAnalysisFlow(_options?: UseGroupAnalysisFlowOptions) {
  /** 현재 분석 중인 그룹 분석 UUID */
  const [currentGroupUuid, setCurrentGroupUuid] = useState<string | null>(null);
  /** 모임 궁합 API 응답 */
  const [groupAnalysisResult, setGroupAnalysisResult] =
    useState<GroupAnalysisResultState | null>(null);
  const [groupMembers, setGroupMembers] = useState<GroupMember[]>([]);
  const [userTeamName, setUserTeamName] = useState("");

  /** pairs API 결과를 overall 완료 전에 보관 (overall 도착 시 병합용) */
  const pairsResultRef = useRef<unknown[] | undefined>(undefined);

  return {
    currentGroupUuid,
    setCurrentGroupUuid,
    groupAnalysisResult,
    setGroupAnalysisResult,
    groupMembers,
    setGroupMembers,
    userTeamName,
    setUserTeamName,
    pairsResultRef,
  };
}
