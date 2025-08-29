import toast from "react-hot-toast";
import { GetCtx } from "../contexts/CompaniesContext";
import { useState, useEffect, useMemo } from "react";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";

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
    searchTerm, // Get searchTerm from context
    setSearchTerm, // Get setSearchTerm from context
    statusFilter, // Get statusFilter from context
    setStatusFilter, // Get setStatusFilter from context
    searchLoading, //
  } = ctx;

  const [companies, setCompanies] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  // const [searchTerm, setSearchTerm] = useState("");
  const [viewMode, setViewMode] = useState("list");
  const [activeTab, setActiveTab] = useState("Active");
  const [editingCompany, setEditingCompany] = useState(null);
  const [latitude, setLatitude] = useState(26.8843285);
  const [longitude, setLongitude] = useState(75.7433657);
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");

  // S3 Client setup
  const s3 = new S3Client({
    region: import.meta.env.VITE_REGION,
    endpoint: import.meta.env.VITE_ENDPOINT,
    credentials: {
      accessKeyId: import.meta.env.VITE_AWS_ACCESS_KEY_ID,
      secretAccessKey: import.meta.env.VITE_AWS_SECRET_ACCESS_KEY,
    },
    forcePathStyle: true,
  });

  console.log("latitude", latitude);

  // Geolocation (commented out as in original)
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

  // const filteredCompanies = useMemo(() => {
  //   return companies.filter((company) => {
  //     const matchesTab =
  //       activeTab === "Active"
  //         ? company.status === "active"
  //         : company.status !== "active";
  //     const matchesSearch =
  //       company.companyName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
  //       company.shortName?.toLowerCase().includes(searchTerm.toLowerCase());
  //     return matchesTab && matchesSearch;
  //   });
  // }, [companies, activeTab, searchTerm]);

  const filteredCompanies = companies;

  console.log({ filteredCompanies });

  const totalCount = filteredCompanies.length;

  //
  useEffect(() => {
    setStatusFilter(activeTab === "Active" ? "active" : "inactive");
  }, [activeTab, setStatusFilter]);

  const activeCount = companies.filter((c) => c.status === "active").length;
  const inactiveCount = companies.length - activeCount;

  // S3 Upload function - similar to defects
  const handleUpload = async (file) => {
    console.log({ file }, "check handle upload");
    if (!file) return null;

    try {
      // Generate a unique filename
      const fileExtension = file.name.split(".").pop();
      const uniqueName = `companies/${Date.now()}-${Math.random()
        .toString(36)
        .substring(2, 9)}.${fileExtension}`;

      // Convert File to ArrayBuffer for proper streaming
      const arrayBuffer = await file.arrayBuffer();

      // Create the command with ArrayBuffer
      const command = new PutObjectCommand({
        Bucket: import.meta.env.VITE_BUCKET_NAME,
        Key: uniqueName,
        Body: arrayBuffer,
        ACL: "public-read",
        ContentType: file.type,
        ContentLength: file.size,
      });
      // Execute the upload
      await s3.send(command);
      const fullUrl = `${import.meta.env.VITE_ENDPOINT}/${
        import.meta.env.VITE_BUCKET_NAME
      }/${uniqueName}`;
      setPreviewUrl(fullUrl);

      console.log({ fullUrl }, "jfjfjfjfjfj");

      return fullUrl; // Return only the key, not the full URL
    } catch (err) {
      console.error("Upload error:", err);
      throw new Error("Upload failed: " + err.message);
    }
  };

  // Helper function to get full image URL from key
  const getFullImageUrl = (imageKey) => {
    if (!imageKey) return null;

    // If it's already a full URL, return as is
    if (imageKey.startsWith("http")) {
      return imageKey;
    }

    // If it's just a key, construct the full URL
    return `${import.meta.env.VITE_ENDPOINT}/${
      import.meta.env.VITE_BUCKET_NAME
    }/${imageKey}`;
  };

  // Updated addCompany function with better S3 handling

  console.log({ file }, "filelllelelel");
  const addCompany = async (companyData) => {
    console.log({ companyData });

    try {
      const location = {
        address: companyData.address || "",
        // city: companyData.city || "",
        // state: companyData.state || "",
        // country: companyData.country || "",
        latitude: latitude,
        longitude: longitude,
      };

      // Prepare payload with the image key (not full URL)

      const url = await handleUpload(file);

      console.log(url, "kisi ka bhai kisi ki jaan");

      let payload = {
        companyName: companyData.companyName,
        shortName: companyData.shortName,
        status: companyData.status,
        location,
        image: url ? url : "", // Use the key from S3 upload
      };

      if (editingCompany) {
        if (!file) {
          delete payload.image;
        }
        await updateCompany(editingCompany._id, payload);
        toast.success("Company Updated");
        setEditingCompany(null);
      } else {
        const res = await createCompany(payload);
        toast.success("Company Added");
        if (res) {
          await getAllCompanies();
        }
      }

      setIsModalOpen(false);
    } catch (error) {
      console.error("Error saving company:", error);
      toast.error("Error saving company. Please try again.");
    }
  };

  const toggleCompanyStatus = async (company) => {
    try {
      const newStatus = company.status === "active" ? "inactive" : "active";

      // Just toggle the status, don't need to rebuild the entire payload
      await toggleStatus(company._id);
      await getAllCompanies();
      toast.success(
        `Company ${newStatus === "active" ? "activated" : "deactivated"}`
      );
    } catch (error) {
      console.error("Error toggling company status:", error);
      toast.error("Error updating company status. Please try again.");
    }
  };

  const deleteCompanyHandler = async (companyId) => {
    // if (window.confirm("Are you sure you want to delete this company?")) {
    try {
      await deleteCompany(companyId);
      await getAllCompanies();
      toast.success("Company Deleted");
    } catch (error) {
      console.error("Error deleting company:", error);
      toast.error("Error deleting company. Please try again.");
    }
    // }
  };

  const restoreCompanyHandler = async (companyId) => {
    try {
      await restoreCompany(companyId);
      await getAllCompanies();
      toast.success("Company Restored");
    } catch (error) {
      console.error("Error restoring company:", error);
      toast.error("Error restoring company. Please try again.");
    }
  };

  const permanentlyDeleteCompanyHandler = async (companyId) => {
    if (
      window.confirm(
        "Are you sure you want to permanently delete this company? This action cannot be undone."
      )
    ) {
      try {
        await permanentDeleteCompany(companyId);
        await getAllCompanies();
        toast.success("Company Permanently Deleted");
      } catch (error) {
        console.error("Error permanently deleting company:", error);
        toast.error("Error permanently deleting company. Please try again.");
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
    permanentlyDeleteCompany: permanentlyDeleteCompanyHandler,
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
    setPreviewUrl,
    previewUrl,
    // S3 related functions
    handleUpload,
    getFullImageUrl,
    file,
    setFile,
    searchTerm,
    searchLoading,
    setSearchTerm,
  };
};

export default useCompanies;
