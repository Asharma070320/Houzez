import React, { useState } from 'react'
import useReport from '../../hooks/useReport'

const Report = () => {
  const [selectedCompany, setSelectedCompany] = useState('')
  const [selectedProject, setSelectedProject] = useState('')
  
  // Use the custom hook to get companies data
  const { 
    companiesData,
    loading, 
    error, 
    getCompanyById, 
    refreshCompanies 
  } = useReport()
  console.log({companiesData},"Aman");
  

  const projects = [] // You can add project options here

  // Handle company selection
  const handleCompanyChange = (e) => {
    const companyId = e.target.value
    setSelectedCompany(companyId)
    
    // If you need the full company object, you can get it like this:
    if (companyId) {
      const selectedCompanyData = getCompanyById(companyId)
      console.log('Selected company data:', selectedCompanyData)
    }
  }

  // Handle loading and error states
  if (loading && companyNames.length === 0) {
    return (
      <div className="p-2 w-full mx-auto">
        <div className="flex justify-center items-center h-32">
          <div className="text-gray-500">Loading companies...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="p-2 w-full mx-auto">
      {error && (
        <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
          <div className="flex justify-between items-center">
            <span>Error: {error}</span>
            <button 
              onClick={refreshCompanies}
              className="text-red-600 hover:text-red-800 underline ml-2"
            >
              Retry
            </button>
          </div>
        </div>
      )}
      
      <div className="flex justify-around">
        {/* Company Dropdown */}
        <div style={{width: '40%'}}>
          <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">
            Company
          </label>
          <select
            id="company"
            value={selectedCompany}
            onChange={handleCompanyChange}
            disabled={loading}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
          >
            <option value="">Select a company</option>
            {companiesData.map((company) => (
              <option key={company.id} value={company.id}>
                {company.companyName}
              </option>
            ))}
          </select>
          {loading && companyNames.length > 0 && (
            <div className="text-xs text-gray-500 mt-1">Refreshing...</div>
          )}
        </div>

        {/* Project Dropdown */}
        <div style={{width: '40%'}}>
          <label htmlFor="project" className="block text-sm font-medium text-gray-700 mb-2">
            Project
          </label>
          <select
            id="project"
            value={selectedProject}
            onChange={(e) => setSelectedProject(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">Select a project</option>
            {projects.map((project) => (
              <option key={project} value={project}>
                {project}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  )
}

export default Report