// import React, { useState, useEffect } from "react";
// import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";

// const UploadToSpace = ({
//   onUploadSuccess,
//   onUploadError,
//   onUploadStart,
//   className = "",
//   initialImage = "",
//   file,
//   setFile,
//   previewUrl,

//   setPreviewUrl,
// }) => {
//   const [uploadedKey, setUploadedKey] = useState(""); // Store only the key (unique name)
//   // For preview only
//   const [loading, setLoading] = useState(false);
//   const [uploadProgress, setUploadProgress] = useState(0);

//   // Initialize S3 client
//   const s3 = new S3Client({
//     region: import.meta.env.VITE_REGION,
//     endpoint: import.meta.env.VITE_ENDPOINT,
//     credentials: {
//       accessKeyId: import.meta.env.VITE_AWS_ACCESS_KEY_ID,
//       secretAccessKey: import.meta.env.VITE_AWS_SECRET_ACCESS_KEY,
//     },
//     forcePathStyle: true,
//   });

//   // Update preview when initialImage changes
//   useEffect(() => {
//     if (initialImage) {
//       // If initialImage is a full URL, extract just the key part
//       if (initialImage.startsWith("http")) {
//         const url = new URL(initialImage);
//         const key = url.pathname.replace(
//           `/${import.meta.env.VITE_BUCKET_NAME}/`,
//           ""
//         );
//         setUploadedKey(key);
//         setPreviewUrl(initialImage); // Keep full URL for preview
//       } else {
//         // If it's already just a key, construct preview URL
//         setUploadedKey(initialImage);
//         setPreviewUrl(
//           `${import.meta.env.VITE_ENDPOINT}/${
//             import.meta.env.VITE_BUCKET_NAME
//           }/${initialImage}`
//         );
//       }
//     }
//   }, [initialImage]);

//   const handleFileSelect = (selectedFile) => {
//     if (!selectedFile) return;

//     // Validate file type
//     const validTypes = [
//       "image/jpeg",
//       "image/jpg",
//       "image/png",
//       "image/gif",
//       "image/webp",
//     ];
//     if (!validTypes.includes(selectedFile.type)) {
//       if (onUploadError)
//         onUploadError(
//           "Please select a valid image file (JPEG, PNG, GIF, WebP)"
//         );
//       return;
//     }

//     // Validate file size (5MB limit)
//     if (selectedFile.size > 5 * 1024 * 1024) {
//       if (onUploadError) onUploadError("Image must be smaller than 5MB");
//       return;
//     }

//     setFile(selectedFile);

//     // Create a preview URL from the selected file
//     const tempPreviewUrl = URL.createObjectURL(selectedFile);
//     setPreviewUrl(tempPreviewUrl);

//     // Notify parent that upload is starting
//     if (onUploadStart) onUploadStart();

//     // Start upload automatically when file is selected
//     // handleUpload(selectedFile);
//   };

//   const handleUpload = async (fileToUpload = file) => {
//     if (!fileToUpload) return;

//     setLoading(true);
//     setUploadProgress(0);

//     try {
//       // Generate a unique filename
//       const fileExtension = fileToUpload.name.split(".").pop();
//       const uniqueName = `categories/${Date.now()}-${Math.random()
//         .toString(36)
//         .substring(2, 9)}.${fileExtension}`;

//       // Convert File to ArrayBuffer for proper streaming
//       const arrayBuffer = await fileToUpload.arrayBuffer();

//       // Create the command with ArrayBuffer
//       const command = new PutObjectCommand({
//         Bucket: import.meta.env.VITE_BUCKET_NAME,
//         Key: uniqueName,
//         Body: arrayBuffer,
//         ACL: "public-read",
//         ContentType: fileToUpload.type,
//         ContentLength: fileToUpload.size,
//       });

//       // Execute the upload
//       await s3.send(command);

//       // Set only the unique key (not the full URL)
//       setUploadedKey(uniqueName);
//       setUploadProgress(100);

//       // Construct full URL for preview (but pass only the key to parent)
//       const fullUrl = `${import.meta.env.VITE_ENDPOINT}/${
//         import.meta.env.VITE_BUCKET_NAME
//       }/${uniqueName}`;
//       setPreviewUrl(fullUrl);
//       console.log({ fullUrl }, "this is full urlllll");

//       if (onUploadSuccess) {
//         onUploadSuccess(uniqueName, fileToUpload); // Pass only the key to parent
//       }
//     } catch (err) {
//       console.error("Upload error:", err);
//       if (onUploadError) onUploadError("Upload failed: " + err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Function to get the full URL from a key
//   const getFullUrlFromKey = (key) => {
//     if (!key) return "";
//     if (key.startsWith("http")) return key; // Already a full URL
//     return `${import.meta.env.VITE_ENDPOINT}/${
//       import.meta.env.VITE_BUCKET_NAME
//     }/${key}`;
//   };

