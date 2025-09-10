import React from "react";
import { Save, FileText } from "lucide-react";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";
import UploadToSpace from "../../utils/uploadToSpace";
import useAboutUs from "../../hooks/useAboutUs"; // Adjust import path as needed

// Custom upload adapter class for CKEditor images
class MyUploadAdapter {
  constructor(loader) {
    this.loader = loader;
  }

  upload() {
    return this.loader.file.then(
      (file) =>
        new Promise((resolve, reject) => {
          console.log("Uploading file:", file.name);

          // Create a FileReader to read the file as data URL
          const reader = new FileReader();

          reader.onload = (e) => {
            // Return the actual image data URL so it displays immediately
            resolve({
              default: e.target.result, // This is the base64 data URL of the image
            });
          };

          reader.onerror = (e) => {
            reject(new Error("Failed to read file"));
          };

          // Read the file as data URL (base64)
          reader.readAsDataURL(file);
        })
    );
  }

  abort() {
    // Handle abort if needed
    if (this.reader) {
      this.reader.abort();
    }
  }
}

// Function to add the upload adapter to the editor
function MyCustomUploadAdapterPlugin(editor) {
  editor.plugins.get("FileRepository").createUploadAdapter = (loader) => {
    return new MyUploadAdapter(loader);
  };
}

