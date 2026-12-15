export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="text-center px-6">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">
          Founder Gym
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Built with AI Studio - The fastest path from prompt to production with Gemini.
        </p>
        <a 
          href="https://aistudio.google.com/apps"
          className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          target="_blank"
          rel="noopener noreferrer"
        >
          Start Building
        </a>
      </div>
    </div>
  );
}
