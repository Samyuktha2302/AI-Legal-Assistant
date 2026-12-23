import { useState } from 'react';
import { Upload, FileText, Loader } from 'lucide-react';

export function DocumentSummarizer() {
  const [file, setFile] = useState<File | null>(null);
  const [text, setText] = useState('');
  const [summary, setSummary] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      if (selectedFile.type === 'text/plain' || selectedFile.name.endsWith('.txt')) {
        setFile(selectedFile);
        setError('');

        const reader = new FileReader();
        reader.onload = (event) => {
          const content = event.target?.result as string;
          setText(content);
        };
        reader.readAsText(selectedFile);
      } else {
        setError('Please upload a text file (.txt)');
      }
    }
  };

  const summarizeDocument = async () => {
    if (!text.trim()) {
      setError('Please enter or upload some text to summarize');
      return;
    }

    setError('');
    setLoading(true);

    try {
      const apiUrl = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/summarize-document`;
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text }),
      });

      if (!response.ok) {
        throw new Error('Failed to summarize document');
      }

      const { summary: generatedSummary } = await response.json();
      setSummary(generatedSummary);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <FileText className="h-12 w-12 text-blue-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Document Summarizer</h1>
          <p className="text-gray-600">Upload or paste legal documents to get concise summaries</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Upload Document</h2>

              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition">
                <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <label htmlFor="file-upload" className="cursor-pointer">
                  <span className="text-blue-600 hover:text-blue-700 font-medium">
                    Click to upload
                  </span>
                  <span className="text-gray-600"> or drag and drop</span>
                  <input
                    id="file-upload"
                    type="file"
                    accept=".txt"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>
                <p className="text-sm text-gray-500 mt-2">Text files only (.txt)</p>
                {file && (
                  <div className="mt-4 text-sm text-gray-700 bg-blue-50 px-3 py-2 rounded">
                    Selected: {file.name}
                  </div>
                )}
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Or Paste Text</h2>

              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Paste your legal document text here..."
                className="w-full h-64 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none"
              />

              {error && (
                <div className="mt-4 bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm">
                  {error}
                </div>
              )}

              <button
                onClick={summarizeDocument}
                disabled={loading || !text.trim()}
                className="w-full mt-4 bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
              >
                {loading ? (
                  <>
                    <Loader className="h-5 w-5 animate-spin" />
                    <span>Summarizing...</span>
                  </>
                ) : (
                  <>
                    <FileText className="h-5 w-5" />
                    <span>Summarize Document</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Summary</h2>

            <div className="border border-gray-200 rounded-lg p-6 min-h-[600px] bg-gray-50">
              {summary ? (
                <div className="space-y-4">
                  <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded">
                    <h3 className="font-semibold text-blue-900 mb-2">Key Points</h3>
                    <div className="text-gray-800 whitespace-pre-wrap leading-relaxed">
                      {summary}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-gray-400">
                  <FileText className="h-16 w-16 mb-4" />
                  <p className="text-center">Upload or paste a document to generate a summary</p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="font-semibold text-blue-900 mb-2">How it works</h3>
          <ul className="space-y-2 text-sm text-blue-800">
            <li className="flex items-start">
              <span className="mr-2">1.</span>
              <span>Upload a text file or paste your legal document text</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">2.</span>
              <span>Our AI analyzes the document and identifies key information</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">3.</span>
              <span>Receive a concise summary highlighting the most important points</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">4.</span>
              <span>Use the summary to quickly understand complex legal documents</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
