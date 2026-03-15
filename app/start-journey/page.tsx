"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";

// Journey-specific pages
import JourneyUploadResume from "@/app/upload/JourneyUploadResume";
import JourneyJobDescription from "@/app/job-description/JourneyJobDescription";
import JourneyAnalysisResults from "@/app/results/JourneyAnalysis";
import JourneyAISuggestions from "@/app/ai-suggestions/JourneyAISuggestions";

export default function StartJourneyPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const step = Number(searchParams.get("step") || 1);

  // Track completion of each step
  const [uploadComplete, setUploadComplete] = useState(false);
  const [analysisComplete, setAnalysisComplete] = useState(false);
  const [jobDescriptionComplete, setJobDescriptionComplete] = useState(false); // <-- new
  const [aiComplete, setAIComplete] = useState(false);

  const nextStep = () => {
    if (step < 4) {
      router.push(`/start-journey?step=${step + 1}`);
    } else {
      router.push("/dashboard"); // Journey complete
    }
  };

  // Determine if Next button should be enabled
  const isNextEnabled = () => {
    if (step === 1) return uploadComplete;
    if (step === 2) return jobDescriptionComplete; // <-- now uses actual completion
    if (step === 3) return analysisComplete;
    if (step === 4) return aiComplete;
    return false;
  };

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto space-y-6">

        {/* Progress Bar */}
        <div className="w-full bg-muted rounded-full h-2">
          <div
            className="bg-primary h-2 rounded-full transition-all"
            style={{ width: `${(step / 4) * 100}%` }}
          />
        </div>

        <p className="text-sm text-muted-foreground">
          Step {step} of 4
        </p>

        {/* Step Content */}
        {step === 1 && (
          <JourneyUploadResume
            onUploadComplete={() => setUploadComplete(true)}
          />
        )}

        {step === 2 && (
          <JourneyJobDescription
            onAnalysisComplete={() => setJobDescriptionComplete(true)}
          />
        )}

        {step === 3 && (
          <JourneyAnalysisResults
            onAnalysisComplete={() => setAnalysisComplete(true)}
          />
        )}

        {step === 4 && (
          <JourneyAISuggestions
            onSuggestionsComplete={() => setAIComplete(true)}
          />
        )}

        {/* Next / Finish Button */}
        <div className="flex justify-end pt-6">
          <button
            onClick={nextStep}
            disabled={!isNextEnabled()}
            className={`px-6 py-2 rounded-lg ${
              !isNextEnabled()
                ? "bg-muted text-muted-foreground cursor-not-allowed"
                : "bg-primary text-white hover:bg-primary/90"
            }`}
          >
            {step === 4 ? "Finish Journey" : "Next Step"}
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}