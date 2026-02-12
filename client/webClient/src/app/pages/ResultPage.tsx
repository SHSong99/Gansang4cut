import React from "react";
import { motion } from "motion/react";
import { ROUTES } from "@/shared/config/routes";
import { GroupAnalysisSection, type GroupAnalysisSectionProps } from "@/features/group/GroupAnalysisSection";
import { AnalysisSection, type AnalysisSectionProps } from "@/features/personal/AnalysisSection";

export interface ResultPageProps {
  pathname: string;
  groupProps: GroupAnalysisSectionProps;
  personalProps: AnalysisSectionProps;
}

/**
 * 결과 라우트 전용 페이지 (/personal/result, /group/result).
 * pathname에 따라 개인 결과 또는 그룹 결과 Section을 렌더.
 */
export function ResultPage({ pathname, groupProps, personalProps }: ResultPageProps) {
  const isGroupResult = pathname === ROUTES.GROUP_RESULT;
  return (
    <motion.div
      key={isGroupResult ? "group-result" : "personal-result"}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className="w-full h-full"
    >
      {isGroupResult ? (
        <GroupAnalysisSection {...groupProps} />
      ) : (
        <AnalysisSection {...personalProps} />
      )}
    </motion.div>
  );
}
