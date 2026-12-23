import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

const documentTypes = [
  { value: 'complaint', label: 'Complaint Letter' },
  { value: 'rental', label: 'Rental Agreement' },
  { value: 'affidavit', label: 'Affidavit' },
  { value: 'employment', label: 'Employment Offer Letter' },
  { value: 'nda', label: 'Non-Disclosure Agreement' },
];

export function DocumentGenerator() {
  const { user } = useAuth();

  const [documentType, setDocumentType] = useState('complaint');

  const [formData, setFormData] = useState({
    partyName: '',
    partyAddress: '',
    otherPartyName: '',
    otherPartyAddress: '',
    date: new Date().toISOString().split('T')[0],
    subject: '',
    details: '',
    amount: '',
    position: '',
    startDate: '',
    salary: '',
  });

  const [generatedDoc, setGeneratedDoc] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ✅ GENERATE DOCUMENT
  const generateDocument = async () => {
    setError('');
    setLoading(true);

    try {
      const apiUrl = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/generate-document`;

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          "Content-Type": "application/json",
          "apikey": import.meta.env.VITE_SUPABASE_ANON_KEY,
          "Authorization": `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
        },
        body: JSON.stringify({
          documentType,
          formData,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to generate document");
      }

      setGeneratedDoc(data.document);

    } catch (err) {
      console.error(err);
      setError("Failed to generate document");
    } finally {
      setLoading(false);
    }
  };

  // ✅ SAVE
  const saveDocument = async () => {
    if (!generatedDoc) return;

    try {
      const title = `${documentType} - ${new Date().toLocaleDateString()}`;

      const { error } = await supabase.from('documents').insert([
        {
          user_id: user?.id,
          document_type: documentType,
          title,
          content: generatedDoc,
          metadata: formData,
        },
      ]);

      if (error) throw error;

      alert("Saved successfully ✅");
    } catch (err) {
      alert("Save failed ❌");
    }
  };

  // ✅ DOWNLOAD
  const downloadDocument = () => {
    const blob = new Blob([generatedDoc], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = `${documentType}-${Date.now()}.txt`;
    a.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="h-screen flex bg-gray-100">

      {/* LEFT PANEL (INPUT) */}
      <div className="w-1/3 bg-white border-r p-6 flex flex-col">
        <h2 className="text-xl font-semibold mb-4">📝 Create Document</h2>

        <select
          value={documentType}
          onChange={(e) => setDocumentType(e.target.value)}
          className="p-2 border rounded mb-4"
        >
          {documentTypes.map((d) => (
            <option key={d.value} value={d.value}>
              {d.label}
            </option>
          ))}
        </select>

        <input
          name="partyName"
          placeholder="Your Name"
          value={formData.partyName}
          onChange={handleInputChange}
          className="p-2 border rounded mb-3"
        />

        <textarea
          name="details"
          placeholder="Describe your issue..."
          value={formData.details}
          onChange={handleInputChange}
          className="p-2 border rounded mb-3 h-32"
        />

        {error && <p className="text-red-500 text-sm mb-2">{error}</p>}

        <button
          onClick={generateDocument}
          className="mt-auto bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-lg transition"
        >
          {loading ? "Generating..." : "Generate Document"}
        </button>
      </div>

      {/* RIGHT PANEL (OUTPUT) */}
      <div className="flex-1 flex flex-col">

        {/* HEADER */}
        <div className="flex justify-between items-center p-4 bg-white border-b">
          <h2 className="text-lg font-semibold">📄 Document Preview</h2>

          {generatedDoc && (
            <div className="flex gap-2">
              <button
                onClick={saveDocument}
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
              >
                Save
              </button>
              <button
                onClick={downloadDocument}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
              >
                Download
              </button>
            </div>
          )}
        </div>

        {/* DOCUMENT VIEW (WORD STYLE) */}
        <div className="flex-1 overflow-auto p-8 bg-gray-200">
          <div className="max-w-3xl mx-auto bg-white shadow-lg p-10 rounded">

            {generatedDoc ? (
              <pre className="whitespace-pre-wrap font-serif text-[15px] leading-7 text-gray-800">
                {generatedDoc}
              </pre>
            ) : (
              <p className="text-gray-400 text-center">
                Your document will appear here...
              </p>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}
/*import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

const documentTypes = [
  { value: 'complaint', label: 'Complaint Letter' },
  { value: 'rental', label: 'Rental Agreement' },
  { value: 'affidavit', label: 'Affidavit' },
  { value: 'employment', label: 'Employment Offer Letter' },
  { value: 'nda', label: 'Non-Disclosure Agreement' },
];

export function DocumentGenerator() {
  const { user } = useAuth();

  const [documentType, setDocumentType] = useState('complaint');

  const [formData, setFormData] = useState({
    partyName: '',
    partyAddress: '',
    otherPartyName: '',
    otherPartyAddress: '',
    date: new Date().toISOString().split('T')[0],
    subject: '',
    details: '',
    amount: '',
    position: '',
    startDate: '',
    salary: '',
  });

  const [generatedDoc, setGeneratedDoc] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // ✅ Handle input
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ✅ Generate Document (FIXED)
  const generateDocument = async () => {
  setError('');
  setLoading(true);

  try {
    const apiUrl = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/generate-document`;

    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        "Content-Type": "application/json", // ✅ ONLY THIS
      },
      body: JSON.stringify({
        documentType,
        formData,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Failed");
    }

    setGeneratedDoc(data.document);
  } catch (err) {
    console.error(err);
    setError("Failed to generate document");
  } finally {
    setLoading(false);
  }
};

  // ✅ Download
  const downloadDocument = () => {
    if (!generatedDoc) return;

    const blob = new Blob([generatedDoc], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = `${documentType}-${Date.now()}.txt`;
    a.click();

    URL.revokeObjectURL(url);
  };*/

 /* return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6">

        {/* LEFT SIDE */
        /*<div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-bold mb-4">Generate Document</h2>

          <select
            value={documentType}
            onChange={(e) => setDocumentType(e.target.value)}
            className="w-full mb-3 p-2 border rounded"
          >
            {documentTypes.map((d) => (
              <option key={d.value} value={d.value}>
                {d.label}
              </option>
            ))}
          </select>

          <input
            name="partyName"
            placeholder="Your Name"
            value={formData.partyName}
            onChange={handleInputChange}
            className="w-full mb-3 p-2 border rounded"
          />

          <textarea
            name="details"
            placeholder="Details"
            value={formData.details}
            onChange={handleInputChange}
            className="w-full mb-3 p-2 border rounded"
          />

          {error && (
            <p className="text-red-500 text-sm mb-2">{error}</p>
          )}

          <button
            onClick={generateDocument}
            className="w-full bg-blue-600 text-white p-2 rounded"
          >
            {loading ? "Generating..." : "Generate"}
          </button>
        </div>

        {/* RIGHT SIDE */
        /*<div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-bold mb-4">Output</h2>

          <div className="h-80 overflow-auto border p-3 rounded bg-gray-50">
            {generatedDoc || "No document yet"}
          </div>

          {generatedDoc && (
            <div className="flex gap-2 mt-3">
              <button onClick={saveDocument} className="bg-green-600 text-white px-4 py-2 rounded">
                Save
              </button>
              <button onClick={downloadDocument} className="bg-blue-600 text-white px-4 py-2 rounded">
                Download
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}*/
/*import { useState } from 'react';
import { FileText, Download, Save } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

const documentTypes = [
  { value: 'complaint', label: 'Complaint Letter' },
  { value: 'rental', label: 'Rental Agreement' },
  { value: 'affidavit', label: 'Affidavit' },
  { value: 'employment', label: 'Employment Offer Letter' },
  { value: 'nda', label: 'Non-Disclosure Agreement' },
];

export function DocumentGenerator() {
  const { user } = useAuth();
  const [documentType, setDocumentType] = useState('complaint');
  const [formData, setFormData] = useState({
    partyName: '',
    partyAddress: '',
    otherPartyName: '',
    otherPartyAddress: '',
    date: new Date().toISOString().split('T')[0],
    subject: '',
    details: '',
    amount: '',
    position: '',
    startDate: '',
    salary: '',
  });
  const [generatedDoc, setGeneratedDoc] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const generateDocument = async () => {
  setError('');
  setLoading(true);

  try {
    const apiUrl = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/generate-document`;

    console.log("SENDING:", documentType, formData); // ✅ debug

    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: import.meta.env.VITE_SUPABASE_ANON_KEY, // ✅ ADD THIS LINE
        'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
      },
      body: JSON.stringify({
        documentType,
        formData,
      }),
    });

    const result = await response.json(); // ✅ safer

    if (!response.ok) {
      throw new Error(result.error || 'Failed to generate document');
    }

    setGeneratedDoc(result.document);
  } catch (err) {
    setError(err instanceof Error ? err.message : 'An error occurred');
  } finally {
    setLoading(false);
  }
};

  const saveDocument = async () => {
    if (!generatedDoc) return;

    try {
      const title = `${documentTypes.find(d => d.value === documentType)?.label} - ${new Date().toLocaleDateString()}`;

      const { error } = await supabase.from('documents').insert([
        {
          user_id: user?.id,
          document_type: documentType,
          title,
          content: generatedDoc,
          metadata: formData,
        },
      ]);

      if (error) throw error;

      alert('Document saved successfully!');
    } catch (err) {
      alert('Failed to save document');
    }
  };

  const downloadDocument = () => {
    if (!generatedDoc) return;

    const blob = new Blob([generatedDoc], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${documentType}-${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const renderFormFields = () => {
    switch (documentType) {
      case 'complaint':
        return (
          <>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
              <input
                type="text"
                name="partyName"
                value={formData.partyName}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="John Doe"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Your Address</label>
              <input
                type="text"
                name="partyAddress"
                value={formData.partyAddress}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="123 Main St, City, State"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Recipient Name</label>
              <input
                type="text"
                name="otherPartyName"
                value={formData.otherPartyName}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="Company/Person Name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="Complaint regarding..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Details</label>
              <textarea
                name="details"
                value={formData.details}
                onChange={handleInputChange}
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="Describe your complaint in detail..."
              />
            </div>
          </>
        );
      case 'rental':
        return (
          <>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Landlord Name</label>
              <input
                type="text"
                name="partyName"
                value={formData.partyName}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Tenant Name</label>
              <input
                type="text"
                name="otherPartyName"
                value={formData.otherPartyName}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Property Address</label>
              <input
                type="text"
                name="partyAddress"
                value={formData.partyAddress}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Monthly Rent</label>
              <input
                type="text"
                name="amount"
                value={formData.amount}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="$1000"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
              <input
                type="date"
                name="startDate"
                value={formData.startDate}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
          </>
        );
      case 'employment':
        return (
          <>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
              <input
                type="text"
                name="partyName"
                value={formData.partyName}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Employee Name</label>
              <input
                type="text"
                name="otherPartyName"
                value={formData.otherPartyName}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Position</label>
              <input
                type="text"
                name="position"
                value={formData.position}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Salary</label>
              <input
                type="text"
                name="salary"
                value={formData.salary}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="$50,000"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
              <input
                type="date"
                name="startDate"
                value={formData.startDate}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
          </>
        );
      case 'nda':
        return (
          <>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Disclosing Party</label>
              <input
                type="text"
                name="partyName"
                value={formData.partyName}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Receiving Party</label>
              <input
                type="text"
                name="otherPartyName"
                value={formData.otherPartyName}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Purpose</label>
              <textarea
                name="details"
                value={formData.details}
                onChange={handleInputChange}
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="Purpose of disclosure..."
              />
            </div>
          </>
        );
      case 'affidavit':
        return (
          <>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
              <input
                type="text"
                name="partyName"
                value={formData.partyName}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Your Address</label>
              <input
                type="text"
                name="partyAddress"
                value={formData.partyAddress}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Statement Details</label>
              <textarea
                name="details"
                value={formData.details}
                onChange={handleInputChange}
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="State the facts you are affirming..."
              />
            </div>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <FileText className="h-12 w-12 text-blue-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Document Generator</h1>
          <p className="text-gray-600">Generate professional legal documents in minutes</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Document Information</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Document Type</label>
                <select
                  value={documentType}
                  onChange={(e) => setDocumentType(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                >
                  {documentTypes.map((type) => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              {renderFormFields()}

              {error && (
                <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm">
                  {error}
                </div>
              )}

              <button
                onClick={generateDocument}
                disabled={loading}
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Generating...' : 'Generate Document'}
              </button>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-900">Generated Document</h2>
              {generatedDoc && (
                <div className="flex space-x-2">
                  <button
                    onClick={saveDocument}
                    className="flex items-center space-x-1 px-3 py-1.5 text-sm bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                  >
                    <Save className="h-4 w-4" />
                    <span>Save</span>
                  </button>
                  <button
                    onClick={downloadDocument}
                    className="flex items-center space-x-1 px-3 py-1.5 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                  >
                    <Download className="h-4 w-4" />
                    <span>Download</span>
                  </button>
                </div>
              )}
            </div>

            <div className="border border-gray-200 rounded-lg p-6 min-h-[500px] bg-gray-50">
              {generatedDoc ? (
                <pre className="whitespace-pre-wrap font-serif text-sm text-gray-800 leading-relaxed">
                  {generatedDoc}
                </pre>
              ) : (
                <div className="flex items-center justify-center h-full text-gray-400">
                  <p>Your generated document will appear here</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}*/