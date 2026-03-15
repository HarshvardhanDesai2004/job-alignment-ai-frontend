"use client";

import { useState, useEffect } from "react";
import { getResumes } from "@/services/resumeService";
import { getJobDescriptions } from "@/services/jobService";
import { generateCoverLetter } from "@/services/coverLetterService";
import DashboardLayout from "@/components/layout/DashboardLayout";
import jsPDF from "jspdf";

import {
  FileSignature,
  ChevronDown,
  Sparkles,
  AlertCircle,
} from "lucide-react";

export default function CoverLetterPage() {

  const [resumes, setResumes] = useState([]);
  const [jobs, setJobs] = useState([]);

  const [selectedResume, setSelectedResume] = useState("");
  const [selectedJob, setSelectedJob] = useState("");

  const [coverLetter, setCoverLetter] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [resumeData, jobData] = await Promise.all([
          getResumes(),
          getJobDescriptions(),
        ]);

        setResumes(
          resumeData?.resumes?.map((r: any) => ({
            id: r._id,
            name: r.originalFileName,
          })) || []
        );

        setJobs(
          jobData?.jobs?.map((j: any) => ({
            id: j._id,
            title: j.jobTitle,
          })) || []
        );

      } catch (err) {
        console.error(err);
      }
    };

    fetchData();
  }, []);

  const handleGenerate = async () => {

    if (!selectedResume || !selectedJob) {
      setError("Please select resume and job description");
      return;
    }

    try {

      setLoading(true);
      setError("");

      const res = await generateCoverLetter({
        resumeId: selectedResume,
        jdId: selectedJob,
      });

      setCoverLetter(res.coverLetter);

    } catch (err) {
      setError("Failed to generate cover letter");
    } finally {
      setLoading(false);
    }
  };

  const downloadPDF = () => {
  if (!coverLetter) return;

  const doc = new jsPDF();

  const lines = doc.splitTextToSize(coverLetter, 180);

  doc.text(lines, 10, 10);

  doc.save("cover-letter.pdf");
};

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-6">

        {/* Header */}
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <FileSignature className="w-7 h-7 text-primary" />
          AI Cover Letter Generator
        </h1>

        {/* Select Section */}

        <div className="bg-card border border-border p-6 rounded-xl space-y-4">

          {/* Resume Dropdown */}

          <div>
            <label className="text-sm font-medium">Resume</label>

            <div className="relative">

              <select
                value={selectedResume}
                onChange={(e) => setSelectedResume(e.target.value)}
                className="w-full p-3 border border-border rounded-lg appearance-none"
              >

                <option value="">Select Resume</option>

                {resumes.map((r: any) => (
                  <option key={r.id} value={r.id}>
                    {r.name}
                  </option>
                ))}

              </select>

              <ChevronDown className="absolute right-3 top-3 w-5 h-5 text-muted-foreground" />

            </div>
          </div>

          {/* Job Dropdown */}

          <div>
            <label className="text-sm font-medium">Job Description</label>

            <div className="relative">

              <select
                value={selectedJob}
                onChange={(e) => setSelectedJob(e.target.value)}
                className="w-full p-3 border border-border rounded-lg appearance-none"
              >

                <option value="">Select Job</option>

                {jobs.map((j: any) => (
                  <option key={j.id} value={j.id}>
                    {j.title}
                  </option>
                ))}

              </select>

              <ChevronDown className="absolute right-3 top-3 w-5 h-5 text-muted-foreground" />

            </div>
          </div>

          {/* Generate Button */}

          <button
            onClick={handleGenerate}
            disabled={loading}
            className="flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-lg"
          >

            {loading ? "Generating..." : "Generate Cover Letter"}

            <Sparkles size={18} />

          </button>
          {coverLetter && (

  <div className="bg-card border border-border p-6 rounded-xl space-y-4">

    <h2 className="font-semibold">
      Generated Cover Letter
    </h2>

    <p className="whitespace-pre-line text-sm leading-relaxed">
      {coverLetter}
    </p>

    <div className="flex justify-end">
      <button
        onClick={downloadPDF}
        className="mt-4 px-5 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition flex items-center gap-2"
      >
        Download Cover Letter
      </button>
    </div>

  </div>

)}

          {error && (
            <div className="flex items-center gap-2 text-red-500">
              <AlertCircle size={16} />
              {error}
            </div>
          )}

        </div>

      </div>
    </DashboardLayout>
  );
}