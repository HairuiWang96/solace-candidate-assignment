"use client";

import { useState, useEffect, ChangeEvent } from "react";
import { useDebounce } from "../hooks/useDebounce";
import { useAdvocates } from "../hooks/useAdvocates";
import { AdvocateCard } from "../components/AdvocateCard";

export default function Home() {
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const debouncedSearchTerm = useDebounce(searchTerm, 300);
  
  const { advocates, loading, error, pagination, fetchAdvocates } = useAdvocates();

  // Fetch advocates when debounced search term or page changes
  useEffect(() => {
    fetchAdvocates({
      search: debouncedSearchTerm,
      page: currentPage,
      limit: 10, // Show 10 per page for better pagination demonstration
    });
  }, [debouncedSearchTerm, currentPage, fetchAdvocates]); // fetchAdvocates is now memoized with useCallback

  const onChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1); // Reset to first page on new search
  };

  const onReset = () => {
    setSearchTerm("");
    setCurrentPage(1);
  };

  const onPageChange = (page: number) => {
    setCurrentPage(page);
  };

  return (
    <main className="min-h-screen" style={{ backgroundColor: '#e8f5e8' }}>
      <div className="container mx-auto px-4 py-10 max-w-7xl">
        {/* Header with Visual Elements */}
        <div className="text-center mb-10 relative">
          {/* Background decoration */}
          <div className="absolute inset-0 flex items-center justify-center opacity-5">
            <svg className="w-32 h-32" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
            </svg>
          </div>
          
          <div className="relative">
            {/* Icon and title in one line */}
            <div className="flex items-center justify-center mb-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-full mr-3" style={{ backgroundColor: '#4d65ff' }}>
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h1 className="text-5xl font-light text-gray-900 tracking-tight">
                Healthcare <span style={{ color: '#4d65ff' }} className="font-medium">Advocates</span>
              </h1>
            </div>
            
            <div className="flex items-center justify-center space-x-2 text-base text-gray-600">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <span>Find the right advocate for your healthcare journey</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Search Section */}
        <div className="bg-gray-50 rounded-2xl border border-gray-200 p-4 mb-8">
          {/* Search input with clear button */}
          <div className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center">
            <div className="flex-1 relative">
              <input 
                id="search-input"
                type="text"
                value={searchTerm}
                onChange={onChange}
                placeholder="Search by name, location, specialty, or experience..."
                className="w-full px-6 py-4 text-lg border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200 pr-12 bg-white font-light"
                style={{ color: '#4d65ff' }}
              />
              <div className="absolute inset-y-0 right-0 pr-4 flex items-center">
                <svg className="h-6 w-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
            
            {/* Clear button aligned with input */}
            <button 
              onClick={onReset}
              className="px-8 py-4 bg-white text-gray-600 font-light rounded-xl border-2 border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 flex items-center justify-center whitespace-nowrap"
            >
              <svg className="h-5 w-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
              Clear
            </button>
          </div>
          
          {/* Search status message */}
          {searchTerm && (
            <div className="px-6 py-3 bg-blue-50 rounded-xl border-l-4 border-blue-500 max-w-4xl mx-auto mt-4">
              <p className="text-sm text-blue-700 font-light">
                <strong className="font-medium">Searching for:</strong> &quot;{searchTerm}&quot;
              </p>
            </div>
          )}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <span className="ml-3 text-gray-600">Loading advocates...</span>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <div className="flex">
              <svg className="h-5 w-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div className="ml-3">
                <p className="text-sm text-red-800">Error: {error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Results */}
        {!loading && !error && (
          <div className="space-y-6">
            {/* Results Header */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 px-6 py-4">
              <div className="flex justify-between items-center">
                <p className="text-sm text-gray-600">
                  Showing <span className="font-medium">{advocates.length}</span> of{' '}
                  <span className="font-medium">{pagination.total}</span> advocates
                </p>
                <div className="text-sm text-gray-500">
                  Page {currentPage} of {pagination.totalPages}
                </div>
              </div>
            </div>

            {/* Advocates Grid */}
            <div className="space-y-6">
              {advocates.map((advocate, index) => {
                const uniqueKey = advocate.id || `${advocate.firstName}-${advocate.lastName}-${index}`;
                return <AdvocateCard key={uniqueKey} advocate={advocate} />;
              })}
            </div>
            
            {/* Pagination */}
            {pagination.totalPages > 1 && (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 px-6 py-4">
                <div className="flex items-center justify-between">
                  <button
                    onClick={() => onPageChange(currentPage - 1)}
                    disabled={currentPage <= 1}
                    className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition duration-200"
                  >
                    <svg className="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    Previous
                  </button>
                  
                  <div className="flex items-center space-x-2">
                    {/* Page Numbers */}
                    {Array.from({ length: Math.min(5, pagination.totalPages) }, (_, i) => {
                      const pageNum = Math.max(1, currentPage - 2) + i;
                      if (pageNum > pagination.totalPages) return null;
                      return (
                        <button
                          key={pageNum}
                          onClick={() => onPageChange(pageNum)}
                          className={`px-3 py-1 rounded-md text-sm font-medium transition duration-200 ${
                            pageNum === currentPage
                              ? 'bg-blue-600 text-white'
                              : 'text-gray-700 hover:bg-gray-100'
                          }`}
                        >
                          {pageNum}
                        </button>
                      );
                    })}
                  </div>
                  
                  <button
                    onClick={() => onPageChange(currentPage + 1)}
                    disabled={currentPage >= pagination.totalPages}
                    className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition duration-200"
                  >
                    Next
                    <svg className="h-4 w-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* No Results */}
        {!loading && !error && advocates.length === 0 && (
          <div className="text-center py-12">
            <svg className="mx-auto h-16 w-16 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.47-.881-6.08-2.33" />
            </svg>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No advocates found</h3>
            <p className="text-gray-600 mb-4">
              {searchTerm ? `No results for "${searchTerm}"` : 'No advocates available'}
            </p>
            {searchTerm && (
              <button 
                onClick={onReset}
                className="inline-flex items-center px-4 py-2 text-white rounded-lg hover:opacity-90 transition duration-200"
                style={{ backgroundColor: '#4d65ff' }}
              >
                Clear search
              </button>
            )}
          </div>
        )}
      </div>
    </main>
  );
}