import toast from "react-hot-toast";
import { GetCtx } from "../contexts/CompaniesContext";
import { useState, useEffect, useMemo } from "react";

const useCompanies = () => {
  const ctx = GetCtx();

  const {
    companiesData,
    currentPage,
    itemsPerPage,
    totalPages,
    setCurrentPage,
    setItemsPerPage,
    createCompany,
    updateCompany,
    deleteCompany,
    getAllCompanies,
    restoreCompany,
    permanentDeleteCompany,
    toggleStatus,
    total,
  } = ctx;

  const [companies, setCompanies] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [viewMode, setViewMode] = useState("list");
  const [activeTab, setActiveTab] = useState("Active");
  const [editingCompany, setEditingCompany] = useState(null);
  const [latitude, setLatitude] = useState(26.8843285);
  const [longitude, setLongitude] = useState(75.7433657);
  console.log("latitude", latitude);

  // useEffect(() => {
  //   if (navigator.geolocation) {
  //     navigator.geolocation.getCurrentPosition(
  //       (pos) => {
  //         setLatitude(pos.coords.latitude);
  //         setLongitude(pos.coords.longitude);
  //       },
  //       (err) => {
  //         console.error("Error getting location:", err.message);
  //       }
  //     );
  //   } else {
  //     console.error("Geolocation not supported");
  //   }
  // }, []);

  useEffect(() => {
    if (Array.isArray(companiesData)) {
      setCompanies(companiesData);
    }
  }, [companiesData]);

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

  const totalCount = filteredCompanies.length;
  const activeCount = companies.filter((c) => c.status === "active").length;
  const inactiveCount = companies.length - activeCount;

  // In your useCompanies hook, ensure the addCompany function uses the image key correctly:
  const addCompany = async (companyData) => {
    console.log({ companyData });

    try {
      const location = {
        address: companyData.address || "",
        // city: companyData.city,
        // state: companyData.state,
        // country: companyData.country,
        latitude: latitude,
        longitude: longitude,
      };

      const payload = {
        companyName: companyData.companyName,
        shortName: companyData.shortName,
        status: companyData.status,
        location,
        image: companyData.imageUrl || "", // This should be the key from UploadToSpace
      };

      if (editingCompany) {
        await updateCompany(editingCompany._id, payload);
        toast.success("Company Updated");
        setEditingCompany(null);
      } else {
        const res = await createCompany(payload);
        toast.success("Comapny Added");
        if (res) {
          await getAllCompanies();
        }
      }

      setIsModalOpen(false);
    } catch (error) {
      console.error("Error saving company:", error);
      alert("Error saving company. Please try again.");
    }
  };

  const toggleCompanyStatus = async (company) => {
    try {
      const newStatus = company.status === "active" ? "inactive" : "active";

      const payload = {
        companyName: company.companyName,
        shortName: company.shortName,
        status: newStatus,
        location: {
          address: company.location?.address || "",
          latitude: company.location?.latitude || "",
          longitude: company.location?.longitude || "",
        },
        // image: companyData.logo.name || "",
      };

      await toggleStatus(company._id);
      await getAllCompanies();
      toast.success(
        `Company ${newStatus === "active" ? "activated" : "deactivated"}`
      );
      console.log(
        `Company ${newStatus === "active" ? "activated" : "deactivated"}`
      );
    } catch (error) {
      console.error("Error toggling company status:", error);
      alert("Error updating company status. Please try again.");
    }
  };

  const deleteCompanyHandler = async (companyId) => {
    if (window.confirm("Are you sure you want to delete this company?")) {
      try {
        await deleteCompany(companyId);
        await getAllCompanies();
        toast.success("Company Deleted");
      } catch (error) {
        console.error("Error deleting company:", error);
        alert("Error deleting company. Please try again.");
      }
    }
  };

  const restoreCompanyHandler = async (companyId) => {
    try {
      await restoreCompany(companyId);
      await getAllCompanies();
    } catch (error) {
      console.error("Error restoring company:", error);
      alert("Error restoring company. Please try again.");
    }
  };

  const permanentlyDeleteCompany = async (companyId) => {
    if (
      window.confirm(
        "Are you sure you want to permanently delete this company? This action cannot be undone."
      )
    ) {
      try {
        await permanentDeleteCompany(companyId);
        await getAllCompanies();
      } catch (error) {
        console.error("Error permanently deleting company:", error);
        alert("Error permanently deleting company. Please try again.");
      }
    }
  };

  const editCompany = (company) => {
    console.log(company, "companyyyyyy");

    setEditingCompany(company);
    setIsModalOpen(true);
  };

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
    deleteCompany: deleteCompanyHandler,
    editCompany,
    editingCompany,
    setEditingCompany,
    restoreCompany: restoreCompanyHandler,
    permanentlyDeleteCompany,
    toggleCompanyStatus,
    latitude,
    longitude,
    currentPage,
    itemsPerPage,
    totalPages,
    setCurrentPage,
    setItemsPerPage,
    filteredCompanies,
    totalCount,
    activeCount,
    inactiveCount,
    total,
  };
};

export default useCompanies;
