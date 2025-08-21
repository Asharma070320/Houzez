import toast from "react-hot-toast";
import { GetCtx } from "../contexts/CompaniesContext";
import { useState, useEffect, useMemo } from "react";

const useCompanies = () => {
  const ctx = GetCtx();

  const currentPage = ctx.currentPage;
  const itemsPerPage = ctx.itemsPerPage;
  const totalPages = ctx.totalPages;
  const setCurrentPage = ctx.setCurrentPage;
  const setItemsPerPage = ctx.setItemsPerPage;

  const [companies, setCompanies] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [viewMode, setViewMode] = useState("list");
  // Changed from "companies"/"deleted" to "Active"/"Inactive"
  const [activeTab, setActiveTab] = useState("Active");
  const [editingCompany, setEditingCompany] = useState(null);
  const [latitude, setLatitude] = useState(null);
  const [longitude, setLongitude] = useState(null);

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

  // Filtered companies based on active/inactive status (like Prevention)
  const filteredCompanies = useMemo(() => {
    return companies.filter((company) => {
      const matchesTab =
        activeTab === "Active"
          ? company.status === "active"
          : company.status !== "active";
      const matchesSearch =
        company.companyName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        company.shortName?.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesTab && matchesSearch;
    });
  }, [companies, activeTab, searchTerm]);

  // Calculate counts like Prevention
  const totalCount = filteredCompanies.length;
  const activeCount = companies.filter(
    (company) => company.status === "active"
  ).length;
  const inactiveCount = companies.length - activeCount;

  const addCompany = async (companyData) => {
    try {
      const location = {
        address: companyData.address || "",
        latitude: latitude,
        longitude: longitude,
      };

      if (editingCompany) {
        const updateData = {
          companyName: companyData.companyName,
          shortName: companyData.shortName,
          description: companyData.description.trim(),
          color: companyData.color,
          status: companyData.status,
          location: location,
        };

        if (companyData.logo && companyData.logo instanceof File) {
          updateData.append("image", companyData.logo);
        }

        await ctx.updateCompany(editingCompany._id, updateData);
        setEditingCompany(null);
      } else {
        const newCompanyData = {
          companyName: companyData.companyName,
          shortName: companyData.shortName,
          description: companyData.description,
          color: companyData.color,
          status: companyData.status,
          location: location,
        };

        const res = await ctx.createCompany(newCompanyData);
        if (res) {
          ctx.getAllCompanies();
        }
      }

      toast.success("Company Added");
      setIsModalOpen(false);
    } catch (error) {
      console.error("Error saving company:", error);
      alert("Error saving company. Please try again.");
    }
  };

  // Toggle company status function (like Prevention's toggleActive)
  const toggleCompanyStatus = async (company) => {
    try {
      const newStatus = company.status === "active" ? "inactive" : "active";
      const updateData = {
        companyName: company.companyName,
        shortName: company.shortName,
        //description: company.description.trim(),
        color: company.color,
        status: company.status,
        location: company.location,
      };

      if (company.logo && typeof company.logo === "string") {
        // For existing logo URLs, we don't append to FormData as it's already stored
      }

      await ctx.toggleStatus(company._id);

      toast.success(
        `Company ${newStatus === "active" ? "activated" : "deactivated"}`
      );
      // Show success message like Prevention
      console.log(
        `Company ${newStatus === "active" ? "activated" : "deactivated"}`
      );
    } catch (error) {
      console.error("Error toggling company status:", error);
      alert("Error updating company status. Please try again.");
    }
  };

  const deleteCompany = async (companyId) => {
    if (window.confirm("Are you sure you want to delete this company?")) {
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

  // const permanentlyDeleteCompany = async (companyId) => {
  //   if (
  //     window.confirm(
  //       "Are you sure you want to permanently delete this company? This action cannot be undone."
  //     )
  //   ) {
  //     try {
  //       await ctx.permanentDeleteCompany(companyId);
  //       const updatedCompanies = companies.filter((c) => c._id !== companyId);
  //       setCompanies(updatedCompanies);
  //     } catch (error) {
  //       console.error("Error permanently deleting company:", error);
  //       alert("Error permanently deleting company. Please try again.");
  //     }
  //   }
  // };

  const editCompany = (company) => {
    setEditingCompany(company);
    setIsModalOpen(true);
  };

  console.log({ editingCompany }, "AWA");

  return {
    // Original returns
    companies: filteredCompanies, // Now returns filtered companies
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
    //permanentlyDeleteCompany,
    latitude,
    longitude,
    currentPage,
    itemsPerPage,
    totalPages,
    setCurrentPage,
    setItemsPerPage,

    // New returns like Prevention
    filteredCompanies,
    totalCount,
    activeCount,
    inactiveCount,
    toggleCompanyStatus, // New toggle function
  };
};

export default useCompanies;
