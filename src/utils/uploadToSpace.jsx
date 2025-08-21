// UploadToSpace.jsx
import React, { useState } from "react";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";

const UploadToSpace = ({
  onUploadSuccess,
  onUploadError,
  onUploadStart,
  className = "",
  initialImage = "",
}) => {
  const [file, setFile] = useState(null);
  const [uploadedUrl, setUploadedUrl] = useState(initialImage || "");
  const [loading, setLoading] = useState(false);

  // Read env vars
  const s3 = new S3Client({
    region: import.meta.env.VITE_REGION,
    endpoint: import.meta.env.VITE_ENDPOINT,
    credentials: {
      accessKeyId: import.meta.env.VITE_AWS_ACCESS_KEY_ID,
      secretAccessKey: import.meta.env.VITE_AWS_SECRET_ACCESS_KEY,
    },
    forcePathStyle: true, // Important for DigitalOcean Spaces
  });

  const handleFileSelect = (selectedFile) => {
    if (!selectedFile) return;

    // Validate file type
    const validTypes = [
      "image/jpeg",
      "image/jpg",
      "image/png",
      "image/gif",
      "image/webp",
    ];
    if (!validTypes.includes(selectedFile.type)) {
      if (onUploadError)
        onUploadError(
          "Please select a valid image file (JPEG, PNG, GIF, WebP)"
        );
      return;
    }

    // Validate file size (5MB limit)
    if (selectedFile.size > 5 * 1024 * 1024) {
      if (onUploadError) onUploadError("Image must be smaller than 5MB");
      return;
    }

    setFile(selectedFile);

    // Create a preview URL
    const previewUrl = URL.createObjectURL(selectedFile);
    setUploadedUrl(previewUrl);

    // Notify parent that upload is starting
    if (onUploadStart) onUploadStart();

    // Start upload automatically when file is selected
    handleUpload(selectedFile);
  };

  const handleUpload = async (fileToUpload = file) => {
    if (!fileToUpload) return;

    setLoading(true);

    try {
      // Generate a unique filename
      const fileExtension = fileToUpload.name.split(".").pop();
      const uniqueName = `categories/${Date.now()}-${Math.random()
        .toString(36)
        .substring(2, 9)}.${fileExtension}`;

      // Create the command with the File object directly
      const command = new PutObjectCommand({
        Bucket: import.meta.env.VITE_BUCKET_NAME,
        Key: uniqueName,
        Body: fileToUpload, // Pass the File object directly
        ACL: "public-read",
        ContentType: fileToUpload.type,
      });

      // Execute the upload
      await s3.send(command);

      // Construct the public URL
      const endpoint = import.meta.env.VITE_ENDPOINT;
      const bucket = import.meta.env.VITE_BUCKET_NAME;
      const url = `${endpoint}/${bucket}/${uniqueName}`;

      setUploadedUrl(url);

      if (onUploadSuccess) {
        onUploadSuccess(url, fileToUpload);
      }
    } catch (err) {
      console.error("Upload error:", err);
      if (onUploadError) onUploadError("Upload failed: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`upload-to-space ${className}`}>
      <label className="cursor-pointer">
        <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300 transition-colors relative overflow-hidden">
          {uploadedUrl && uploadedUrl !== "/api/placeholder/40/40" ? (
            <img
              src={uploadedUrl}
              alt="Upload preview"
              className="w-full h-full object-cover rounded-full"
            />
          ) : (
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
                {loading ? "Uploading..." : "Upload Image"}
              </span>
            </div>
          )}
        </div>
        <input
          type="file"
          onChange={(e) => handleFileSelect(e.target.files[0])}
          className="hidden"
          accept="image/*"
          disabled={loading}
        />
      </label>

      {loading && (
        <div className="mt-2 w-full bg-gray-200 rounded-full h-1.5">
          <div
            className="bg-blue-500 h-1.5 rounded-full transition-all duration-300"
            style={{ width: "50%" }}
          ></div>
        </div>
      )}
    </div>
  );
};

export default UploadToSpace;
