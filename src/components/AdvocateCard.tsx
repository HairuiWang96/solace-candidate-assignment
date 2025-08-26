import { Advocate } from "../types/advocate";

interface AdvocateCardProps {
  advocate: Advocate;
}

export function AdvocateCard({ advocate }: AdvocateCardProps) {
  return (
    <div className="bg-white p-8 rounded-2xl border border-gray-200 hover:shadow-lg hover:border-gray-300 transition duration-300">
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
        <div className="flex-1">
          <div className="flex items-start space-x-4 mb-4">
            <div className="bg-blue-50 rounded-2xl p-3 flex-shrink-0" style={{ backgroundColor: '#f0f3ff' }}>
              <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: '#4d65ff' }}>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-light text-gray-900 mb-2 tracking-tight">
                {advocate.firstName} {advocate.lastName}
              </h3>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-base text-gray-600 font-light">
                <span className="flex items-center">
                  <svg className="h-4 w-4 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  {advocate.city}
                </span>
                <span className="flex items-center">
                  <svg className="h-4 w-4 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                  {advocate.degree}
                </span>
                <span className="flex items-center">
                  <svg className="h-4 w-4 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {advocate.yearsOfExperience} years experience
                </span>
              </div>
            </div>
          </div>
          
          {/* Specialties */}
          <div className="mt-6">
            <p className="text-lg font-light text-gray-700 mb-4">Areas of Expertise:</p>
            <div className="flex flex-wrap gap-3">
              {advocate.specialties.map((specialty, specialtyIndex) => (
                <span 
                  key={`${specialty}-${specialtyIndex}`}
                  className="inline-flex items-center px-4 py-2 rounded-xl text-sm font-light border border-blue-200 text-blue-800 hover:bg-blue-100 transition duration-200"
                  style={{ backgroundColor: '#e6f3ff' }}
                >
                  {specialty}
                </span>
              ))}
            </div>
          </div>
        </div>
        
        {/* Contact Info */}
        <div className="mt-8 lg:mt-0 lg:ml-8 flex-shrink-0">
          <a 
            href={`tel:${advocate.phoneNumber}`}
            className="inline-flex items-center px-4 py-3 text-white font-light rounded-xl hover:opacity-90 transition duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 shadow-md hover:shadow-lg"
            style={{ backgroundColor: '#4d65ff', focusRingColor: '#4d65ff' }}
            aria-label={`Call ${advocate.firstName} ${advocate.lastName} at ${advocate.phoneNumber}`}
          >
            <div className="flex items-center text-center">
              <svg className="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <div className="flex flex-col">
                <span className="text-xs font-light opacity-90">Connect Now</span>
                <span className="text-sm font-medium">{advocate.phoneNumber}</span>
              </div>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
}