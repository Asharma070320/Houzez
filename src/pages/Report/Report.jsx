import React, { useState } from 'react'
import useReport from '../../hooks/useReport'

const Report = () => {
 
    const {
        companies,
    } = useReport();

    console.log(companies);

  return (
    <div className="p-2 w-full mx-auto ">
      <div className="flex justify-around">
        {/* Company Dropdown */}
        <div style={{width: '40%'}}>
          <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">
            Company
          </label>
          <select
            id="company"
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">Select a company</option>
            
          </select>
        </div>

        {/* Project Dropdown */}
        <div style={{width: '40%'}}>
          <label htmlFor="project" className="block text-sm font-medium text-gray-700 mb-2">
            Project
          </label>
          <select
            id="project"
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">Select a project</option>
            
          </select>
        </div>

       
      </div>
    </div>
  )
}

export default Report