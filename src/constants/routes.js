export const ROUTES = {
  PUBLIC: {
    SIGN_IN: "/signin",
  },
  PRIVATE: {
    DASHBOARD: "/dashboard",
    REPORT: "/report",
    REPORT_SOCM: "/report/:projectId/socm",
    REPORT_SOCM_SOCMDETAILS: "/report/:projectId/socm/:socmId",
    REPORT_SOCM_SOCM_EDIT: "/report/:projectId/socm/edit/:socmId",
    REPORT_MAR: "/report/:projectId/mar",
    REPORT_MIR: "/report/:projectId/mir",
    REPORT_WMS: "/report/:projectId/wms",
    REPORT_NCR: "/report/:projectId/ncr",
    REPORT_WIR: "/report/:projectId/wir",
    MAIN_CATEGORY: "/main-category",
    SUB_CATEGORY: "/sub-category",
    COMPANY: "/company",
    PROJECTS: "/projects",
    PROJECT_DETAILS: "/projects/:projectId",
    PROJECT_TAB: "/projects/:projectId/:tab",
    PROJECT_CONFIG: "/projects/:projectId/configuration/:configTab",
    MATERIALS: "/materials",
    FLOORLAYOUT: "/floor-layout",
    FORMS: "/forms",
    LOCATION: "/location-area",
    DEFECTS: "/defects",
    DICTIONARY: "/predictive-dictionary",
    PAYMENTS: "/payments-plans",
    SOPS_ITP_MS: "/sops-itps-ms",
    PREVENTION: "/preventive-action",
    ROOT_CAUSE: "/root-cause",
    BROADCAST: "/broadcast",
    SETTINGS: "/settings",
    USERS: "/users",
    LEARNINGS: "/learnings",
    EMAIL_TEMPLATES: "/email-templates",
    REPORT_STYLES: "/report-styles",
    ACTIVITY: "/activity",
    QMS: "/qms",
    MANAGE_CHECKLIST: "/manage-checklist",
  },
  HOME: "/",
  NOT_FOUND: "*",
};

// Navigation Items Generator
export const getNavItems = (userRole) => {
  const allItems = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: "BarChart3",
      path: ROUTES.PRIVATE.DASHBOARD,
    },
    {
      id: "main-category",
      label: "Category",
      icon: "FolderTree",
      path: ROUTES.PRIVATE.MAIN_CATEGORY,
    },
    {
      id: "sub-category",
      label: "Sub Category",
      icon: "Layers3",
      path: ROUTES.PRIVATE.SUB_CATEGORY,
    },
    {
      id: "company",
      label: "Company",
      icon: "Building2",
      path: ROUTES.PRIVATE.COMPANY,
    },
    {
      id: "floorlayout",
      label: "Floor Layouts",
      icon: "LayoutTemplate",
      path: ROUTES.PRIVATE.FLOORLAYOUT,
    },

    {
      id: "activity",
      label: "Activity",
      icon: "SquareActivity",
      path: ROUTES.PRIVATE.ACTIVITY,
    },
    {
      id: "projects",
      label: "Projects",
      icon: "ClipboardList",
      path: ROUTES.PRIVATE.PROJECTS,
    },
    {
      id: "materials",
      label: "Materials/Items",
      icon: "Package",
      path: ROUTES.PRIVATE.MATERIALS,
    },
    {
      id: "prevention",
      label: "Preventive Action",
      icon: "ShieldCheck",
      path: ROUTES.PRIVATE.PREVENTION,
    },
    {
      id: "root-cause",
      label: "Root Cause",
      icon: "Search",
      path: ROUTES.PRIVATE.ROOT_CAUSE,
    },
    {
      id: "forms",
      label: "Forms/Checklists",
      icon: "ClipboardList",
      path: ROUTES.PRIVATE.FORMS,
    },

    {
      id: "defects",
      label: "Defects",
      icon: "AlertCircle",
      path: ROUTES.PRIVATE.DEFECTS,
    },
    {
      id: "report",
      label: "Report",
      icon: "BarChart3",
      path: ROUTES.PRIVATE.REPORT,
    },
    {
      id: "users",
      label: "Users",
      icon: "Users2",
      path: ROUTES.PRIVATE.USERS,
    },
    {
      id: "location",
      label: "Location / Area",
      icon: "MapPin",
      path: ROUTES.PRIVATE.LOCATION,
    },
    {
      id: "dictionary",
      label: "Predictive Dictionary",
      icon: "Book",
      path: ROUTES.PRIVATE.DICTIONARY,
    },
    {
      id: "payments",
      label: "Payments & Plans",
      icon: "CreditCard",
      path: ROUTES.PRIVATE.PAYMENTS,
    },
    {
      id: "sops-itp-ms",
      label: "SOPs / ITPs / MS",
      icon: "FileText",
      path: ROUTES.PRIVATE.SOPS_ITP_MS,
    },
    {
      id: "broadcast",
      label: "Broadcast",
      icon: "Megaphone",
      path: ROUTES.PRIVATE.BROADCAST,
    },
    {
      id: "settings",
      label: "Settings",
      icon: "Settings",
      path: ROUTES.PRIVATE.SETTINGS,
    },
    {
      id: "learnings",
      label: "Learnings",
      icon: "GraduationCap",
      path: ROUTES.PRIVATE.LEARNINGS,
    },
    {
      id: "email-templates",
      label: "Email Templates",
      icon: "Mail",
      path: ROUTES.PRIVATE.EMAIL_TEMPLATES,
    },
    {
      id: "report-styles",
      label: "Report Styles",
      icon: "FileBarChart",
      path: ROUTES.PRIVATE.REPORT_STYLES,
    },
    {
      id: "qms",
      label: "QMS",
      icon: "ClipboardCheck",
      path: ROUTES.PRIVATE.QMS,
    },
  ];

  console.log("userRole", userRole);
  // Role-based filtering (adjust logic as needed)
  if (userRole === "clientadmin") {
    return allItems.filter((item) =>
      ["dashboard", "projects"].includes(item.id)
    );
  }

  return allItems;
};
