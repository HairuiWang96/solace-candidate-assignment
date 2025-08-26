"use client";

import { useState, useEffect, ChangeEvent } from "react";
import { useDebounce } from "../hooks/useDebounce";
import { useAdvocates } from "../hooks/useAdvocates";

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
      limit: 20,
    });
  }, [debouncedSearchTerm, currentPage, fetchAdvocates]);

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
    <main style={{ margin: "24px" }}>
      <h1>Solace Advocates</h1>
      <br />
      <br />
      <div>
        <label htmlFor="search-input">Search Advocates</label>
        <p>
          Searching for: <span>{searchTerm}</span>
        </p>
        <input 
          id="search-input"
          type="text"
          value={searchTerm}
          onChange={onChange}
          placeholder="Search by name, city, degree, specialties, or experience"
          style={{ border: "1px solid black", padding: "8px", marginRight: "8px" }} 
        />
        <button onClick={onReset}>Reset Search</button>
      </div>
      <br />
      <br />
      {loading && <p>Loading advocates...</p>}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
      {!loading && !error && (
        <div>
          <p>Showing {advocates.length} of {pagination.total} advocates</p>
          
          <table>
            <thead>
              <tr>
                <th>First Name</th>
                <th>Last Name</th>
                <th>City</th>
                <th>Degree</th>
                <th>Specialties</th>
                <th>Years of Experience</th>
                <th>Phone Number</th>
              </tr>
            </thead>
            <tbody>
              {advocates.map((advocate, index) => {
                const uniqueKey = advocate.id || `${advocate.firstName}-${advocate.lastName}-${index}`;
                return (
                  <tr key={uniqueKey}>
                    <td>{advocate.firstName}</td>
                    <td>{advocate.lastName}</td>
                    <td>{advocate.city}</td>
                    <td>{advocate.degree}</td>
                    <td>
                      {advocate.specialties.map((specialty, specialtyIndex) => (
                        <div key={`${specialty}-${specialtyIndex}`}>{specialty}</div>
                      ))}
                    </td>
                    <td>{advocate.yearsOfExperience}</td>
                    <td>{advocate.phoneNumber}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          
          {/* Pagination */}
          {pagination.totalPages > 1 && (
            <div style={{ marginTop: "20px", textAlign: "center" }}>
              <button
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage <= 1}
                style={{ marginRight: "10px" }}
              >
                Previous
              </button>
              
              <span>Page {currentPage} of {pagination.totalPages}</span>
              
              <button
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage >= pagination.totalPages}
                style={{ marginLeft: "10px" }}
              >
                Next
              </button>
            </div>
          )}
        </div>
      )}
    </main>
  );
}