const AboutUs = () => {
  const {
    // Data
    aboutData,
    data,

    // UI State
    uploadStatus,
    file,
    previewUrl,
    loading,
    error,

    // State setters
    setFile,
    setPreviewUrl,
    updateAboutData,

    // File upload handlers
    handleUploadSuccess,
    handleUploadError,
    handleUploadStart,

    // Actions
    handleSave,
    resetChanges,
    refreshData,

    // Utility
    clearError,
  } = useAboutUs();

  // CKEditor configuration
  const editorConfiguration = {
    toolbar: {
      items: [
        "heading",
        "|",
        "bold",
        "italic",
        "underline",
        "|",
        "fontSize",
        "fontColor",
        "fontBackgroundColor",
        "|",
        "alignment",
        "|",
        "numberedList",
        "bulletedList",
        "|",
        "outdent",
        "indent",
        "|",
        "link",
        "blockQuote",
        "imageUpload",
        "|",
        "undo",
        "redo",
      ],
      shouldNotGroupWhenFull: false,
    },
    heading: {
      options: [
        {
          model: "paragraph",
          title: "Paragraph",
          class: "ck-heading_paragraph",
        },
        {
          model: "heading1",
          view: "h1",
          title: "Heading 1",
          class: "ck-heading_heading1",
        },
        {
          model: "heading2",
          view: "h2",
          title: "Heading 2",
          class: "ck-heading_heading2",
        },
        {
          model: "heading3",
          view: "h3",
          title: "Heading 3",
          class: "ck-heading_heading3",
        },
      ],
    },
    fontSize: {
      options: ["tiny", "small", "default", "big", "huge"],
    },
    fontColor: {
      colors: [
        {
          color: "hsl(0, 0%, 0%)",
          label: "Black",
        },
        {
          color: "hsl(0, 0%, 30%)",
          label: "Dim grey",
        },
        {
          color: "hsl(0, 0%, 60%)",
          label: "Grey",
        },
        {
          color: "hsl(0, 0%, 90%)",
          label: "Light grey",
        },
        {
          color: "hsl(0, 0%, 100%)",
          label: "White",
          hasBorder: true,
        },
        {
          color: "hsl(0, 75%, 60%)",
          label: "Red",
        },
        {
          color: "hsl(30, 75%, 60%)",
          label: "Orange",
        },
        {
          color: "hsl(60, 75%, 60%)",
          label: "Yellow",
        },
        {
          color: "hsl(90, 75%, 60%)",
          label: "Light green",
        },
        {
          color: "hsl(120, 75%, 60%)",
          label: "Green",
        },
        {
          color: "hsl(150, 75%, 60%)",
          label: "Aquamarine",
        },
        {
          color: "hsl(180, 75%, 60%)",
          label: "Turquoise",
        },
        {
          color: "hsl(210, 75%, 60%)",
          label: "Light blue",
        },
        {
          color: "hsl(240, 75%, 60%)",
          label: "Blue",
        },
        {
          color: "hsl(270, 75%, 60%)",
          label: "Purple",
        },
      ],
    },
    placeholder:
      "Write about your company, mission, values, history, and what makes you unique...",
    list: {
      properties: {
        styles: true,
        startIndex: true,
        reversed: true,
      },
    },
    // Image upload configuration
    image: {
      toolbar: [
        "imageStyle:inline",
        "imageStyle:block",
        "imageStyle:side",
        "|",
        "toggleImageCaption",
        "imageTextAlternative",
      ],
      upload: {
        types: ["jpeg", "png", "gif", "bmp", "webp"],
      },
    },
    // Add the custom upload adapter plugin
    extraPlugins: [MyCustomUploadAdapterPlugin],
  };

  // Handle reset changes
  const handleReset = () => {
    resetChanges();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Add custom CSS for CKEditor styling */}
      <style jsx global>{`
        .ck-editor__editable {
          min-height: 300px !important;
          padding: 16px 20px !important;
          font-size: 15px !important;
          line-height: 1.6 !important;
          border-radius: 6px !important;
        }

        .ck-editor__editable:focus {
          border-color: #ef4444 !important;
          box-shadow: 0 0 0 2px rgba(239, 68, 68, 0.2) !important;
        }

        .ck-toolbar {
          border-radius: 6px 6px 0 0 !important;
          padding: 10px 16px !important;
          background: #f9fafb !important;
          border-bottom: 1px solid #e5e7eb !important;
          flex-wrap: wrap !important;
        }

        .ck-button {
          border-radius: 4px !important;
          margin: 1px !important;
        }

        .ck-button:hover {
          background: #e5e7eb !important;
        }

        .ck-button.ck-on {
          background: #ef4444 !important;
          color: white !important;
        }

        .ck-dropdown__button:hover {
          background: #e5e7eb !important;
        }

        .ck-content h1 {
          font-size: 1.75em !important;
          font-weight: 600 !important;
          margin: 20px 0 12px 0 !important;
          color: #111827 !important;
        }

        .ck-content h2 {
          font-size: 1.5em !important;
          font-weight: 600 !important;
          margin: 18px 0 10px 0 !important;
          color: #111827 !important;
        }

        .ck-content h3 {
          font-size: 1.25em !important;
          font-weight: 600 !important;
          margin: 16px 0 8px 0 !important;
          color: #111827 !important;
        }

        .ck-content p {
          margin: 10px 0 !important;
          line-height: 1.7 !important;
        }

        .ck-content ul,
        .ck-content ol {
          padding-left: 30px !important;
          margin: 15px 0 !important;
        }

        .ck-content li {
          margin-bottom: 6px !important;
          line-height: 1.6 !important;
        }

        .ck-content a {
          color: #ef4444 !important;
          text-decoration: underline !important;
        }

        .ck-content blockquote {
          border-left: 4px solid #ef4444 !important;
          padding-left: 20px !important;
          margin: 20px 0 !important;
          font-style: italic !important;
          color: #6b7280 !important;
        }

        /* Hide the toolbar grouping button */
        .ck-toolbar__grouped-dropdown {
          display: none !important;
        }

        .ck-toolbar {
          overflow: visible !important;
          white-space: normal !important;
        }

        .ck-toolbar .ck-toolbar__items {
          flex-wrap: wrap !important;
          overflow: visible !important;
        }
      `}</style>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">About Us</h1>
          <p className="text-gray-600">
            Manage your company information and description
          </p>
        </div>

        {/* Status Messages */}
        {uploadStatus && (
          <div
            className={`mb-6 p-4 rounded-lg text-sm ${
              uploadStatus.includes("success")
                ? "bg-green-50 text-green-700 border border-green-200"
                : uploadStatus.includes("Error") ||
                  uploadStatus.includes("error") ||
                  uploadStatus.includes("must be") ||
                  uploadStatus.includes("Please select")
                ? "bg-red-50 text-red-700 border border-red-200"
                : "bg-blue-50 text-blue-700 border border-blue-200"
            }`}
          >
            {uploadStatus}
          </div>
        )}

        {/* Error Messages */}
        {error && (
          <div className="mb-6 p-4 rounded-lg text-sm bg-red-50 text-red-700 border border-red-200">
            {error}
          </div>
        )}

        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 space-y-8">
            {/* Image Upload Section */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Company Image
              </label>

              <div className="flex flex-col items-center space-y-4 border hover:border-2 rounded-2xl border-red-500 border-dashed">
                <div className="flex justify-center items-center mt-5">
                  <UploadToSpace
                    onUploadSuccess={handleUploadSuccess}
                    onUploadError={handleUploadError}
                    onUploadStart={handleUploadStart}
                    initialImage={aboutData.imageKey}
                    file={file}
                    setFile={setFile}
                    previewUrl={previewUrl}
                    setPreviewUrl={setPreviewUrl}
                    fileTypeRestriction="image"
                    maxFileSize={5 * 1024 * 1024} // 5MB limit
                    className="scale-100"
                  />
                </div>

                <div className="text-center mb-5">
                  <p className="text-sm text-gray-600">
                    Click the image area to upload a company image
                  </p>
                </div>
              </div>
            </div>

            {/* Description Section */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Company Description
              </label>
              <div className="border border-gray-300 rounded-lg overflow-hidden">
                <CKEditor
                  editor={ClassicEditor}
                  data={aboutData.description}
                  onChange={(event, editor) => {
                    const data = editor.getData();
                    updateAboutData("description", data);
                  }}
                  config={editorConfiguration}
                />
              </div>
              <p className="text-sm text-gray-500 mt-2">
                Use the rich text editor to format your company description with
                headings, lists, links, and images.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-gray-200">
              <button
                onClick={handleSave}
                disabled={loading || !aboutData.description.trim()}
                className="flex items-center justify-center px-6 py-3 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Save className="w-5 h-5 mr-2" />
                {loading ? "Saving..." : "Save About Us"}
              </button>

              <button
                onClick={handleReset}
                disabled={loading}
                className="flex items-center justify-center px-6 py-3 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <FileText className="w-5 h-5 mr-2" />
                Reset Changes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
