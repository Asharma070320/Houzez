import { useState, useEffect } from "react";
import { GetAboutUsCtx } from "../contexts/AboutUsContext";
import { toast } from "react-hot-toast";
import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";

const useAboutUs = () => {
  const aboutUsCtx = GetAboutUsCtx();

  const {
    data,
    loading,
    error,
    setLoading,
    setError,
    storeAboutUs,
    updateAboutUs,
    fetchAboutUs,
    clearError,
  } = aboutUsCtx;

  // UI State
  const [aboutData, setAboutData] = useState({
    title: "About Our Company",
    description: "",
    imageKey: "",
  });
  const [uploadStatus, setUploadStatus] = useState("");
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");

  // S3 Configuration
  const s3 = new S3Client({
    region: import.meta.env.VITE_REGION,
    endpoint: import.meta.env.VITE_ENDPOINT,
    credentials: {
      accessKeyId: import.meta.env.VITE_AWS_ACCESS_KEY_ID,
      secretAccessKey: import.meta.env.VITE_AWS_SECRET_ACCESS_KEY,
    },
    forcePathStyle: true,
  });

  // Load data from context into local state
  useEffect(() => {
    if (data) {
      setAboutData((prev) => ({
        ...prev,
        description: data.description || prev.description,
        imageKey: data.image || prev.imageKey,
      }));

      // Set preview URL if image exists
      if (data.image) {
        if (data.image.startsWith("http")) {
          setPreviewUrl(data.image);
        } else {
          setPreviewUrl(
            `${import.meta.env.VITE_ENDPOINT}/${
              import.meta.env.VITE_BUCKET_NAME
            }/${data.image}`
          );
        }
      }
    }
  }, [data]);

  // Handle image upload to S3
  const handleUpload = async (fileToUpload = file) => {
    if (!fileToUpload) return null;

    try {
      // Generate a unique filename
      const fileExtension = fileToUpload.name.split(".").pop();
      const uniqueName = `about/${Date.now()}-${Math.random()
        .toString(36)
        .substring(2, 9)}.${fileExtension}`;

      // Convert File to ArrayBuffer for proper streaming
      const arrayBuffer = await fileToUpload.arrayBuffer();

      // Create the command with ArrayBuffer
      const command = new PutObjectCommand({
        Bucket: import.meta.env.VITE_BUCKET_NAME,
        Key: uniqueName,
        Body: arrayBuffer,
        ACL: "public-read",
        ContentType: fileToUpload.type,
        ContentLength: fileToUpload.size,
      });

      // Execute the upload
      await s3.send(command);

      // Construct full URL for preview
      const fullUrl = `${import.meta.env.VITE_ENDPOINT}/${
        import.meta.env.VITE_BUCKET_NAME
      }/${uniqueName}`;

      setPreviewUrl(fullUrl);
      return fullUrl;
    } catch (err) {
      console.error("Upload error:", err);
      throw new Error("Upload failed: " + err.message);
    }
  };

  // Handle successful upload from UploadToSpace component
  const handleUploadSuccess = (imageKey, uploadedFile) => {
    console.log("Image uploaded successfully:", imageKey);
    setAboutData((prev) => ({
      ...prev,
      imageKey: imageKey,
    }));
    setUploadStatus("Image uploaded successfully!");
    setTimeout(() => setUploadStatus(""), 3000);
  };

  // Handle upload error from UploadToSpace component
  const handleUploadError = (error) => {
    console.error("Upload error:", error);
    setUploadStatus(`Upload error: ${error}`);
    setTimeout(() => setUploadStatus(""), 5000);
  };

  // Handle upload start from UploadToSpace component
  const handleUploadStart = () => {
    console.log("Upload started");
    setUploadStatus("Uploading image...");
  };

  // Handle form submission
  const handleSave = async () => {
    try {
      setLoading(true);
      clearError();

      let imageUrl = aboutData.imageKey;

      // If there's a new file to upload, upload it first
      if (file) {
        setUploadStatus("Uploading image...");
        imageUrl = await handleUpload();
      }

      // Prepare data for API
      const saveData = {
        image: imageUrl,
        description: aboutData.description,
      };

      console.log("Saving about data:", saveData);

      const result = await storeAboutUs(saveData);

      if (result.success) {
        setUploadStatus("About Us information saved successfully!");
        setTimeout(() => setUploadStatus(""), 3000);
        toast.success("About Us information saved successfully!");
      } else {
        setUploadStatus("Error saving information. Please try again.");
        setTimeout(() => setUploadStatus(""), 5000);
        toast.error(result.error || "Failed to save about us data");
      }
    } catch (error) {
      console.error("Error saving about data:", error);
      setUploadStatus("Error saving information. Please try again.");
      setTimeout(() => setUploadStatus(""), 5000);
      toast.error("Error saving information. Please try again.");
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  // Update local state data
  const updateAboutData = (field, value) => {
    setAboutData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Reset to original data
  const resetChanges = () => {
    setAboutData({
      title: "About Our Company",
      description: data.description || "",
      imageKey: data.image || "",
    });
    setFile(null);
    setPreviewUrl(data.image || "");
    setUploadStatus("");
    clearError();
  };

  // Load existing data (refresh from server)
  const refreshData = async () => {
    try {
      await fetchAboutUs();
    } catch (error) {
      console.error("Error refreshing data:", error);
      toast.error("Error loading data");
    }
  };

  return {
    // Data
    aboutData,
    data: data, // Raw data from context

    // UI State
    uploadStatus,
    file,
    previewUrl,
    loading,
    error,

    // State setters
    setAboutData,
    setUploadStatus,
    setFile,
    setPreviewUrl,
    updateAboutData,

    // File upload handlers
    handleUploadSuccess,
    handleUploadError,
    handleUploadStart,
    handleUpload,

    // Actions
    handleSave,
    resetChanges,
    refreshData,

    // Utility
    clearError,
  };
};

export default useAboutUs;
