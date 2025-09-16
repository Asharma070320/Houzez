import React, { useState, useEffect } from "react";
import {
  Plus,
  Trash2,
  Eye,
  Save,
  ChevronLeft,
  ChevronRight,
  Image,
  MessageSquare,
  X,
  Edit3,
  Camera,
  FileText,
  ArrowLeft,
  Settings,
  Check,
} from "lucide-react";
import { useLocation, useNavigate, useParams } from "react-router";
import toast from "react-hot-toast";
import { authApi } from "../../api/axiosConfig";

const ChecklistCreationForm = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { id } = useParams();

  // Get data from location state or initialize default
  const { checklistData1 } = location.state || {};
  console.log({ checklistData1 });

  // Initialize checklist data with proper structure
  const [checklistData, setChecklistData] = useState(() => {
    if (checklistData1) {
      return {
        name: checklistData1.name || "",
        category: checklistData1.category || "",
        subcategory: checklistData1.subcategory || "",
        qmsType: checklistData1.qmsType || "socm",
        status: checklistData1.status || "active",
        // isActive:
        //   checklistData1.isActive !== undefined
        //     ? checklistData1.isActive
        //     : true,
        sections: checklistData1.sections || [],
      };
    }
    return {
      name: "",
      category: "",
      subcategory: "",
      qmsType: "socm",
      status: "active",
      isActive: true,
      sections: [],
    };
  });

  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Load existing checklist data if editing
  useEffect(() => {
    const loadChecklistData = async () => {
      if (id) {
        try {
          setIsLoading(true);
          const response = await authApi.get(`/checklist/edit/${id}`);
          if (response.success) {
            const data = response.data;

            // Normalize IDs
            const normalizeSections = (sections = []) =>
              sections.map((section) => ({
                ...section,
                id: section._id, // 👈 use backend _id
                questions: section.questions.map((q) => ({
                  ...q,
                  id: q._id,
                  options: q.options.map((opt) => ({
                    ...opt,
                    id: opt._id,
                  })),
                })),
              }));

            setChecklistData({
              name: data.name || "",
              category: data.category?._id || data.category || "",
              subcategory: data.subcategory?._id || data.subcategory || "",
              qmsType: data.qmsType || "socm",
              status: data.status || "active",
              isActive:
                data.isActive !== undefined
                  ? data.isActive
                  : data.status === "active",
              sections: normalizeSections(data.sections),
            });

            setIsEditing(true);
          }
        } catch (error) {
          console.error("Error loading checklist:", error);
          toast.error("Failed to load checklist data");
        } finally {
          setIsLoading(false);
        }
      }
    };

    loadChecklistData();
  }, [id]);

  const validateFieldNames = () => {
    if (!checklistData.name.trim()) return false;
    if (!checklistData.sections.length) return false;

    for (const section of checklistData.sections) {
      if (!section.name.trim()) return false;
      if (!section.questions.length) return false;

      for (const question of section.questions) {
        if (!question.text.trim()) return false;
        if (!question.options.length) return false;

        for (const option of question.options) {
          if (!option.text.trim()) return false;
        }
      }
    }

    return true;
  };

  const handleSubmit = async () => {
    if (!validateFieldNames()) {
      toast.error("Fill all the details");
      return;
    }

    try {
      setIsLoading(true);

      // Process sections and questions for the API payload
      const processSections = () => {
        return checklistData.sections.map((section) => ({
          name: section.name,
          questions: section.questions.map((question) => ({
            text: question.text,
            isImageRequired: question.isImageRequired,
            isCommentRequired: question.isCommentRequired,
            options: question.options.map((option) => ({
              text: option.text,
              value:
                option.value || option.text.toLowerCase().replace(/\s+/g, "_"),
            })),
          })),
        }));
      };

      const payload = {
        name: checklistData.name,
        category: checklistData.category,
        subcategory: checklistData.subcategory,
        qmsType: checklistData.qmsType,
        status: checklistData.status,
        // isActive: checklistData.isActive,
        sections: processSections(),
      };

      const endpoint =
        isEditing && id ? `checklist/update/${id}` : `checklist/store`;
      const method = isEditing && id ? "put" : "post";

      const response = await authApi[method](endpoint, payload);

      if (response.success) {
        toast.success(
          `Checklist ${isEditing ? "updated" : "created"} successfully!`
        );
        navigate("/forms");
      } else {
        throw new Error(response.message || "Failed to save checklist");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      toast.error(
        error.response?.data?.message ||
          error.message ||
          "Error submitting form"
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Add new section
  const addSection = () => {
    const newSection = {
      id: `temp_${Date.now()}`,
      name: "",
      questions: [],
    };
    setChecklistData((prev) => ({
      ...prev,
      sections: [...prev.sections, newSection],
    }));
    setCurrentSectionIndex(checklistData.sections.length);
  };

  // Update section name
  const updateSectionName = (sectionId, name) => {
    setChecklistData((prev) => ({
      ...prev,
      sections: prev.sections.map((section) =>
        section.id === sectionId ? { ...section, name } : section
      ),
    }));
  };

  // Delete section
  const deleteSection = (sectionId) => {
    setChecklistData((prev) => ({
      ...prev,
      sections: prev.sections.filter((section) => section.id !== sectionId),
    }));
    if (currentSectionIndex >= checklistData.sections.length - 1) {
      setCurrentSectionIndex(Math.max(0, checklistData.sections.length - 2));
    }
  };

  // Add question to section
  const addQuestion = (sectionId) => {
    const newQuestion = {
      id: `temp_${Date.now()}`,
      text: "",
      isImageRequired: false,
      isCommentRequired: false,
      options: [],
    };
    setChecklistData((prev) => ({
      ...prev,
      sections: prev.sections.map((section) =>
        section.id === sectionId
          ? { ...section, questions: [...section.questions, newQuestion] }
          : section
      ),
    }));
  };

  // Update question
  const updateQuestion = (sectionId, questionId, updates) => {
    setChecklistData((prev) => ({
      ...prev,
      sections: prev.sections.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              questions: section.questions.map((question) =>
                question.id === questionId
                  ? { ...question, ...updates }
                  : question
              ),
            }
          : section
      ),
    }));
  };

  // Delete question
  const deleteQuestion = (sectionId, questionId) => {
    setChecklistData((prev) => ({
      ...prev,
      sections: prev.sections.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              questions: section.questions.filter(
                (question) => question.id !== questionId
              ),
            }
          : section
      ),
    }));
  };

  // Add radio option to question
  const addRadioOption = (sectionId, questionId) => {
    const newOption = {
      id: `temp_${Date.now()}`,
      text: "",
      value: "",
    };
    setChecklistData((prev) => ({
      ...prev,
      sections: prev.sections.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              questions: section.questions.map((question) =>
                question.id === questionId
                  ? { ...question, options: [...question.options, newOption] }
                  : question
              ),
            }
          : section
      ),
    }));
  };

  // Update radio option
  const updateRadioOption = (sectionId, questionId, optionId, updates) => {
    setChecklistData((prev) => ({
      ...prev,
      sections: prev.sections.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              questions: section.questions.map((question) =>
                question.id === questionId
                  ? {
                      ...question,
                      options: question.options.map((option) =>
                        option.id === optionId
                          ? { ...option, ...updates }
                          : option
                      ),
                    }
                  : question
              ),
            }
          : section
      ),
    }));
  };

  // Delete radio option
  const deleteRadioOption = (sectionId, questionId, optionId) => {
    setChecklistData((prev) => ({
      ...prev,
      sections: prev.sections.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              questions: section.questions.map((question) =>
                question.id === questionId
                  ? {
                      ...question,
                      options: question.options.filter(
                        (option) => option.id !== optionId
                      ),
                    }
                  : question
              ),
            }
          : section
      ),
    }));
  };

  // Navigation functions
  const goToPreviousSection = () => {
    if (currentSectionIndex > 0) {
      setCurrentSectionIndex(currentSectionIndex - 1);
    }
  };

  const goToNextSection = () => {
    if (currentSectionIndex < checklistData.sections.length - 1) {
      setCurrentSectionIndex(currentSectionIndex + 1);
    }
  };

  const goToSection = (index) => {
    setCurrentSectionIndex(index);
  };

  const saveChecklist = () => {
    handleSubmit();
  };

  const togglePreview = () => {
    setIsPreviewMode(!isPreviewMode);
  };

  const currentSection = checklistData?.sections[currentSectionIndex];

  if (isPreviewMode) {
    return (
      <div className="bg-gradient-to-br from-slate-50 to-blue-50 min-h-screen">
        <div className="max-w-4xl mx-auto p-6">
          {/* Preview Header */}
          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 mb-6">
            <div className="p-6 border-b border-slate-100">
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    <span className="text-sm font-medium text-slate-600">
                      Preview Mode
                    </span>
                  </div>
                  <h1 className="text-2xl font-bold text-slate-900">
                    {checklistData.name}
                  </h1>
                </div>
                <button
                  onClick={togglePreview}
                  className="flex items-center gap-2 px-4 py-2 text-slate-600 hover:text-slate-800 hover:bg-slate-100 rounded-xl transition-all duration-200"
                >
                  <ArrowLeft className="w-5 h-5" />
                  Back to Editor
                </button>
              </div>
            </div>

            {/* Progress Navigation */}
            {checklistData.sections.length > 0 && (
              <div className="p-6 border-b border-slate-100">
                <div className="flex items-center justify-center space-x-4">
                  {checklistData.sections.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => goToSection(index)}
                      className={`flex items-center justify-center w-8 h-8 rounded-full transition-all duration-300 ${
                        index === currentSectionIndex
                          ? "bg-red-600 text-white shadow-lg scale-110"
                          : "bg-slate-200 text-slate-600 hover:bg-slate-300"
                      }`}
                    >
                      {index < currentSectionIndex ? (
                        <Check className="w-4 h-4" />
                      ) : (
                        <span className="text-sm font-medium">{index + 1}</span>
                      )}
                    </button>
                  ))}
                </div>
                {checklistData.sections.length > 0 && (
                  <div className="text-center mt-3">
                    <span className="text-sm text-slate-500">
                      Section {currentSectionIndex + 1} of{" "}
                      {checklistData.sections.length}
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Preview Content */}
          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 min-h-[600px]">
            {checklistData.sections.length === 0 ? (
              <div className="p-12 text-center">
                <FileText className="w-20 h-20 text-slate-300 mx-auto mb-6" />
                <h3 className="text-xl font-medium text-slate-600 mb-2">
                  No sections created yet
                </h3>
                <p className="text-slate-400">
                  Create sections to preview your checklist
                </p>
              </div>
            ) : currentSection ? (
              <div className="p-8">
                <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
                  {currentSection.name || `Section ${currentSectionIndex + 1}`}
                </h2>

                {currentSection.questions.length === 0 ? (
                  <div className="text-center py-16">
                    <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <MessageSquare className="w-8 h-8 text-slate-400" />
                    </div>
                    <p className="text-slate-500 text-lg">
                      No questions in this section
                    </p>
                  </div>
                ) : (
                  <div className="space-y-8">
                    {currentSection.questions.map((question, questionIndex) => (
                      <div
                        key={question.id}
                        className="bg-slate-50 rounded-xl p-6 border border-slate-200"
                      >
                        <h3 className="text-lg font-semibold text-slate-800 mb-6">
                          {questionIndex + 1}.{" "}
                          {question.text || "Untitled Question"}
                        </h3>

                        {question.options.length > 0 && (
                          <div className="space-y-3 mb-6">
                            {question.options.map((option) => (
                              <label
                                key={option.id}
                                className="flex items-center text-base cursor-pointer group"
                              >
                                <input
                                  type="radio"
                                  name={`preview_question_${question.id}`}
                                  className="h-5 w-5 text-blue-600 focus:ring-blue-500 border-slate-300"
                                />
                                <span className="ml-3 text-slate-700 group-hover:text-slate-900 transition-colors">
                                  {option.text || "Untitled Option"}
                                </span>
                              </label>
                            ))}
                          </div>
                        )}

                        <div className="flex items-center gap-6 text-sm text-slate-500">
                          {question.isImageRequired && (
                            <div className="flex items-center gap-2 px-3 py-1 bg-red-100 text-red-700 rounded-lg">
                              <Camera className="w-4 h-4" />
                              <span>Image Required</span>
                            </div>
                          )}
                          {question.isCommentRequired && (
                            <div className="flex items-center gap-2 px-3 py-1 bg-blue-100 text-blue-700 rounded-lg">
                              <MessageSquare className="w-4 h-4" />
                              <span>Comment Required</span>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : null}

            {/* Navigation Controls */}
            {checklistData.sections.length > 1 && (
              <div className="border-t border-slate-100 p-6">
                <div className="flex justify-between items-center">
                  <button
                    onClick={goToPreviousSection}
                    disabled={currentSectionIndex === 0}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-200 ${
                      currentSectionIndex === 0
                        ? "text-slate-300 cursor-not-allowed"
                        : "text-slate-600 hover:text-slate-800 hover:bg-slate-100"
                    }`}
                  >
                    <ChevronLeft className="w-5 h-5" />
                    Previous
                  </button>

                  <button
                    onClick={goToNextSection}
                    disabled={
                      currentSectionIndex === checklistData.sections.length - 1
                    }
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-200 ${
                      currentSectionIndex === checklistData.sections.length - 1
                        ? "text-slate-300 cursor-not-allowed"
                        : "text-slate-600 hover:text-slate-800 hover:bg-slate-100"
                    }`}
                  >
                    Next
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-slate-50 to-blue-50 min-h-screen">
      <div className="max-w-5xl mx-auto p-6">
        {/* Main Header */}
        <div className="bg-white rounded-2xl shadow-xl border border-slate-200 mb-6">
          <div className="p-6">
            <div className="flex flex-col sm:flex-row max-w-full sm:items-center justify-between  gap-3">
              <div className="flex-1 max-w-1/2">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse"></div>
                  <span className="text-sm font-medium text-slate-600">
                    Checklist Builder
                  </span>
                </div>
                <input
                  type="text"
                  value={checklistData.name}
                  onChange={(e) =>
                    setChecklistData((prev) => ({
                      ...prev,
                      name: e.target.value,
                    }))
                  }
                  className="text-3xl font-bold text-slate-900 bg-transparent border-none outline-none focus:ring-2 focus:ring-blue-500 rounded-lg px-2 py-1"
                  placeholder="Checklist Name"
                />
                <p className="text-slate-500 mt-2">
                  {checklistData.sections.length} section
                  {checklistData.sections.length !== 1 ? "s" : ""} •{" "}
                  {checklistData.sections.reduce(
                    (total, section) => total + section.questions.length,
                    0
                  )}{" "}
                  questions
                </p>
              </div>

              <div className="flex items-center gap-3 max-w-1/2">
                <button
                  onClick={togglePreview}
                  className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium transition-all duration-200 shadow-lg hover:shadow-xl"
                >
                  <Eye className="w-5 h-5" />
                  Preview
                </button>
                <button
                  onClick={saveChecklist}
                  disabled={isLoading}
                  className="flex items-center gap-2 px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl font-medium transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  ) : (
                    <Save className="w-5 h-5" />
                  )}
                  {isLoading ? "Saving..." : "Save Checklist"}
                </button>
              </div>
            </div>
          </div>

          {/* Section Navigation */}
          {checklistData.sections.length > 0 && (
            <div className="border-t border-slate-100 p-6">
              <div className="flex items-center justify-center space-x-4 overflow-x-auto pb-2">
                {checklistData.sections.map((section, index) => (
                  <button
                    key={section.id}
                    onClick={() => goToSection(index)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all duration-200 whitespace-nowrap ${
                      index === currentSectionIndex
                        ? "bg-red-100 text-red-700 shadow-md"
                        : "text-slate-600 hover:text-slate-800 hover:bg-slate-100"
                    }`}
                  >
                    <span className="text-sm">
                      {section.name || `Section ${index + 1}`}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-2xl shadow-xl border border-slate-200">
          {checklistData.sections.length === 0 ? (
            <div className="p-16 text-center">
              <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Edit3 className="w-10 h-10 text-red-600" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">
                Ready to create your checklist?
              </h3>
              <p className="text-slate-600 mb-8 text-lg max-w-md mx-auto">
                Start by adding your first section. Each section can contain
                multiple questions with various answer options.
              </p>
              {/* <button
                onClick={addSection}
                className="flex items-center gap-3 px-8 py-4 bg-red-600 hover:bg-red-700 text-white rounded-xl font-semibold text-lg transition-all duration-200 shadow-lg hover:shadow-xl mx-auto"
              >
                <Plus className="w-6 h-6" />
                Create First Section
              </button> */}
            </div>
          ) : currentSection ? (
            <div className="p-8">
              {/* Section Header */}
              <div className="flex items-center justify-between mb-8">
                <div className="flex-1">
                  <input
                    type="text"
                    placeholder={`Section ${currentSectionIndex + 1} Name`}
                    value={currentSection.name}
                    onChange={(e) =>
                      updateSectionName(currentSection.id, e.target.value)
                    }
                    className="text-2xl font-bold text-slate-900 bg-transparent border-b-2  border-slate-300 focus:border-blue-500 outline-none px-3 py-2 min-w-full max-w-2xl transition-colors"
                  />
                </div>
                <button
                  onClick={() => deleteSection(currentSection.id)}
                  className="p-3 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-xl transition-all duration-200"
                >
                  <Trash2 className="w-6 h-6" />
                </button>
              </div>

              {/* Questions Grid */}
              <div className="grid grid-cols-1 gap-6 mb-8">
                {currentSection.questions.map((question, questionIndex) => (
                  <div
                    key={question.id}
                    className="border-2 border-slate-200 rounded-xl p-6 bg-slate-50 hover:bg-white hover:shadow-lg transition-all duration-200"
                  >
                    {/* Question Header */}
                    <div className="flex items-start justify-between mb-6">
                      <input
                        type="text"
                        placeholder={`Question ${questionIndex + 1}`}
                        value={question.text}
                        onChange={(e) =>
                          updateQuestion(currentSection.id, question.id, {
                            text: e.target.value,
                          })
                        }
                        className="flex-1 text-lg font-semibold bg-transparent border-none outline-none focus:ring-2 focus:ring-blue-500 rounded-lg px-3 py-2 mr-3"
                      />
                      <button
                        onClick={() =>
                          deleteQuestion(currentSection.id, question.id)
                        }
                        className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-all duration-200"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>

                    {/* Answer Options */}
                    <div className="mb-6">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-sm font-semibold text-slate-700">
                          Answer Options
                        </span>
                        <button
                          onClick={() =>
                            addRadioOption(currentSection.id, question.id)
                          }
                          className="flex items-center gap-1 px-3 py-1 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-lg text-sm font-medium transition-all duration-200"
                        >
                          <Plus className="w-4 h-4" />
                          Add Option
                        </button>
                      </div>

                      <div className="space-y-3">
                        {question.options.map((option, optionIndex) => (
                          <div
                            key={option.id}
                            className="flex items-center gap-3"
                          >
                            <div className="w-5 h-5 border-2 border-slate-300 rounded-full flex items-center justify-center">
                              <div className="w-2 h-2 bg-slate-400 rounded-full"></div>
                            </div>
                            <input
                              type="text"
                              placeholder={`Option ${optionIndex + 1}`}
                              value={option.text}
                              onChange={(e) =>
                                updateRadioOption(
                                  currentSection.id,
                                  question.id,
                                  option.id,
                                  {
                                    text: e.target.value,
                                    value: e.target.value
                                      .toLowerCase()
                                      .replace(/\s+/g, "_"),
                                  }
                                )
                              }
                              className="flex-1 px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                            />
                            <button
                              onClick={() =>
                                deleteRadioOption(
                                  currentSection.id,
                                  question.id,
                                  option.id
                                )
                              }
                              className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-all duration-200"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Question Settings */}
                    <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-slate-200">
                      <label className="flex items-center gap-2 cursor-pointer group">
                        <input
                          type="checkbox"
                          checked={question.isImageRequired}
                          onChange={(e) =>
                            updateQuestion(currentSection.id, question.id, {
                              isImageRequired: e.target.checked,
                            })
                          }
                          className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-slate-300 rounded"
                        />
                        <Image className="w-4 h-4 text-slate-500 group-hover:text-slate-700" />
                        <span className="text-sm text-slate-700 group-hover:text-slate-900">
                          Image Required
                        </span>
                      </label>

                      <label className="flex items-center gap-2 cursor-pointer group">
                        <input
                          type="checkbox"
                          checked={question.isCommentRequired}
                          onChange={(e) =>
                            updateQuestion(currentSection.id, question.id, {
                              isCommentRequired: e.target.checked,
                            })
                          }
                          className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-slate-300 rounded"
                        />
                        <MessageSquare className="w-4 h-4 text-slate-500 group-hover:text-slate-700" />
                        <span className="text-sm text-slate-700 group-hover:text-slate-900">
                          Comment Required
                        </span>
                      </label>
                    </div>
                  </div>
                ))}

                {/* Add Question Card */}
                <div
                  onClick={() => addQuestion(currentSection.id)}
                  className="gap-3 text-slate-600 group-hover:text-slate-800 font-medium text-lg border-2 border-dashed border-slate-300 rounded-xl p-8 flex items-center justify-center hover:border-slate-400 hover:bg-slate-50 transition-all duration-200 cursor-pointer group"
                >
                  <Plus className="w-6 h-6" />
                  Add New Question
                </div>
              </div>
            </div>
          ) : null}

          {/* Bottom Actions */}
          <div className="border-t border-slate-100 p-6">
            {/* Navigation Controls */}
            {checklistData.sections.length > 0 && (
              <div className="flex justify-between items-center mb-6">
                <button
                  onClick={goToPreviousSection}
                  disabled={currentSectionIndex === 0}
                  className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-200 ${
                    currentSectionIndex === 0
                      ? "text-slate-300 cursor-not-allowed"
                      : "text-slate-600 hover:text-slate-800 hover:bg-slate-100"
                  }`}
                >
                  <ChevronLeft className="w-5 h-5" />
                  Previous Section
                </button>

                <div className="flex items-center gap-4 px-6 py-3 bg-slate-100 rounded-xl">
                  <Settings className="w-5 h-5 text-slate-500" />
                  <span className="font-medium text-slate-700">
                    Section {currentSectionIndex + 1} of{" "}
                    {checklistData.sections.length}
                  </span>
                </div>

                <button
                  onClick={goToNextSection}
                  disabled={
                    currentSectionIndex === checklistData.sections.length - 1
                  }
                  className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-200 ${
                    currentSectionIndex === checklistData.sections.length - 1
                      ? "text-slate-300 cursor-not-allowed"
                      : "text-slate-600 hover:text-slate-800 hover:bg-slate-100"
                  }`}
                >
                  Next Section
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}

            {/* Add Section Button */}
            <div className="text-center mt-20  ">
              <button
                onClick={addSection}
                className="flex items-center gap-3 px-8 py-4 bg-red-600 hover:bg-red-700 text-white rounded-xl font-semibold text-lg transition-all duration-200 shadow-lg hover:shadow-xl mx-auto"
              >
                <Plus className="w-6 h-6" />
                Add New Section
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChecklistCreationForm;
