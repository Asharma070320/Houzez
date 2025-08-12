import { useEffect, useState } from "react";
import {
  DndContext,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
  arrayMove,
} from "@dnd-kit/sortable";
import { ErrorMessage, Field, Form, Formik } from "formik";
import * as Yup from "yup";
import FieldPalette from "./Components/Builder/FieldPalette";
import FormCanvas from "./Components/Builder/FormCanvas";
import SortableField from "./Components/Builder/SortableField";
import { IoIosAddCircleOutline } from "react-icons/io";
import { Eye, Code, Save, Plus, X, Info } from "lucide-react";
import axios from "axios";
import { useNavigate } from "react-router";
import { ROUTES } from "../../constants/routes";
import toast, { ToastBar, Toaster } from "react-hot-toast";
import { authApi } from "../../api/axiosConfig";
export default function FormBuilderPage() {
  const [canvasFields, setCanvasFields] = useState([]);
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [formTitle, setFormTitle] = useState("Contact Form");
  const [formDescription, setFormDescription] = useState(
    "Please fill out all required fields below."
  );
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [categories, setCategories] = useState([]);
  const [subCategories, setSubCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedSubCategory, setSelectedSubCategory] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();
  const handleDragEnd = (event) => {
    const { active, over } = event;

    if (!over) return;

    if (
      active.data.current &&
      active.data.current.fromPalette &&
      over.id === "canvas"
    ) {
      const newField = {
        ...active.data.current,
        uniqueId: Date.now(),
      };
      setCanvasFields((prev) => [...prev, newField]);
    } else if (active.id !== over.id) {
      setCanvasFields((items) => {
        const oldIndex = items.findIndex((f) => f.uniqueId === active.id);
        const newIndex = items.findIndex((f) => f.uniqueId === over.id);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };

  const mouseSensor = useSensor(MouseSensor, {
    activationConstraint: {
      distance: 5,
    },
  });
  const touchSensor = useSensor(TouchSensor, {
    activationConstraint: {
      delay: 150,
      tolerance: 5,
    },
  });

  const sensors = useSensors(mouseSensor, touchSensor);

  const updateElementProperty = (elementId, property, value) => {
    setCanvasFields((prev) =>
      prev.map((el) =>
        el.uniqueId === elementId ? { ...el, [property]: value } : el
      )
    );
  };

  const updateOptionValue = (elementId, optionIndex, newValue) => {
    setCanvasFields((prev) =>
      prev.map((el) => {
        if (el.uniqueId === elementId) {
          const updatedOptions = [...(el.options || [])];
          updatedOptions[optionIndex] = newValue;
          return { ...el, options: updatedOptions };
        }
        return el;
      })
    );
  };

  const initialValues = canvasFields.reduce((acc, field) => {
    const key = `placeholder_${field.uniqueId}`;
    const nameKey = `name_${field.uniqueId}`;

    if (field.type === "checkbox") {
      acc[key] = []; // store selected checkboxes
    } else {
      acc[key] = "";
    }
    acc[nameKey] = field.name || "";

    return acc;
  }, {});
  const validateFieldNames = () => {
    const nameRegex = /^[A-Za-z]+$/;
    const names = canvasFields.map((f) => f.name?.trim());

    // Check for empty or invalid names
    for (let name of names) {
      if (!name) {
        toast.error("All fields must have a name.");
        return false;
      }
      if (!nameRegex.test(name)) {
        toast.error("Field names must only contain alphabets.");
        return false;
      }
    }

    // Check for duplicates
    const uniqueNames = new Set(names.map((n) => n.toLowerCase()));
    if (uniqueNames.size !== names.length) {
      toast.error("Field names must be unique.");
      return false;
    }

    return true;
  };

  const handleSubmitFormBtn = () => {
    if (!validateFieldNames()) return; // Stop if validation fails
    setIsModalOpen(true);
  };

  const handleSubmit = async () => {
    if (!selectedCategory) {
      toast.error("Please select a category");
      return;
    }

    setIsLoading(true);
    try {
      const payload = {
        name: formTitle,
        category: selectedCategory,
        subcategory: selectedSubCategory || null,
        status: "active",
        qmsType: "socm",
        items: canvasFields.map((field) => ({
          type: field.type,
          label: field.label || "",
          placeholder: field.placeholder || "",
          required: !!field.required,
          value: "", // Default empty value for new checklist
          ...(field.type === "checkbox" ||
          field.type === "radio" ||
          field.type === "select"
            ? {
                options: field.options || [],
                name: field.name || "",
                // For checkbox fields, set value as empty array
                ...(field.type === "checkbox" ? { value: [] } : {}),
              }
            : {}),
          name: field.name || "",
        })),
      };

      const response = await authApi.post(`checklist/store`, payload);

      if (response.success) {
        toast.success("Checklist created successfully!");
        setIsModalOpen(false);
        navigate(ROUTES.PRIVATE.FORMS);
      } else {
        toast.error(response.message || "Failed to create checklist");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      toast.error(error.response?.data?.message || "Error submitting form");
    } finally {
      setIsLoading(false);
    }
  };

  const addOption = (fieldId) => {
    setCanvasFields((prev) =>
      prev.map((field) =>
        field.uniqueId === fieldId
          ? {
              ...field,
              options: [
                ...(field.options || []),
                `Option ${field.options?.length + 1 || 1}`,
              ],
            }
          : field
      )
    );
  };

  const goToFrom = () => {
    navigate(ROUTES.PRIVATE.FORMS);
  };

  const validationSchema = (allFields) => {
    const schema = {};

    // Create validation for each field's name
    allFields.forEach((field) => {
      schema[`name_${field.uniqueId}`] = Yup.string()
        .required("Name is required")
        .matches(/^[A-Za-z\s]+$/, "Only alphabets are allowed")
        .test("unique-name", "Name must be unique", function (value) {
          if (!value) return true; // handled by required already
          const duplicates = allFields.filter(
            (f) => f.name?.trim().toLowerCase() === value.trim().toLowerCase()
          );
          return duplicates.length <= 1; // only 1 occurrence allowed (itself)
        });
    });

    return Yup.object(schema);
  };
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await authApi.get(`category/index`);

        console.log({ response });
        if (response.success) {
          setCategories(response.data);
        }
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };
    console.log({ categories });

    const fetchSubCategories = async () => {
      try {
        const response = await authApi.get(`sub-category/index`);

        if (response.success) {
          setSubCategories(response.data);
        }
      } catch (error) {
        console.error("Error fetching subcategories:", error);
      }
    };

    fetchCategories();
    fetchSubCategories();
  }, []);
  return (
    <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center gap-4">
                <h1 className="text-2xl font-bold text-gray-900">
                  Manage checklist
                </h1>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    {canvasFields.length} fields
                  </span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                    Draft
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => setIsPreviewMode(!isPreviewMode)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isPreviewMode
                      ? "bg-red-100 text-red-700"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  <Eye size={16} />
                  {isPreviewMode ? "Edit Mode" : "Preview"}
                </button>
                <button
                  onClick={goToFrom}
                  className={`flex items-center  px-4 py-2 rounded-lg text-sm font-extrabold transition-colors bg-gray-200 hover:text-red-500`}
                >
                  <X size={16} />
                </button>
              </div>
            </div>
          </div>
        </header>

        <div className="flex h-[calc(100vh-64px)]">
          {/* Sidebar - Field Palette */}
          {!isPreviewMode && (
            <div className="w-80 bg-white border-r border-gray-200 shadow-sm">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900 mb-2">
                  Form Elements
                </h2>
                <p className="text-sm text-gray-600">
                  Drag elements to the canvas to build your form
                </p>
              </div>
              <div className="p-6 overflow-y-auto ">
                <FieldPalette />
              </div>
            </div>
          )}

          {/* Main Content - Form Canvas */}
          <div className="flex-1 flex flex-col overflow-hidden">
            <div
              id="canvas"
              className="flex-1 p-8 overflow-y-auto"
              onDrop={(e) => {
                e.preventDefault();
                try {
                  const data = JSON.parse(
                    e.dataTransfer.getData("application/json")
                  );
                  if (data.fromPalette) {
                    const newField = {
                      ...data,
                      uniqueId: Date.now(),
                    };
                    setCanvasFields((prev) => [...prev, newField]);
                  }
                } catch (error) {
                  console.error("Error parsing dropped data:", error);
                }
              }}
              onDragOver={(e) => e.preventDefault()}
            >
              <div className="max-w-4xl mx-auto">
                {canvasFields.length === 0 ? (
                  /* Empty State */
                  <div className="text-center py-20">
                    <div className="mx-auto h-24 w-24 text-gray-300 mb-6">
                      <svg
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        className="w-full h-full"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="1"
                          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                        />
                      </svg>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">
                      Start Building Your Form
                    </h3>
                    <p className="text-gray-500 mb-8 max-w-md mx-auto">
                      Drag form elements from the sidebar to create a
                      professional form. You can reorder, customize, and preview
                      your form at any time.
                    </p>
                    <div className="inline-flex items-center px-6 py-4 border-2 border-dashed border-gray-300 rounded-xl text-sm text-gray-500 bg-gray-50">
                      <Plus className="w-5 h-5 mr-2" />
                      Drop form elements here
                    </div>
                  </div>
                ) : (
                  /* Form Fields */
                  <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 lg:p-12">
                    <div className="mb-8">
                      {isPreviewMode ? (
                        <>
                          <h2 className="text-2xl font-bold text-gray-900 mb-2">
                            {formTitle}
                          </h2>
                          <p className="text-gray-600">{formDescription}</p>
                        </>
                      ) : (
                        <>
                          <input
                            type="text"
                            value={formTitle}
                            onChange={(e) => setFormTitle(e.target.value)}
                            className="text-2xl font-bold text-gray-900 mb-2 w-full bg-transparent border-b border-gray-300 focus:border-red-500 focus:outline-none py-1"
                          />
                          <input
                            type="text"
                            value={formDescription}
                            onChange={(e) => setFormDescription(e.target.value)}
                            className="text-gray-600 w-full bg-transparent border-b border-gray-300 focus:border-red-500 focus:outline-none py-1"
                          />
                        </>
                      )}
                    </div>

                    <Formik
                      enableReinitialize
                      initialValues={initialValues}
                      validationSchema={validationSchema(canvasFields)}
                      onSubmit={handleSubmit}
                      abortEarly={false}
                    >
                      {({ handleChange, handleBlur, errors, touched }) => (
                        <Form className="space-y-8">
                          <SortableContext
                            items={canvasFields.map((f) => f.uniqueId)}
                            strategy={verticalListSortingStrategy}
                          >
                            {canvasFields.map((field, index) => (
                              <SortableField
                                key={field.uniqueId}
                                id={field.uniqueId}
                                field={field}
                                onDelete={() => {
                                  setCanvasFields((prev) =>
                                    prev.filter(
                                      (f) => f.uniqueId !== field.uniqueId
                                    )
                                  );
                                }}
                              >
                                <div className="space-y-4">
                                  {/* Field Number Badge */}
                                  <div className="flex items-center gap-3 mb-4">
                                    <span className="inline-flex items-center justify-center w-6 h-6 text-xs font-semibold text-white bg-red-500 rounded-full">
                                      {index + 1}
                                    </span>
                                    <div className="flex-1">
                                      {field.label && (
                                        <label className="block text-sm font-semibold text-gray-900 mb-2">
                                          {field.label}
                                          {field.required && (
                                            <span className="text-red-500 ml-1">
                                              *
                                            </span>
                                          )}
                                        </label>
                                      )}
                                    </div>
                                  </div>

                                  {/* Field Input */}
                                  {field.type === "text" && (
                                    <input
                                      name={`placeholder_${field.uniqueId}`}
                                      type="text"
                                      placeholder={field.placeholder}
                                      onChange={handleChange}
                                      onBlur={handleBlur}
                                      className="block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200"
                                    />
                                  )}

                                  {field.type === "textarea" && (
                                    <textarea
                                      name={`placeholder_${field.uniqueId}`}
                                      placeholder={field.placeholder}
                                      rows="4"
                                      onChange={handleChange}
                                      onBlur={handleBlur}
                                      className="block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200 resize-none"
                                    />
                                  )}

                                  {field.type === "checkbox" && (
                                    <div className="space-y-3">
                                      {(field.options || []).map((opt, i) => (
                                        <label
                                          key={i}
                                          className="flex items-center"
                                        >
                                          <input
                                            type="checkbox"
                                            name={`placeholder_${field.uniqueId}`}
                                            value={opt}
                                            onChange={handleChange}
                                            className="h-4 w-4 text-red-600 border-gray-300 rounded focus:ring-red-500"
                                          />
                                          <span className="ml-3 text-gray-700">
                                            {opt}
                                          </span>
                                        </label>
                                      ))}
                                      <button
                                        type="button"
                                        onClick={() =>
                                          addOption(field.uniqueId)
                                        }
                                        className="flex items-center gap-2 text-red-500 hover:text-red-600 text-sm font-medium"
                                      >
                                        <IoIosAddCircleOutline size={16} />
                                        Add Option
                                      </button>
                                    </div>
                                  )}

                                  {field.type === "select" && (
                                    <div className="space-y-3">
                                      <select
                                        name={`placeholder_${field.uniqueId}`}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        className="block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200"
                                      >
                                        <option value="">
                                          Choose an option
                                        </option>
                                        {(field.options || []).map((opt, i) => (
                                          <option key={i} value={opt}>
                                            {opt}
                                          </option>
                                        ))}
                                      </select>
                                      <button
                                        type="button"
                                        onClick={() =>
                                          addOption(field.uniqueId)
                                        }
                                        className="flex items-center gap-2 text-red-500 hover:text-red-600 text-sm font-medium"
                                      >
                                        <IoIosAddCircleOutline size={16} />
                                        Add Option
                                      </button>
                                    </div>
                                  )}

                                  {field.type === "radio" && (
                                    <div className="space-y-3">
                                      {(field.options || []).map((opt, i) => (
                                        <label
                                          key={i}
                                          className="flex items-center"
                                        >
                                          <input
                                            type="radio"
                                            name={`placeholder_${field.uniqueId}`}
                                            value={opt}
                                            onChange={handleChange}
                                            className="h-4 w-4 text-red-600 border-gray-300 focus:ring-red-500"
                                          />
                                          <span className="ml-3 text-gray-700">
                                            {opt}
                                          </span>
                                        </label>
                                      ))}
                                      <button
                                        type="button"
                                        onClick={() =>
                                          addOption(field.uniqueId)
                                        }
                                        className="flex items-center gap-2 text-red-500 hover:text-red-600 text-sm font-medium"
                                      >
                                        <IoIosAddCircleOutline size={16} />
                                        Add Option
                                      </button>
                                    </div>
                                  )}

                                  {field.type === "date" && (
                                    <input
                                      name={`placeholder_${field.uniqueId}`}
                                      type="date"
                                      onChange={handleChange}
                                      onBlur={handleBlur}
                                      className="block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200"
                                    />
                                  )}

                                  {field.type === "email" && (
                                    <input
                                      name={`placeholder_${field.uniqueId}`}
                                      type="email"
                                      placeholder={
                                        field.placeholder || "Enter your email"
                                      }
                                      onChange={handleChange}
                                      onBlur={handleBlur}
                                      className="block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200"
                                    />
                                  )}

                                  {field.type === "file" && (
                                    <div className="flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-lg hover:border-gray-400 transition-colors duration-200">
                                      <div className="space-y-2 text-center">
                                        <svg
                                          className="mx-auto h-12 w-12 text-gray-400"
                                          stroke="currentColor"
                                          fill="none"
                                          viewBox="0 0 48 48"
                                        >
                                          <path
                                            d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                          />
                                        </svg>
                                        <div className="flex text-sm text-gray-600">
                                          <label className="relative cursor-pointer bg-white rounded-md font-medium text-red-600 hover:text-red-500">
                                            <span>Upload a file</span>
                                            <input
                                              type="file"
                                              className="sr-only"
                                            />
                                          </label>
                                          <p className="pl-1 inline">
                                            or drag and drop
                                          </p>
                                        </div>
                                        <p className="text-xs text-gray-500">
                                          PNG, JPG, PDF up to 10MB
                                        </p>
                                      </div>
                                    </div>
                                  )}

                                  {field.type === "number" && (
                                    <input
                                      name={`placeholder_${field.uniqueId}`}
                                      type="number"
                                      placeholder={
                                        field.placeholder || "Enter a number"
                                      }
                                      onChange={handleChange}
                                      onBlur={handleBlur}
                                      className="block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200"
                                    />
                                  )}

                                  {/* Property Editor (only in edit mode) */}
                                  {!isPreviewMode && (
                                    <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
                                      <h4 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                                        <svg
                                          className="w-4 h-4"
                                          fill="none"
                                          stroke="currentColor"
                                          viewBox="0 0 24 24"
                                        >
                                          <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                                          />
                                          <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                                          />
                                        </svg>
                                        Field Properties
                                      </h4>

                                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                          <label className="block text-xs font-medium text-gray-600 mb-1">
                                            Label
                                          </label>
                                          <input
                                            type="text"
                                            placeholder="Field label"
                                            value={field.label || ""}
                                            onChange={(e) =>
                                              updateElementProperty(
                                                field.uniqueId,
                                                "label",
                                                e.target.value
                                              )
                                            }
                                            className="w-full text-sm p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent"
                                          />
                                        </div>
                                        <div>
                                          <label className="block text-xs font-medium text-gray-600 mb-1">
                                            Name
                                          </label>
                                          <Field
                                            type="text"
                                            name={`name_${field.uniqueId}`}
                                            placeholder="Field Name"
                                            value={field.name || ""}
                                            onChange={(e) =>
                                              updateElementProperty(
                                                field.uniqueId,
                                                "name",
                                                e.target.value
                                              )
                                            }
                                            required
                                            className="w-full text-sm p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent"
                                          />
                                          <div className="flex gap-1">
                                            <Info className="text-gray-400 size-4" />

                                            <p className="text-[12px]">
                                              Name should be unique and should
                                              contain only alphabets
                                            </p>
                                          </div>

                                          <ErrorMessage
                                            name={`name_${field.uniqueId}`} // Match the unique field name
                                            component="div"
                                            className="text-red-500 text-xs mt-1"
                                          />
                                        </div>
                                        {![
                                          "checkbox",
                                          "radio",
                                          "select",
                                        ].includes(field.type) && (
                                          <div>
                                            <label className="block text-xs font-medium text-gray-600 mb-1">
                                              Placeholder
                                            </label>
                                            <input
                                              type="text"
                                              placeholder="Placeholder text"
                                              value={field.placeholder || ""}
                                              onChange={(e) =>
                                                updateElementProperty(
                                                  field.uniqueId,
                                                  "placeholder",
                                                  e.target.value
                                                )
                                              }
                                              className="w-full text-sm p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent"
                                            />
                                          </div>
                                        )}

                                        <div className="flex items-center">
                                          <label className="flex items-center text-sm text-gray-700">
                                            <input
                                              type="checkbox"
                                              checked={field.required || false}
                                              onChange={(e) =>
                                                updateElementProperty(
                                                  field.uniqueId,
                                                  "required",
                                                  e.target.checked
                                                )
                                              }
                                              className="mr-2 h-4 w-4 text-red-600 border-gray-300 rounded focus:ring-red-500"
                                            />
                                            Required field
                                          </label>
                                        </div>
                                      </div>

                                      {["checkbox", "radio", "select"].includes(
                                        field.type
                                      ) && (
                                        <div className="mt-4">
                                          <label className="block text-xs font-medium text-gray-600 mb-2">
                                            Options
                                          </label>
                                          <div className="space-y-2">
                                            {(field.options || []).map(
                                              (opt, i) => (
                                                <div
                                                  key={i}
                                                  className="flex items-center gap-2"
                                                >
                                                  <input
                                                    type="text"
                                                    value={opt}
                                                    onChange={(e) => {
                                                      updateOptionValue(
                                                        field.uniqueId,
                                                        i,
                                                        e.target.value
                                                      );
                                                    }}
                                                    className="flex-1 text-sm p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent"
                                                  />
                                                  <button
                                                    type="button"
                                                    onClick={() => {
                                                      const newOptions =
                                                        field.options.filter(
                                                          (_, idx) => idx !== i
                                                        );
                                                      updateElementProperty(
                                                        field.uniqueId,
                                                        "options",
                                                        newOptions
                                                      );
                                                    }}
                                                    className="p-1 text-red-400 hover:text-red-600 hover:bg-red-50 rounded"
                                                  >
                                                    <svg
                                                      className="w-4 h-4"
                                                      fill="none"
                                                      stroke="currentColor"
                                                      viewBox="0 0 24 24"
                                                    >
                                                      <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth="2"
                                                        d="M6 18L18 6M6 6l12 12"
                                                      />
                                                    </svg>
                                                  </button>
                                                </div>
                                              )
                                            )}
                                            <button
                                              type="button"
                                              onClick={() =>
                                                addOption(field.uniqueId)
                                              }
                                              className="flex items-center gap-2 text-red-500 hover:text-red-600 text-sm font-medium"
                                            >
                                              <svg
                                                className="w-4 h-4"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                              >
                                                <path
                                                  strokeLinecap="round"
                                                  strokeLinejoin="round"
                                                  strokeWidth="2"
                                                  d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                                                />
                                              </svg>
                                              Add Option
                                            </button>
                                          </div>
                                        </div>
                                      )}
                                    </div>
                                  )}
                                </div>
                              </SortableField>
                            ))}
                          </SortableContext>

                          {/* Submit Button */}
                          <div className="pt-8 border-t border-gray-200">
                            <button
                              type="button" // Change from "submit" to "button"
                              onClick={() => handleSubmitFormBtn()}
                              className="w-full flex items-center justify-center gap-2 py-4 px-6 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg shadow-sm transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                            >
                              <Save size={20} />
                              Submit Form
                            </button>
                          </div>
                        </Form>
                      )}
                    </Formik>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      {isModalOpen && (
        <div className="fixed inset-0 backdrop-blur-[2px] bg-black/30 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">
              Select Category and Subcategory
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Category
                </label>
                <select
                  value={selectedCategory}
                  onChange={(e) => {
                    setSelectedCategory(e.target.value);
                    setSelectedSubCategory(""); // Reset subcategory when category changes
                  }}
                  className="w-full p-2 border border-gray-300 rounded-md"
                >
                  <option value="">Select a category</option>
                  {categories.map((category) => (
                    <option key={category._id} value={category._id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Subcategory
                </label>
                <select
                  value={selectedSubCategory}
                  onChange={(e) => setSelectedSubCategory(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-md"
                  disabled={!selectedCategory}
                >
                  <option value="">Select a subcategory</option>
                  {subCategories.map((subCategory) => (
                    <option key={subCategory._id} value={subCategory._id}>
                      {subCategory.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                disabled={isLoading}
                className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700 disabled:opacity-50"
              >
                {isLoading ? "Submitting..." : "Submit"}
              </button>
            </div>
          </div>
        </div>
      )}
    </DndContext>
  );
}
