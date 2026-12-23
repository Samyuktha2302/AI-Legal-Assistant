import { useState, useEffect } from 'react';
import { Search, BookOpen, Tag } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface LawInfo {
  id: string;
  title: string;
  description: string;
  category: string;
  keywords: string[];
}

export function LawInformation() {
  const [lawInfo, setLawInfo] = useState<LawInfo[]>([]);
  const [filteredInfo, setFilteredInfo] = useState<LawInfo[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [categories, setCategories] = useState<string[]>([]);

  useEffect(() => {
    loadLawInfo();
  }, []);

  useEffect(() => {
    filterLawInfo();
  }, [searchQuery, selectedCategory, lawInfo]);

  const loadLawInfo = async () => {
    const { data, error } = await supabase
      .from('law_info')
      .select('*')
      .order('title', { ascending: true });

    if (error) {
      console.error('Error loading law info:', error);
      return;
    }

    setLawInfo(data || []);

    const uniqueCategories = Array.from(new Set(data?.map((item) => item.category) || []));
    setCategories(uniqueCategories);
  };

  const filterLawInfo = () => {
    let filtered = lawInfo;

    if (selectedCategory !== 'all') {
      filtered = filtered.filter((item) => item.category === selectedCategory);
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (item) =>
          item.title.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query) ||
          item.keywords.some((keyword) => keyword.toLowerCase().includes(query))
      );
    }

    setFilteredInfo(filtered);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <BookOpen className="h-12 w-12 text-blue-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Law Information</h1>
          <p className="text-gray-600">Search and explore legal topics and regulations</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search legal topics, keywords..."
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              />
            </div>

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none bg-white"
            >
              <option value="all">All Categories</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div className="mt-4 flex items-center text-sm text-gray-600">
            <span className="mr-2">Popular searches:</span>
            <div className="flex flex-wrap gap-2">
              {['consumer rights', 'employment', 'rental', 'contracts', 'intellectual property'].map((keyword) => (
                <button
                  key={keyword}
                  onClick={() => setSearchQuery(keyword)}
                  className="px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded-full text-xs transition"
                >
                  {keyword}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mb-4 text-sm text-gray-600">
          Showing {filteredInfo.length} {filteredInfo.length === 1 ? 'result' : 'results'}
        </div>

        <div className="grid gap-6">
          {filteredInfo.length > 0 ? (
            filteredInfo.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition border border-gray-100"
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-semibold text-gray-900">{item.title}</h3>
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full">
                    {item.category}
                  </span>
                </div>

                <p className="text-gray-700 leading-relaxed mb-4">{item.description}</p>

                <div className="flex items-center space-x-2">
                  <Tag className="h-4 w-4 text-gray-400" />
                  <div className="flex flex-wrap gap-2">
                    {item.keywords.map((keyword, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded"
                      >
                        {keyword}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="bg-white rounded-lg shadow-sm p-12 text-center">
              <BookOpen className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No results found</h3>
              <p className="text-gray-600">
                Try adjusting your search query or browse all categories
              </p>
            </div>
          )}
        </div>

        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="font-semibold text-blue-900 mb-3">Need More Help?</h3>
          <p className="text-blue-800 text-sm mb-4">
            If you cannot find what you are looking for, try asking our AI Legal Assistant for personalized guidance.
          </p>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm font-medium">
            Ask AI Assistant
          </button>
        </div>
      </div>
    </div>
  );
}
