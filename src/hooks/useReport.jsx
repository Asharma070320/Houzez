import React, { useEffect, useState } from 'react'
import { GetCtx } from '../contexts/CompaniesContext'

const useReport = () => {
  const { 
    companiesData, 
    getAllCompanies,
    setCurrentPage,
    setItemsPerPage 
  } = GetCtx()

  console.log({companiesData});
  
  
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  // Fetch companies data when hook is used
  const fetchCompaniesData = async () => {
    try {
      setLoading(true)
      setError(null)
      await getAllCompanies()
    } catch (err) {
      setError(err.message || 'Failed to fetch companies')
      console.error('Error in useReport hook:', err)
    } finally {
      setLoading(false)
    }
  }

  // Initialize data fetch on mount
  useEffect(() => {
    if (!companiesData || companiesData.length === 0) {
      fetchCompaniesData()
    }
  }, [])

  // Extract company names for dropdown
  const getCompanyNames = () => {
    if (!companiesData || !Array.isArray(companiesData)) {
      return []
    }
    
    return companiesData.map(company => ({
      id: company.id,
      name: company.name || company.company_name || company.title, // Handle different possible name fields
      ...company // Include full company data if needed
    }))
  }

  // Find specific company by ID
  const getCompanyById = (id) => {
    if (!companiesData || !Array.isArray(companiesData)) {
      return null
    }
    return companiesData.find(company => company.id === id)
  }

  // Refresh companies data
  const refreshCompanies = () => {
    fetchCompaniesData()
  }

  return {
    companiesData,
    loading,
    error,
    refreshCompanies,
    getCompanyById,
    fetchCompaniesData,
    setCurrentPage,
    setItemsPerPage
  }
}

export default useReport