//   return (
//     <div className={`upload-to-space ${className}`}>
//       <label className="cursor-pointer">
//         <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300 transition-colors relative overflow-hidden">
//           {previewUrl && previewUrl !== "" ? (
//             <img
//               src={previewUrl}
//               alt="Upload preview"
//               className="w-full h-full object-cover rounded-full"
//             />
//           ) : (
//             <div className="text-center">
//               <div className="w-6 h-6 sm:w-8 sm:h-8 mx-auto mb-1 bg-gray-300 rounded flex items-center justify-center">
//                 <svg
//                   className="w-3 h-3 sm:w-4 sm:h-4 text-gray-600"
//                   fill="currentColor"
//                   viewBox="0 0 20 20"
//                 >
//                   <path
//                     fillRule="evenodd"
//                     d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z"
//                     clipRule="evenodd"
//                   />
//                 </svg>
//               </div>
//               <span className="text-xs text-gray-600 font-medium">
//                 {loading ? "Uploading..." : "Upload Image"}
//               </span>
//             </div>
//           )}
//         </div>
//         <input
//           type="file"
//           onChange={(e) => handleFileSelect(e.target.files[0])}
//           className="hidden"
//           accept="image/*"
//           disabled={loading}
//           // required
//         />
//       </label>

//       {loading && (
//         <div className="mt-2 w-full bg-gray-200 rounded-full h-1.5">
//           <div
//             className="bg-blue-500 h-1.5 rounded-full transition-all duration-300"
//             style={{ width: `${uploadProgress}%` }}
//           ></div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default UploadToSpace;

import React, { useState, useEffect } from "react";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";

