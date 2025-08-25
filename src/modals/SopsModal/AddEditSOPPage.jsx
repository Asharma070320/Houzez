import React, { useState, useEffect } from "react";
import { ArrowLeft, Save, X } from "lucide-react";
// Import CKEditor
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';

const AddEditSOPPage = ({
  onBack,
  onSave,
  editingWMS,
  modalData,
  updateModalData,
  categoriesOptions,
  availableSubCategories,
  activitiesOptions,
  checklistsOptions,
  docTypeOptions,
  statusOptions,
  loading,
}) => {
  // Validation state
  const [touchedFields, setTouchedFields] = useState({});
  const [showAllErrors, setShowAllErrors] = useState(false);

  // Enhanced CKEditor configuration
  const editorConfiguration = {
    toolbar: {
      items: [
        'heading',
        '|',
        'bold',
        'italic',
        'underline',
        '|',
        'fontSize',
        'fontColor',
        'fontBackgroundColor',
        '|',
        'alignment',
        '|',
        'numberedList',
        'bulletedList',
        '|',
        'outdent',
        'indent',
        '|',
        'link',
        'blockQuote',
        // 'insertTable',
        '|',
        'undo',
        'redo',
           '|',        'imageUpload',        'imageInsert',  
      ],
      shouldNotGroupWhenFull: false // Changed to false to prevent grouping
    },
    heading: {
      options: [
        { model: 'paragraph', title: 'Paragraph', class: 'ck-heading_paragraph' },
        { model: 'heading1', view: 'h1', title: 'Heading 1', class: 'ck-heading_heading1' },
        { model: 'heading2', view: 'h2', title: 'Heading 2', class: 'ck-heading_heading2' },
        { model: 'heading3', view: 'h3', title: 'Heading 3', class: 'ck-heading_heading3' }
      ]
    },
    fontSize: {
      options: [
        'tiny',
        'small',
        'default',
        'big',
        'huge'
      ]
    },
    fontColor: {
      colors: [
        {
          color: 'hsl(0, 0%, 0%)',
          label: 'Black'
        },
        {
          color: 'hsl(0, 0%, 30%)',
          label: 'Dim grey'
        },
        {
          color: 'hsl(0, 0%, 60%)',
          label: 'Grey'
        },
        {
          color: 'hsl(0, 0%, 90%)',
          label: 'Light grey'
        },
        {
          color: 'hsl(0, 0%, 100%)',
          label: 'White',
          hasBorder: true
        },
        {
          color: 'hsl(0, 75%, 60%)',
          label: 'Red'
        },
        {
          color: 'hsl(30, 75%, 60%)',
          label: 'Orange'
        },
        {
          color: 'hsl(60, 75%, 60%)',
          label: 'Yellow'
        },
        {
          color: 'hsl(90, 75%, 60%)',
          label: 'Light green'
        },
        {
          color: 'hsl(120, 75%, 60%)',
          label: 'Green'
        },
        {
          color: 'hsl(150, 75%, 60%)',
          label: 'Aquamarine'
        },
        {
          color: 'hsl(180, 75%, 60%)',
          label: 'Turquoise'
        },
        {
          color: 'hsl(210, 75%, 60%)',
          label: 'Light blue'
        },
        {
          color: 'hsl(240, 75%, 60%)',
          label: 'Blue'
        },
        {
          color: 'hsl(270, 75%, 60%)',
          label: 'Purple'
        }
      ]
    },
    table: {
      contentToolbar: [
        'tableColumn',
        'tableRow',
        'mergeTableCells',
        'tableCellProperties',
        'tableProperties'
      ]
    },
    link: {
      decorators: {
        openInNewTab: {
          mode: 'manual',
          label: 'Open in a new tab',
          attributes: {
            target: '_blank',
            rel: 'noopener noreferrer'
          }
        }
      }
    },
    placeholder: 'Start typing here...',
    // Enhanced list properties
    list: {
      properties: {
        styles: true,
        startIndex: true,
        reversed: true
      }
    }
  };

  // Simplified configuration for resource fields
  const simpleEditorConfiguration = {
    toolbar: {
      items: [
        'bold',
        'italic',
        '|',
        'numberedList',
        'bulletedList',
        '|',
        'outdent',
        'indent',
        '|',
        'undo',
        'redo'
      ],
      shouldNotGroupWhenFull: false // Changed to false to prevent grouping
    },
    placeholder: 'Enter information...',
    list: {
      properties: {
        styles: true,
        startIndex: true,
        reversed: true
      }
    }
  };

  // Field validations
  const isDocTypeValid = modalData.docType !== "";
  const isCategoryValid = modalData.categoryId !== "";
  const isSubcategoryValid = modalData.subcategoryId !== "";
  const isActivityValid = modalData.activityId !== "";
  const isActivityTitleValid = modalData.activityTitle?.trim() !== "";
  const isDescriptionValid = modalData.description?.trim() !== "";
  const isRevisionNoValid = modalData.revisionNo?.trim() !== "";
  const isStatusValid = modalData.status !== "";
  const isSequenceValid = modalData.sequence?.trim() !== "";
  const isEquipmentValid = modalData.equipmentUsed?.trim() !== "";
  const isMaterialsValid = modalData.materialUsed?.trim() !== "";
  const isManpowerValid = modalData.manPowerUsed?.trim() !== "";
  const isQAMeasuresValid = modalData.qaMeasures?.trim() !== "";
  const isSafetyMeasuresValid = modalData.safetyMeasures?.trim() !== "";
  const isReferenceValid = modalData.reference?.trim() !== "";
  const isEmergencyProcedureValid = modalData.emergencyProcedure?.trim() !== "";
  const isVideoLinkValid = modalData.videoLink?.trim() !== "";

  // Check if form is valid
  const isFormValid =
    isDocTypeValid &&
    isCategoryValid &&
    isSubcategoryValid &&
    isActivityValid &&
    isActivityTitleValid &&
    isDescriptionValid &&
    isRevisionNoValid &&
    isStatusValid &&
    isSequenceValid &&
    isEquipmentValid &&
    isMaterialsValid &&
    isManpowerValid &&
    isQAMeasuresValid &&
    isSafetyMeasuresValid &&
    isReferenceValid &&
    isEmergencyProcedureValid &&
    isVideoLinkValid;

  // Handle field blur (mark as touched)
  const handleBlur = (fieldName) => {
    setTouchedFields((prev) => ({ ...prev, [fieldName]: true }));
  };

  // Handle save with validation
  const handleSaveWithValidation = () => {
    if (!isFormValid) {
      setShowAllErrors(true);
      return;
    }
    onSave();
  };

  // Check if a field should show error
  const shouldShowError = (fieldName) => {
    return showAllErrors || touchedFields[fieldName];
  };

  // Handle checklist selection
  const handleChecklistChange = (checklistId) => {
    const currentChecklists = modalData.checklistIds || [];
    const isSelected = currentChecklists.includes(checklistId);

    const newChecklists = isSelected
      ? currentChecklists.filter((id) => id !== checklistId)
      : [...currentChecklists, checklistId];

    updateModalData("checklistIds", newChecklists);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Add custom CSS for CKEditor styling */}
      <style jsx global>{`
        .ck-editor__editable {
          min-height: 120px !important;
          padding: 12px 16px !important;
          font-size: 14px !important;
          line-height: 1.5 !important;
          border-radius: 6px !important;
        }
        
        .ck-editor__editable:focus {
          border-color: #ef4444 !important;
          box-shadow: 0 0 0 2px rgba(239, 68, 68, 0.2) !important;
        }
        
        .ck-toolbar {
          border-radius: 6px 6px 0 0 !important;
          padding: 8px 12px !important;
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
        
        .ck-list-bogus-paragraph {
          display: none !important;
        }
        
        .ck-editor__editable ol {
          padding-left: 20px !important;
        }
        
        .ck-editor__editable ul {
          padding-left: 20px !important;
        }
        
        .ck-editor__editable ol li {
          list-style-type: decimal !important;
          margin-bottom: 4px !important;
        }
        
        .ck-editor__editable ul li {
          list-style-type: disc !important;
          margin-bottom: 4px !important;
        }
        
        .ck-editor__editable li::marker {
          color: #374151 !important;
          font-weight: 500 !important;
        }
        
        .ck-content blockquote {
          border-left: 4px solid #ef4444 !important;
          padding-left: 16px !important;
          margin: 16px 0 !important;
          font-style: italic !important;
          color: #6b7280 !important;
        }
        
        .ck-content table {
          border-collapse: collapse !important;
          width: 100% !important;
          margin: 16px 0 !important;
        }
        
        .ck-content table td, .ck-content table th {
          border: 1px solid #d1d5db !important;
          padding: 8px 12px !important;
        }
        
        .ck-content table th {
          background: #f3f4f6 !important;
          font-weight: 600 !important;
        }
        
        .ck-content h1 {
          font-size: 1.5em !important;
          font-weight: 600 !important;
          margin: 16px 0 8px 0 !important;
          color: #111827 !important;
        }
        
        .ck-content h2 {
          font-size: 1.25em !important;
          font-weight: 600 !important;
          margin: 14px 0 6px 0 !important;
          color: #111827 !important;
        }
        
        .ck-content h3 {
          font-size: 1.1em !important;
          font-weight: 600 !important;
          margin: 12px 0 4px 0 !important;
          color: #111827 !important;
        }
        
        .ck-content p {
          margin: 8px 0 !important;
        }
        
        .ck-content a {
          color: #ef4444 !important;
          text-decoration: underline !important;
        }
        
        .ck-content a:hover {
          color: #dc2626 !important;
        }
        
        /* Fix for numbered and bulleted list visibility and editing */
        .ck-content .ck-list-bogus-paragraph {
          display: block !important;
          margin: 0 !important;
          padding: 0 !important;
        }
        
        .ck-content ol,
        .ck-content ul {
          padding-left: 30px !important;
          margin: 12px 0 !important;
        }
        
        .ck-content ol > li,
        .ck-content ul > li {
          display: list-item !important;
          margin-bottom: 4px !important;
          padding-left: 8px !important;
          line-height: 1.6 !important;
          color: #374151 !important;
          position: relative !important;
        }
        
        .ck-content ol > li {
          list-style: decimal !important;
        }
        
        .ck-content ul > li {
          list-style: disc !important;
        }
        
        .ck-content li::marker {
          color: #374151 !important;
          font-weight: 600 !important;
        }
        
        /* Ensure text is visible and editable in lists */
        .ck-content li p,
        .ck-content li span,
        .ck-content li {
          color: #374151 !important;
          background: transparent !important;
          visibility: visible !important;
          opacity: 1 !important;
        }
        
        /* Fix for nested lists */
        .ck-content ol ol,
        .ck-content ul ul,
        .ck-content ol ul,
        .ck-content ul ol {
          margin-top: 4px !important;
          margin-bottom: 4px !important;
          padding-left: 25px !important;
        }
        
        /* Enhanced error styling */
        .ck-editor__editable.ck-error {
          border-color: #ef4444 !important;
          box-shadow: 0 0 0 2px rgba(239, 68, 68, 0.2) !important;
        }

        /* Hide the toolbar grouping button (3 dots) */
        .ck-toolbar__grouped-dropdown {
          display: none !important;
        }

        /* Ensure toolbar items are always visible */
        .ck-toolbar {
          overflow: visible !important;
          white-space: normal !important;
        }

        .ck-toolbar .ck-toolbar__items {
          flex-wrap: wrap !important;
          overflow: visible !important;
        }
      `}</style>
      
      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 py-4 sm:py-6 lg:py-8">
        <div className="bg-white rounded-lg shadow-sm">
          {/* Header with Navigation - Responsive */}
          <div className="bg-white ">
            <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8">
              <div className="flex items-center justify-between h-14 sm:h-16">
                <div className="flex items-center space-x-2 sm:space-x-4 min-w-0 flex-1">
                  <button
                    onClick={onBack}
                    className="flex items-center justify-center w-8 h-8 sm:w-auto sm:h-auto text-gray-600 hover:text-gray-900 transition-colors"
                  >
                    <ArrowLeft className="w-5 h-5 sm:w-6 sm:h-6" />
                    <span className="hidden sm:inline-block sm:ml-2 font-medium">
                      Back
                    </span>
                  </button>
                  <div className="h-4 sm:h-6 border-l border-gray-300"></div>
                  <h1 className="text-lg sm:text-xl font-semibold text-red-500 truncate">
                    {editingWMS ? "Edit Work" : "Add New Work"}
                  </h1>
                </div>
              </div>
            </div>
          </div>
          <div className="p-4 sm:p-6 lg:p-8">
            {/* Basic Information Section */}
            <div className="mb-6 sm:mb-8">
              <h2 className="text-base sm:text-lg font-medium text-gray-900 mb-3 sm:mb-4 pb-2 border-b border-gray-200">
                Basic Information
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
                {/* Document Type */}
                <div className="sm:col-span-2 xl:col-span-1">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Document Type *
                  </label>
                  <select
                    value={modalData.docType || ""}
                    onChange={(e) => updateModalData("docType", e.target.value)}
                    onBlur={() => handleBlur("docType")}
                    className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 border rounded-md text-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base ${
                      shouldShowError("docType") && !isDocTypeValid
                        ? "border-red-500"
                        : "border-gray-300"
                    }`}
                  >
                    <option value="">Select Document Type</option>
                    {docTypeOptions?.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  {shouldShowError("docType") && !isDocTypeValid && (
                    <p className="text-red-500 text-xs mt-1">
                      Document type is required
                    </p>
                  )}
                </div>

                {/* WMS ID */}
                <div className="sm:col-span-2 xl:col-span-1">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    WMS ID
                  </label>
                  <input
                    type="text"
                    value={modalData.wmsId || ""}
                    readOnly
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border border-gray-300 rounded-md text-gray-700 bg-gray-50 cursor-not-allowed text-sm sm:text-base"
                    placeholder="Auto-generated"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    This ID is auto-generated and cannot be modified
                  </p>
                </div>

                {/* Revision No */}
                <div className="sm:col-span-2 xl:col-span-1">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Revision No. *
                  </label>
                  <input
                    type="text"
                    value={modalData.revisionNo || ""}
                    onChange={(e) =>
                      updateModalData("revisionNo", e.target.value)
                    }
                    onBlur={() => handleBlur("revisionNo")}
                    className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 border rounded-md text-gray-700 placeholder-gray-500 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base ${
                      shouldShowError("revisionNo") && !isRevisionNoValid
                        ? "border-red-500"
                        : "border-gray-300"
                    }`}
                    placeholder="Rev-0"
                  />
                  {shouldShowError("revisionNo") && !isRevisionNoValid && (
                    <p className="text-red-500 text-xs mt-1">
                      Revision number is required
                    </p>
                  )}
                </div>

                {/* Status */}
                <div className="sm:col-span-2 xl:col-span-1">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Status *
                  </label>
                  <select
                    value={modalData.status || ""}
                    onChange={(e) => updateModalData("status", e.target.value)}
                    onBlur={() => handleBlur("status")}
                    className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 border rounded-md text-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base ${
                      shouldShowError("status") && !isStatusValid
                        ? "border-red-500"
                        : "border-gray-300"
                    }`}
                  >
                    <option value="">Select Status</option>
                    {statusOptions?.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  {shouldShowError("status") && !isStatusValid && (
                    <p className="text-red-500 text-xs mt-1">
                      Status is required
                    </p>
                  )}
                </div>

                {/* Category Selection */}
                <div className="sm:col-span-2 xl:col-span-1">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Category *
                  </label>
                  <select
                    value={modalData.categoryId || ""}
                    onChange={(e) =>
                      updateModalData("categoryId", e.target.value)
                    }
                    onBlur={() => handleBlur("categoryId")}
                    className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 border rounded-md text-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base ${
                      shouldShowError("categoryId") && !isCategoryValid
                        ? "border-red-500"
                        : "border-gray-300"
                    }`}
                  >
                    <option value="">Select Category</option>
                    {categoriesOptions?.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                  {shouldShowError("categoryId") && !isCategoryValid && (
                    <p className="text-red-500 text-xs mt-1">
                      Category is required
                    </p>
                  )}
                </div>

                {/* Subcategory Selection */}
                <div className="sm:col-span-2 xl:col-span-1">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Subcategory *
                  </label>
                  <select
                    value={modalData.subcategoryId || ""}
                    onChange={(e) =>
                      updateModalData("subcategoryId", e.target.value)
                    }
                    onBlur={() => handleBlur("subcategoryId")}
                    className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 border rounded-md text-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base ${
                      shouldShowError("subcategoryId") && !isSubcategoryValid
                        ? "border-red-500"
                        : "border-gray-300"
                    }`}
                    disabled={!modalData.categoryId}
                  >
                    <option value="">Select Subcategory</option>
                    {availableSubCategories?.map((subCategory) => (
                      <option key={subCategory.id} value={subCategory.id}>
                        {subCategory.name}
                      </option>
                    ))}
                  </select>
                  {shouldShowError("subcategoryId") && !isSubcategoryValid && (
                    <p className="text-red-500 text-xs mt-1">
                      Subcategory is required
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Activity Information Section */}
            <div className="mb-6 sm:mb-8">
              <h2 className="text-base sm:text-lg font-medium text-gray-900 mb-3 sm:mb-4 pb-2 border-b border-gray-200">
                Activity Information
              </h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                {/* Activity Selection */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Activity *
                  </label>
                  <select
                    value={modalData.activityId || ""}
                    onChange={(e) =>
                      updateModalData("activityId", e.target.value)
                    }
                    onBlur={() => handleBlur("activityId")}
                    className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 border rounded-md text-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base ${
                      shouldShowError("activityId") && !isActivityValid
                        ? "border-red-500"
                        : "border-gray-300"
                    }`}
                  >
                    <option value="">Select Activity</option>
                    {activitiesOptions?.map((activity) => (
                      <option key={activity._id} value={activity._id}>
                        {activity.activityName}
                      </option>
                    ))}
                  </select>
                  {shouldShowError("activityId") && !isActivityValid && (
                    <p className="text-red-500 text-xs mt-1">
                      Activity is required
                    </p>
                  )}
                </div>

                {/* Activity Title */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Work Activity Title *
                  </label>
                  <input
                    type="text"
                    value={modalData.activityTitle || ""}
                    onChange={(e) =>
                      updateModalData("activityTitle", e.target.value)
                    }
                    onBlur={() => handleBlur("activityTitle")}
                    className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 border rounded-md text-gray-700 placeholder-gray-500 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base ${
                      shouldShowError("activityTitle") && !isActivityTitleValid
                        ? "border-red-500"
                        : "border-gray-300"
                    }`}
                    placeholder="Enter activity title"
                  />
                  {shouldShowError("activityTitle") &&
                    !isActivityTitleValid && (
                      <p className="text-red-500 text-xs mt-1">
                        Activity title is required
                      </p>
                    )}
                </div>

                {/* Video Link */}
                <div className="lg:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Video Link *
                  </label>
                  <input
                    type="url"
                    value={modalData.videoLink || ""}
                    onChange={(e) =>
                      updateModalData("videoLink", e.target.value)
                    }
                    onBlur={() => handleBlur("videoLink")}
                    className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 border rounded-md text-gray-700 placeholder-gray-500 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base ${
                      shouldShowError("videoLink") && !isVideoLinkValid
                        ? "border-red-500"
                        : "border-gray-300"
                    }`}
                    placeholder="https://example.com/video"
                  />
                  {shouldShowError("videoLink") && !isVideoLinkValid && (
                    <p className="text-red-500 text-xs mt-1">
                      Video link is required
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Work Details Section */}
            <div className="mb-6 sm:mb-8">
              <h2 className="text-base sm:text-lg font-medium text-gray-900 mb-3 sm:mb-4 pb-2 border-b border-gray-200">
                Work Details
              </h2>
              <div className="space-y-4 sm:space-y-6">
                {/* Description of Work */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description of Work *
                  </label>
                  <div className={`border rounded-lg overflow-hidden ${shouldShowError("description") && !isDescriptionValid ? "border-red-500" : "border-gray-300"}`}>
                    <CKEditor
                      editor={ClassicEditor}
                      data={modalData.description || ""}
                      onChange={(event, editor) => {
                        const data = editor.getData();
                        updateModalData("description", data);
                      }}
                      onBlur={() => handleBlur("description")}
                      config={editorConfiguration}
                    />
                  </div>
                  {shouldShowError("description") && !isDescriptionValid && (
                    <p className="text-red-500 text-xs mt-1">
                      Description is required
                    </p>
                  )}
                </div>

                {/* Sequence of Work */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Sequence of Work (Step by Step) *
                  </label>
                  <div className={`border rounded-lg overflow-hidden ${shouldShowError("sequence") && !isSequenceValid ? "border-red-500" : "border-gray-300"}`}>
                    <CKEditor
                      editor={ClassicEditor}
                      data={modalData.sequence || ""}
                      onChange={(event, editor) => {
                        const data = editor.getData();
                        updateModalData("sequence", data);
                      }}
                      onBlur={() => handleBlur("sequence")}
                      config={editorConfiguration}
                    />
                  </div>
                  {shouldShowError("sequence") && !isSequenceValid && (
                    <p className="text-red-500 text-xs mt-1">
                      Sequence of work is required
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Resources Section - Changed to vertical layout */}
            <div className="mb-6 sm:mb-8">
              <h2 className="text-base sm:text-lg font-medium text-gray-900 mb-3 sm:mb-4 pb-2 border-b border-gray-200">
                Resources Required
              </h2>
              <div className="space-y-4 sm:space-y-6">
                {/* Plant & Equipment Used */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Plant & Equipment Used *
                  </label>
                  <div className={`border rounded-lg overflow-hidden ${shouldShowError("equipmentUsed") && !isEquipmentValid ? "border-red-500" : "border-gray-300"}`}>
                    <CKEditor
                      editor={ClassicEditor}
                      data={modalData.equipmentUsed || ""}
                      onChange={(event, editor) => {
                        const data = editor.getData();
                        updateModalData("equipmentUsed", data);
                      }}
                      onBlur={() => handleBlur("equipmentUsed")}
                      config={editorConfiguration}
                    />
                  </div>
                  {shouldShowError("equipmentUsed") && !isEquipmentValid && (
                    <p className="text-red-500 text-xs mt-1">
                      Plant & equipment information is required
                    </p>
                  )}
                </div>

                {/* Materials Used */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Materials Used *
                  </label>
                  <div className={`border rounded-lg overflow-hidden ${shouldShowError("materialUsed") && !isMaterialsValid ? "border-red-500" : "border-gray-300"}`}>
                    <CKEditor
                      editor={ClassicEditor}
                      data={modalData.materialUsed || ""}
                      onChange={(event, editor) => {
                        const data = editor.getData();
                        updateModalData("materialUsed", data);
                      }}
                      onBlur={() => handleBlur("materialUsed")}
                      config={editorConfiguration}
                    />
                  </div>
                  {shouldShowError("materialUsed") && !isMaterialsValid && (
                    <p className="text-red-500 text-xs mt-1">
                      Materials information is required
                    </p>
                  )}
                </div>

                {/* Manpower Required */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Manpower Required *
                  </label>
                  <div className={`border rounded-lg overflow-hidden ${shouldShowError("manPowerUsed") && !isManpowerValid ? "border-red-500" : "border-gray-300"}`}>
                    <CKEditor
                      editor={ClassicEditor}
                      data={modalData.manPowerUsed || ""}
                      onChange={(event, editor) => {
                        const data = editor.getData();
                        updateModalData("manPowerUsed", data);
                      }}
                      onBlur={() => handleBlur("manPowerUsed")}
                      config={editorConfiguration}
                    />
                  </div>
                  {shouldShowError("manPowerUsed") && !isManpowerValid && (
                    <p className="text-red-500 text-xs mt-1">
                      Manpower information is required
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Quality & Safety Section - Changed to vertical layout */}
            <div className="mb-6 sm:mb-8">
              <h2 className="text-base sm:text-lg font-medium text-gray-900 mb-3 sm:mb-4 pb-2 border-b border-gray-200">
                Quality & Safety Measures
              </h2>
              <div className="space-y-4 sm:space-y-6">
                {/* Quality Control Measures */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Quality Control Measures *
                  </label>
                  <div className={`border rounded-lg overflow-hidden ${shouldShowError("qaMeasures") && !isQAMeasuresValid ? "border-red-500" : "border-gray-300"}`}>
                    <CKEditor
                      editor={ClassicEditor}
                      data={modalData.qaMeasures || ""}
                      onChange={(event, editor) => {
                        const data = editor.getData();
                        updateModalData("qaMeasures", data);
                      }}
                      onBlur={() => handleBlur("qaMeasures")}
                      config={editorConfiguration}
                    />
                  </div>
                  {shouldShowError("qaMeasures") && !isQAMeasuresValid && (
                    <p className="text-red-500 text-xs mt-1">
                      Quality control measures are required
                    </p>
                  )}
                </div>

                {/* Safety & Risk Assessment */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Safety & Risk Assessment *
                  </label>
                  <div className={`border rounded-lg overflow-hidden ${shouldShowError("safetyMeasures") && !isSafetyMeasuresValid ? "border-red-500" : "border-gray-300"}`}>
                    <CKEditor
                      editor={ClassicEditor}
                      data={modalData.safetyMeasures || ""}
                      onChange={(event, editor) => {
                        const data = editor.getData();
                        updateModalData("safetyMeasures", data);
                      }}
                      onBlur={() => handleBlur("safetyMeasures")}
                      config={editorConfiguration}
                    />
                  </div>
                  {shouldShowError("safetyMeasures") &&
                    !isSafetyMeasuresValid && (
                      <p className="text-red-500 text-xs mt-1">
                        Safety measures are required
                      </p>
                    )}
                </div>
              </div>
            </div>

            {/* Additional Information Section */}
            <div className="mb-6 sm:mb-8">
              <h2 className="text-base sm:text-lg font-medium text-gray-900 mb-3 sm:mb-4 pb-2 border-b border-gray-200">
                Additional Information
              </h2>
              <div className="space-y-4 sm:space-y-6">
                {/* References */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    References (Standards / Drawings / SOPs) *
                  </label>
                  <div className={`border rounded-lg overflow-hidden ${shouldShowError("reference") && !isReferenceValid ? "border-red-500" : "border-gray-300"}`}>
                    <CKEditor
                      editor={ClassicEditor}
                      data={modalData.reference || ""}
                      onChange={(event, editor) => {
                        const data = editor.getData();
                        updateModalData("reference", data);
                      }}
                      onBlur={() => handleBlur("reference")}
                      config={simpleEditorConfiguration}
                    />
                  </div>
                  {shouldShowError("reference") && !isReferenceValid && (
                    <p className="text-red-500 text-xs mt-1">
                      References are required
                    </p>
                  )}
                </div>

                {/* Emergency Procedures */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Emergency Procedures *
                  </label>
                  <div className={`border rounded-lg overflow-hidden ${shouldShowError("emergencyProcedure") && !isEmergencyProcedureValid ? "border-red-500" : "border-gray-300"}`}>
                    <CKEditor
                      editor={ClassicEditor}
                      data={modalData.emergencyProcedure || ""}
                      onChange={(event, editor) => {
                        const data = editor.getData();
                        updateModalData("emergencyProcedure", data);
                      }}
                      onBlur={() => handleBlur("emergencyProcedure")}
                      config={editorConfiguration}
                    />
                  </div>
                  {shouldShowError("emergencyProcedure") &&
                    !isEmergencyProcedureValid && (
                      <p className="text-red-500 text-xs mt-1">
                        Emergency procedures are required
                      </p>
                    )}
                </div>

                {/* Attach Checklist */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Attach Checklist
                  </label>
                  <div className="bg-gray-50 border border-gray-300 rounded-lg p-3 sm:p-4 max-h-40 sm:max-h-48 overflow-y-auto">
                    {checklistsOptions?.length > 0 ? (
                      checklistsOptions.map((checklist) => (
                        <label
                          key={checklist.id}
                          className="flex items-start sm:items-center mb-2 sm:mb-3 cursor-pointer hover:bg-white p-2 rounded transition-colors"
                        >
                          <input
                            type="checkbox"
                            checked={
                              modalData.checklistIds?.includes(checklist.id) ||
                              false
                            }
                            onChange={() => handleChecklistChange(checklist.id)}
                            className="mt-0.5 sm:mt-0 mr-3 h-4 w-4 text-red-500 focus:ring-red-500 border-gray-300 rounded flex-shrink-0"
                          />
                          <span className="text-sm text-gray-700 leading-5">
                            {checklist.name}
                          </span>
                        </label>
                      ))
                    ) : (
                      <p className="text-sm text-gray-500 text-center py-4">
                        No checklists available
                      </p>
                    )}
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    Select multiple checklists from the available options
                  </p>
                </div>
              </div>
            </div>

            {/* Form Actions - Bottom Save */}
            <div className="border-t border-gray-200 pt-4 sm:pt-6">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end space-y-3 sm:space-y-0 sm:space-x-4">
                <button
                  onClick={onBack}
                  className="w-full sm:w-auto px-4 sm:px-6 py-2.5 sm:py-3 text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition-colors font-medium text-sm sm:text-base order-2 sm:order-1"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveWithValidation}
                  disabled={loading}
                  className="w-full sm:w-auto flex items-center justify-center space-x-2 px-6 sm:px-8 py-2.5 sm:py-3 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base order-1 sm:order-2"
                >
                  <Save className="w-4 h-4" />
                  <span className="hidden sm:inline">
                    {loading ? "Saving..." : "Save Work Method Statement"}
                  </span>
                  <span className="sm:hidden">
                    {loading ? "Saving..." : "Save"}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddEditSOPPage;