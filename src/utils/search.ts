import { Advocate } from "../types/advocate";

export function searchAdvocates(
  advocates: Advocate[],
  searchTerm: string
): Advocate[] {
  if (!searchTerm.trim()) {
    return advocates;
  }

  const searchLower = searchTerm.toLowerCase().trim();

  return advocates.filter((advocate) => {
    return (
      advocate.firstName.toLowerCase().includes(searchLower) ||
      advocate.lastName.toLowerCase().includes(searchLower) ||
      `${advocate.firstName} ${advocate.lastName}`.toLowerCase().includes(searchLower) ||
      advocate.city.toLowerCase().includes(searchLower) ||
      advocate.degree.toLowerCase().includes(searchLower) ||
      advocate.specialties.some((specialty) =>
        specialty.toLowerCase().includes(searchLower)
      ) ||
      advocate.yearsOfExperience.toString().includes(searchTerm.trim())
    );
  });
}

export function paginateResults<T>(
  items: T[],
  page: number = 1,
  limit: number = 10
): {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
} {
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const paginatedItems = items.slice(startIndex, endIndex);

  return {
    data: paginatedItems,
    pagination: {
      page,
      limit,
      total: items.length,
      totalPages: Math.ceil(items.length / limit),
    },
  };
}