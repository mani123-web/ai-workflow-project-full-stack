"use client";

import { useRouter } from "next/navigation";
export default function Home() {
   const router = useRouter();
  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8 md:px-6 md:py-16 lg:px-8">

      {/* Hero Section */}
      <div className="max-w-4xl mx-auto text-center mb-12 md:mb-16">
        <span className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full bg-purple-100 text-purple-700 border border-purple-200 mb-4 md:mb-6">
          ✦ AI-powered document automation
        </span>

        <h1 className="text-2xl md:text-4xl lg:text-5xl font-semibold text-gray-900 leading-tight mb-3 md:mb-4 px-4">
          Automate your document workflows with AI
        </h1>

        <p className="text-sm md:text-base lg:text-lg text-gray-500 leading-relaxed mb-6 md:mb-8 max-w-2xl mx-auto px-4">
          Build powerful document automation pipelines without code.
          Extract, transform, and route data from any document — in seconds.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 px-4">
          <button  
            onClick={() => router.push("/dashboard")} 
            className="w-full sm:w-auto px-6 py-2.5 bg-gray-900 text-white rounded-lg text-sm font-medium hover:bg-gray-700 transition-colors"
          >
            Dashboard →
          </button>
          <button className="w-full sm:w-auto px-6 py-2.5 border border-gray-200 rounded-lg text-sm text-gray-700 hover:bg-gray-100 transition-colors">
            View demo →
          </button>
        </div>
      </div>

      {/* Feature Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 max-w-4xl mx-auto px-4">
        <div className="bg-white border border-gray-100 rounded-xl p-4 md:p-5">
          <div className="w-9 h-9 rounded-lg bg-purple-100 flex items-center justify-center mb-3 text-purple-600 text-lg">
            📄
          </div>
          <p className="font-medium text-sm md:text-base text-gray-900 mb-1">Smart extraction</p>
          <p className="text-xs md:text-sm text-gray-500 leading-relaxed">
            Pull structured data from PDFs, invoices, and forms automatically.
          </p>
        </div>

        <div className="bg-white border border-gray-100 rounded-xl p-4 md:p-5">
          <div className="w-9 h-9 rounded-lg bg-teal-100 flex items-center justify-center mb-3 text-teal-600 text-lg">
            🔀
          </div>
          <p className="font-medium text-sm md:text-base text-gray-900 mb-1">Visual workflows</p>
          <p className="text-xs md:text-sm text-gray-500 leading-relaxed">
            Drag-and-drop builder for complex multi-step automation pipelines.
          </p>
        </div>

        <div className="bg-white border border-gray-100 rounded-xl p-4 md:p-5">
          <div className="w-9 h-9 rounded-lg bg-blue-100 flex items-center justify-center mb-3 text-blue-600 text-lg">
            ⚡
          </div>
          <p className="font-medium text-sm md:text-base text-gray-900 mb-1">Instant execution</p>
          <p className="text-xs md:text-sm text-gray-500 leading-relaxed">
            Trigger workflows via API, schedule, or document upload events.
          </p>
        </div>
      </div>

    </main>
  );
}