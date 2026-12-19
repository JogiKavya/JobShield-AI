
import { useState } from "react";
import {
  ShieldCheck,
  AlertTriangle,
  Search,
  BrainCircuit,
  LoaderCircle
} from "lucide-react";

function App() {
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [description, setDescription] = useState("");
  const [requirements, setRequirements] = useState("");
  const [benefits, setBenefits] = useState("");

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function analyzeJob(e) {
    e.preventDefault();

    setLoading(true);
    setResult(null);
    setError("");

    try {
      const response = await fetch(
  `${import.meta.env.VITE_API_URL}/api/predict`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            title,
            company,
            description,
            requirements,
            benefits
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Analysis failed");
      }

      setResult(data);

    } catch (err) {
      setError(
        err.message === "Failed to fetch"
          ? "Unable to connect to the backend. Please check whether Flask is running."
          : err.message
      );
    } finally {
      setLoading(false);
    }
  }

  const resetForm = () => {
    setTitle("");
    setCompany("");
    setDescription("");
    setRequirements("");
    setBenefits("");
    setResult(null);
    setError("");
  };

  return (
    <div className="min-h-screen bg-[#080d1a] text-white">

      {/* Header */}
      <header className="border-b border-white/10 px-6 py-5">
        <div className="max-w-6xl mx-auto flex items-center gap-3">
          <BrainCircuit className="text-blue-400" size={30} />

          <div>
            <h1 className="text-xl font-bold">
              JobShield AI
            </h1>

            <p className="text-xs text-gray-400">
              AI-Powered Job Fraud Detection
            </p>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-5 py-12">

        {/* Introduction */}
        <div className="text-center mb-10">

          <div className="inline-flex items-center gap-2 text-blue-300 bg-blue-500/10 px-4 py-2 rounded-full text-sm mb-5">
            <ShieldCheck size={16} />
            Intelligent Job Verification
          </div>

          <h2 className="text-4xl font-bold mb-4">
            Is This Job{" "}
            <span className="text-blue-400">
              Legitimate?
            </span>
          </h2>

          <p className="text-gray-400">
            Analyze job postings using Natural Language
            Processing and Machine Learning.
          </p>

        </div>

        {/* Job Analysis Form */}
        <form
          onSubmit={analyzeJob}
          className="bg-[#111a2d] border border-white/10 rounded-2xl p-6 md:p-8 space-y-5"
        >

          {/* Job Title */}
          <div>
            <label className="block mb-2 text-sm">
              Job Title
            </label>

            <input
              required
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="e.g. Software Developer Intern"
              className="w-full bg-[#080d1a] border border-white/10 rounded-lg p-3 outline-none focus:border-blue-500"
            />
          </div>

          {/* Company */}
          <div>
            <label className="block mb-2 text-sm">
              Company Name / Profile
            </label>

            <input
              value={company}
              onChange={e => setCompany(e.target.value)}
              placeholder="Enter company information"
              className="w-full bg-[#080d1a] border border-white/10 rounded-lg p-3 outline-none focus:border-blue-500"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block mb-2 text-sm">
              Job Description
            </label>

            <textarea
              required
              rows="6"
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="Paste the complete job description..."
              className="w-full bg-[#080d1a] border border-white/10 rounded-lg p-3 outline-none focus:border-blue-500"
            />
          </div>

          {/* Requirements */}
          <div>
            <label className="block mb-2 text-sm">
              Requirements
            </label>

            <textarea
              rows="3"
              value={requirements}
              onChange={e => setRequirements(e.target.value)}
              placeholder="Required skills and qualifications..."
              className="w-full bg-[#080d1a] border border-white/10 rounded-lg p-3 outline-none focus:border-blue-500"
            />
          </div>

          {/* Benefits */}
          <div>
            <label className="block mb-2 text-sm">
              Benefits
            </label>

            <textarea
              rows="3"
              value={benefits}
              onChange={e => setBenefits(e.target.value)}
              placeholder="Enter job benefits, salary, incentives, etc..."
              className="w-full bg-[#080d1a] border border-white/10 rounded-lg p-3 outline-none focus:border-blue-500"
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-3">

            <button
              type="submit"
              disabled={loading}
              className="flex-1 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 rounded-lg py-3 font-semibold"
            >
              {loading ? (
                <LoaderCircle className="animate-spin" />
              ) : (
                <Search size={18} />
              )}

              {loading
                ? "Analyzing..."
                : "Analyze Job Posting"}
            </button>

            <button
              type="button"
              onClick={resetForm}
              className="px-5 rounded-lg border border-white/20 hover:bg-white/10"
            >
              Clear
            </button>

          </div>

        </form>

        {/* Error Message */}
        {error && (
          <div className="mt-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300">
            {error}
          </div>
        )}

        {/* Prediction Result */}
        {result && (
          <div className="mt-8 p-6 rounded-2xl bg-[#111a2d] border border-white/10">

            <div className="flex items-center gap-3 mb-5">

              {result.prediction === 1 ? (
                <AlertTriangle
                  className="text-red-400"
                  size={32}
                />
              ) : (
                <ShieldCheck
                  className="text-green-400"
                  size={32}
                />
              )}

              <div>
                <h3 className="text-xl font-bold">
                  {result.result}
                </h3>

                <p className="text-gray-400 text-sm">
                  Machine learning classification result
                </p>
              </div>

            </div>

            <div className="bg-[#080d1a] rounded-xl p-5">

              <p className="text-gray-400 text-sm mb-2">
                Estimated fraudulent-class model score
              </p>

              <p className="text-3xl font-bold text-blue-400">
                {result.fraud_probability}%
              </p>

            </div>

            <p className="text-gray-400 text-xs mt-4">
              {result.warning}
            </p>

          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="text-center text-gray-500 text-sm py-6">
        JobShield AI | Built with Python, NLP and Machine Learning
      </footer>

    </div>
  );
}

export default App;