const UploadToSpace = ({
  onUploadSuccess,
  onUploadError,
  onUploadStart,
  className = "",
  initialImage = "",
  file,
  setFile,
  previewUrl,
  setPreviewUrl,
  acceptFileTypes = "image/*,application/pdf", // Default accepts both
  maxFileSize = 5 * 1024 * 1024, // 5MB default
  fileTypeRestriction = "both", // New prop: "image", "pdf", or "both"
}) => {
  const [uploadedKey, setUploadedKey] = useState("");
  const [loading, setLoading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [fileType, setFileType] = useState(""); // Track if it's image or PDF

  // Initialize S3 client
  const s3 = new S3Client({
    region: import.meta.env.VITE_REGION,
    endpoint: import.meta.env.VITE_ENDPOINT,
    credentials: {
      accessKeyId: import.meta.env.VITE_AWS_ACCESS_KEY_ID,
      secretAccessKey: import.meta.env.VITE_AWS_SECRET_ACCESS_KEY,
    },
    forcePathStyle: true,
  });

  // Determine accepted file types based on restriction
  const getAcceptedFileTypes = () => {
    switch (fileTypeRestriction) {
      case "image":
        return "image/*";
      case "pdf":
        return "application/pdf";
      case "both":
      default:
        return acceptFileTypes;
    }
  };

  // Update preview when initialImage changes
  useEffect(() => {
    if (initialImage) {
      // If initialImage is a full URL, extract just the key part
      if (initialImage.startsWith("http")) {
        const url = new URL(initialImage);
        const key = url.pathname.replace(
          `/${import.meta.env.VITE_BUCKET_NAME}/`,
          ""
        );
        setUploadedKey(key);
        setPreviewUrl(initialImage);

        // Determine file type from URL extension
        const extension = initialImage.split(".").pop().toLowerCase();
        setFileType(extension === "pdf" ? "pdf" : "image");
      } else {
        // If it's already just a key, construct preview URL
        setUploadedKey(initialImage);
        const fullUrl = `${import.meta.env.VITE_ENDPOINT}/${
          import.meta.env.VITE_BUCKET_NAME
        }/${initialImage}`;
        setPreviewUrl(fullUrl);

        // Determine file type from key extension
        const extension = initialImage.split(".").pop().toLowerCase();
        setFileType(extension === "pdf" ? "pdf" : "image");
      }
    }
  }, [initialImage]);

  const handleFileSelect = (selectedFile) => {
    if (!selectedFile) return;

    // Validate file type based on restriction
    let validTypes = [];
    let errorMessage = "";

    switch (fileTypeRestriction) {
      case "image":
        validTypes = [
          "image/jpeg",
          "image/jpg",
          "image/png",
          "image/gif",
          "image/webp",
        ];
        errorMessage =
          "Please select a valid image file (JPEG, PNG, GIF, WebP)";
        break;
      case "pdf":
        validTypes = ["application/pdf"];
        errorMessage = "Please select a PDF file";
        break;
      case "both":
      default:
        validTypes = [
          "image/jpeg",
          "image/jpg",
          "image/png",
          "image/gif",
          "image/webp",
          "application/pdf",
        ];
        errorMessage =
          "Please select a valid image file (JPEG, PNG, GIF, WebP) or PDF";
        break;
    }

    if (!validTypes.includes(selectedFile.type)) {
      if (onUploadError) onUploadError(errorMessage);
      return;
    }

    // Validate file size
    if (selectedFile.size > maxFileSize) {
      if (onUploadError)
        onUploadError(
          `File must be smaller than ${maxFileSize / (1024 * 1024)}MB`
        );
      return;
    }

    setFile(selectedFile);

    // Set file type for rendering
    setFileType(selectedFile.type === "application/pdf" ? "pdf" : "image");

    // Create preview for images only (PDFs will show an icon)
    if (selectedFile.type.startsWith("image/")) {
      const tempPreviewUrl = URL.createObjectURL(selectedFile);
      setPreviewUrl(tempPreviewUrl);
    } else {
      // For PDFs, set preview to null or a PDF icon
      setPreviewUrl(null);
    }

    // Notify parent that upload is starting
    if (onUploadStart) onUploadStart();

    // Start upload automatically when file is selected
    handleUpload(selectedFile);
  };

  const handleUpload = async (fileToUpload = file) => {
    if (!fileToUpload) return;

    setLoading(true);
    setUploadProgress(0);

    try {
      // Generate a unique filename
      const fileExtension = fileToUpload.name.split(".").pop();
      const uniqueName = `categories/${Date.now()}-${Math.random()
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

      // Set only the unique key (not the full URL)
      setUploadedKey(uniqueName);
      setUploadProgress(100);

      // Construct full URL for preview (but pass only the key to parent)
      const fullUrl = `${import.meta.env.VITE_ENDPOINT}/${
        import.meta.env.VITE_BUCKET_NAME
      }/${uniqueName}`;

      // Only set preview URL for images
      if (fileToUpload.type.startsWith("image/")) {
        setPreviewUrl(fullUrl);
      }

      if (onUploadSuccess) {
        onUploadSuccess(uniqueName, fileToUpload); // Pass only the key to parent
      }
    } catch (err) {
      console.error("Upload error:", err);
      if (onUploadError) onUploadError("Upload failed: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  // Function to get the full URL from a key
  const getFullUrlFromKey = (key) => {
    if (!key) return "";
    if (key.startsWith("http")) return key; // Already a full URL
    return `${import.meta.env.VITE_ENDPOINT}/${
      import.meta.env.VITE_BUCKET_NAME
    }/${key}`;
  };

  // Render appropriate preview based on file type
  const renderPreview = () => {
    if (fileType === "pdf") {
      return (
        <div className="w-full h-full flex items-center justify-center bg-gray-100 rounded-full">
          <div className="text-center">
            <svg
              className="w-8 h-8 mx-auto mb-1 text-red-500"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z"
                clipRule="evenodd"
              />
            </svg>
            <span className="text-xs text-gray-600">PDF File</span>
          </div>
        </div>
      );
    }

    if (previewUrl) {
      return (
        <img
          src={previewUrl}
          alt="Upload preview"
          className="w-full h-full object-cover rounded-full"
        />
      );
    }

    return (
      <div className="text-center">
        <div className="w-6 h-6 sm:w-8 sm:h-8 mx-auto mb-1 bg-gray-300 rounded flex items-center justify-center">
          <svg
            className="w-3 h-3 sm:w-4 sm:h-4 text-gray-600"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z"
              clipRule="evenodd"
            />
          </svg>
        </div>
        <span className="text-xs text-gray-600 font-medium">
          {loading
            ? "Uploading..."
            : fileTypeRestriction === "image"
            ? "Upload Image"
            : "Upload File"}
        </span>
      </div>
    );
  };

  return (
    <div className={`upload-to-space ${className}`}>
      <label className="cursor-pointer">
        <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300 transition-colors relative overflow-hidden">
          {renderPreview()}
        </div>
        <input
          type="file"
          onChange={(e) => handleFileSelect(e.target.files[0])}
          className="hidden"
          accept={getAcceptedFileTypes()}
          disabled={loading}
        />
      </label>

      {loading && (
        <div className="mt-2 w-full bg-gray-200 rounded-full h-1.5">
          <div
            className="bg-blue-500 h-1.5 rounded-full transition-all duration-300"
            style={{ width: `${uploadProgress}%` }}
          ></div>
        </div>
      )}
    </div>
  );
};

export default UploadToSpace;
