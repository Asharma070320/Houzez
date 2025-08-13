import React, { useState, useEffect } from "react";
import { GetCtx } from "../contexts/CompaniesContext";

const useCompanies = () => {
  const ctx = GetCtx();

  const [companies, setCompanies] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [viewMode, setViewMode] = useState("list");
  const [activeTab, setActiveTab] = useState("companies");
  const [editingCompany, setEditingCompany] = useState(null);

  // Store latitude & longitude once
  const [latitude, setLatitude] = useState(null);
  const [longitude, setLongitude] = useState(null);

  // Get user's location once on load
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setLatitude(pos.coords.latitude);
          setLongitude(pos.coords.longitude);
        },
        (err) => {
          console.error("Error getting location:", err.message);
        }
      );
    } else {
      console.error("Geolocation not supported");
    }
  }, []);

  useEffect(() => {
    if (ctx && ctx.companiesData && Array.isArray(ctx.companiesData)) {
      setCompanies(ctx.companiesData);
    }
  }, [ctx?.companiesData]);

  const addCompany = async (companyData) => {
    try {
      const location = {
        address: companyData.address || "",
        latitude: latitude,
        longitude: longitude,
      };

      if (editingCompany) {
        const updateData = new FormData();
        updateData.append("companyName", companyData.companyName);
        updateData.append("shortName", companyData.shortName);
        updateData.append("status", companyData.status);
        updateData.append("location[address]", location.address);
        updateData.append("location[latitude]", location.latitude);
        updateData.append("location[longitude]", location.longitude);
        
        if (companyData.logo && companyData.logo instanceof File) {
          updateData.append("image", companyData.logo);
        }

        await ctx.updateCompany(editingCompany._id, updateData);
        setEditingCompany(null);
      } else {
        const newCompanyData = new FormData();
        newCompanyData.append("companyName", companyData.companyName);
        newCompanyData.append("shortName", companyData.shortName);
        newCompanyData.append("image", companyData.logo);
        newCompanyData.append("status", companyData.status);
        newCompanyData.append("location[address]", location.address);
        newCompanyData.append("location[latitude]", location.latitude);
        newCompanyData.append("location[longitude]", location.longitude);

        const res = await ctx.createCompany(newCompanyData);
        if (res) {
          ctx.getAllCompanies();
        }
      }

      setIsModalOpen(false);
    } catch (error) {
      console.error("Error saving company:", error);
      alert("Error saving company. Please try again.");
    }
  };

  const deleteCompany = async (companyId) => {
    try {
      await ctx.deleteCompany(companyId);
      const updatedCompanies = companies.map((company) =>
        company._id === companyId ? { ...company, isDeleted: true } : company
      );
      setCompanies(updatedCompanies);
    } catch (error) {
      console.error("Error deleting company:", error);
      alert("Error deleting company. Please try again.");
    }
  };

  const restoreCompany = async (companyId) => {
    try {
      await ctx.restoreCompany(companyId);
      const updatedCompanies = companies.map((company) =>
        company._id === companyId ? { ...company, isDeleted: false } : company
      );
      setCompanies(updatedCompanies);
    } catch (error) {
      console.error("Error restoring company:", error);
      alert("Error restoring company. Please try again.");
    }
  };

  const permanentlyDeleteCompany = async (companyId) => {
    try {
      await ctx.permanentDeleteCompany(companyId);
      const updatedCompanies = companies.filter((c) => c._id !== companyId);
      setCompanies(updatedCompanies);
    } catch (error) {
      console.error("Error permanently deleting company:", error);
      alert("Error permanently deleting company. Please try again.");
    }
  };

  const editCompany = (company) => {
    setEditingCompany(company);
    setIsModalOpen(true);
  };

  const activeCompanies = companies.filter((c) => c && !c.isDeleted);
  const deletedCompanies = companies.filter((c) => c && c.isDeleted);

  const filteredCompanies = (
    activeTab === "companies" ? activeCompanies : deletedCompanies
  ).filter(
    (c) =>
      c.companyName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.shortName?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  console.log(companies);
  

  return {
    companies: filteredCompanies,
    allCompanies: companies,
    isModalOpen,
    setIsModalOpen,
    searchTerm,
    setSearchTerm,
    viewMode,
    setViewMode,
    activeTab,
    setActiveTab,
    addCompany,
    deleteCompany,
    editCompany,
    editingCompany,
    setEditingCompany,
    restoreCompany,
    permanentlyDeleteCompany,
    latitude,
    longitude,
  };
};

export default useCompanies;