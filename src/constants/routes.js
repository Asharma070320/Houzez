export const ROUTES = {
  PUBLIC: {
    SIGN_IN: "/signin",
  },
  PRIVATE: {
    DASHBOARD: "/dashboard",
    QMS: "/qms",

    REPORT_SOCM: "/qms/:projectId/socm",
    REPORT_SOCM_SOCMDETAILS: "/qms/:projectId/socm/:socmId",
    REPORT_SOCM_SOCM_EDIT: "/qms/:projectId/socm/edit/:socmId",
    REPORT_MAR: "/qms/:projectId/mar",
    REPORT_MIR: "/qms/:projectId/mir",
    REPORT_MIR_MIRDETAILS: "/qms/:projectId/mir/:mirId",
    REPORT_WMS: "/qms/:projectId/wms",
    REPORT_NCR: "/qms/:projectId/ncr",
    REPORT_NCR_NCRDETAILS: "/qms/:projectId/ncr/:ncrId",
    REPORT_WIR: "/qms/:projectId/wir",
    REPORT_MIR_WIRDETAILS: "/qms/:projectId/wir/:wirId",
    REPORT_LEARNING: "/qms/:projectId/learnings",
    REPORT_GOODPRACTICES: "/qms/:projectId/goodpractices",
    REPORT_CONCRETE: "/qms/:projectId/concrete",
    REPORT_QUALITYISSUE: "/qms/:projectId/qualityissue",
    REPORT_TRAININGRECORDS: "/qms/:projectId/trainingrecords",
    REPORT_CHECKLISTS: "/qms/:projectId/checklists",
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
    SOPS_ITP_MS: "/sops-itps-ms",
    LOCATION: "/location-area",
    DEFECTS: "/defects",
    DICTIONARY: "/predictive-dictionary",
    PAYMENTS: "/payments-plans",
    PREVENTION: "/preventive-action",
    ROOT_CAUSE: "/root-cause",
    BROADCAST: "/broadcast",
    SETTINGS: "/settings",
    USERS: "/users",
    LEARNINGS: "/learnings",
    EMAIL_TEMPLATES: "/email-templates",
    REPORT_STYLES: "/report-styles",
    ACTIVITY: "/activity",
    PROJECT_DASHBOARD: "/dashboard/:projectId",
    // QMS: "/qms",
    ANALYTICS_DASHBOARD: "/qms/analyticsdashboard/:projectId",
    PROJECT_ASSESSMENT_DASHBOARD:
      "/qms/analyticsdashboard/projectassessment/:projectId",
    MANAGE_CHECKLIST: "/manage-checklist",
    GET_IN_TOUCH: "/get-in-touch",
    FAQ: "/faq",
    ABOUT_US: "/about-us",
    EMAIL_CENTER: "/emailCenter",
    PROJECT_MILESTONE: "/projectmilestone",
  },
  HOME: "/",
  NOT_FOUND: "*",
};

// Navigation Items Generator
// export const getNavItems = (userRole) => {
//   const allItems = [
//     {
//       id: "dashboard",
//       label: "Dashboard",
//       icon: "BarChart3",
//       path: ROUTES.PRIVATE.DASHBOARD,
//     },
//     {
//       id: "main-category",
//       label: "Category",
//       icon: "FolderTree",
//       path: ROUTES.PRIVATE.MAIN_CATEGORY,
//     },
//     {
//       id: "sub-category",
//       label: "Sub Category",
//       icon: "Layers3",
//       path: ROUTES.PRIVATE.SUB_CATEGORY,
//     },
//     {
//       id: "company",
//       label: "Company",
//       icon: "Building2",
//       path: ROUTES.PRIVATE.COMPANY,
//     },
//     {
//       id: "floorlayout",
//       label: "Floor Layouts",
//       icon: "LayoutTemplate",
//       path: ROUTES.PRIVATE.FLOORLAYOUT,
//     },

//     {
//       id: "activity",
//       label: "Activity",
//       icon: "SquareActivity",
//       path: ROUTES.PRIVATE.ACTIVITY,
//     },
//     {
//       id: "projects",
//       label: "Projects",
//       icon: "ClipboardList",
//       path: ROUTES.PRIVATE.PROJECTS,
//     },
//     {
//       id: "materials",
//       label: "Materials/Items",
//       icon: "Package",
//       path: ROUTES.PRIVATE.MATERIALS,
//     },
//     {
//       id: "prevention",
//       label: "Preventive Action",
//       icon: "ShieldCheck",
//       path: ROUTES.PRIVATE.PREVENTION,
//     },
//     {
//       id: "root-cause",
//       label: "Root Cause",
//       icon: "Search",
//       path: ROUTES.PRIVATE.ROOT_CAUSE,
//     },
//     {
//       id: "forms",
//       label: "Forms/Checklists",
//       icon: "ClipboardList",
//       path: ROUTES.PRIVATE.FORMS,
//     },

//     {
//       id: "defects",
//       label: "Defects",
//       icon: "AlertCircle",
//       path: ROUTES.PRIVATE.DEFECTS,
//     },
//     {
//       id: "qms",
//       label: "QMS",
//       icon: "BarChart3",
//       path: ROUTES.PRIVATE.QMS,
//     },
//     {
//       id: "sops-itp-ms",
//       label: "SOPs / ITPs / MS",
//       icon: "FileText",
//       path: ROUTES.PRIVATE.SOPS_ITP_MS,
//     },
//     {
//       id: "users",
//       label: "Users",
//       icon: "Users2",
//       path: ROUTES.PRIVATE.USERS,
//     },
//     // {
//     //   id: "location",
//     //   label: "Location / Area",
//     //   icon: "MapPin",
//     //   path: ROUTES.PRIVATE.LOCATION,
//     // },
//     {
//       id: "dictionary",
//       label: "Predictive Dictionary",
//       icon: "Book",
//       path: ROUTES.PRIVATE.DICTIONARY,
//     },
//     // {
//     //   id: "payments",
//     //   label: "Payments & Plans",
//     //   icon: "CreditCard",
//     //   path: ROUTES.PRIVATE.PAYMENTS,
//     // },

//     // {
//     //   id: "broadcast",
//     //   label: "Broadcast",
//     //   icon: "Megaphone",
//     //   path: ROUTES.PRIVATE.BROADCAST,
//     // },
//     {
//       id: "settings",
//       label: "Settings",
//       icon: "Settings",
//       path: ROUTES.PRIVATE.SETTINGS,
//     },
//     {
//       id: "getInTouch",
//       label: "GetInTouch",
//       icon: "Users2",
//       path: ROUTES.PRIVATE.GET_IN_TOUCH,
//     },
//     // {
//     //   id: "learnings",
//     //   label: "Learnings",
//     //   icon: "GraduationCap",
//     //   path: ROUTES.PRIVATE.LEARNINGS,
//     // },
//     // {
//     //   id: "email-templates",
//     //   label: "Email Templates",
//     //   icon: "Mail",
//     //   path: ROUTES.PRIVATE.EMAIL_TEMPLATES,
//     // },
//     // {
//     //   id: "report-styles",
//     //   label: "Report Styles",
//     //   icon: "FileBarChart",
//     //   path: ROUTES.PRIVATE.REPORT_STYLES,
//     // },
//   ];

//   console.log("userRole", userRole);
//   // Role-based filtering (adjust logic as needed)
//   if (userRole === "clientadmin") {
//     return allItems.filter((item) =>
//       ["dashboard", "projects", "qms"].includes(item.id)
//     );
//   }

//   return allItems;
// };
export const getNavItems = (userRole) => {
  const allItems = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: "BarChart3",
      path: ROUTES.PRIVATE.DASHBOARD,
      roles: ["clientadmin", "superadmin"], // both can see
    },
    {
      id: "main-category",
      label: "Category",
      icon: "FolderTree",
      path: ROUTES.PRIVATE.MAIN_CATEGORY,
      roles: ["superadmin"], // only superadmin
    },
    {
      id: "sub-category",
      label: "Sub Category",
      icon: "Layers3",
      path: ROUTES.PRIVATE.SUB_CATEGORY,
      roles: ["superadmin"],
    },
    {
      id: "company",
      label: "Company",
      icon: "Building2",
      path: ROUTES.PRIVATE.COMPANY,
      roles: ["superadmin"],
    },
    {
      id: "floorlayout",
      label: "Floor Layouts",
      icon: "LayoutTemplate",
      path: ROUTES.PRIVATE.FLOORLAYOUT,
      roles: ["superadmin"],
    },
    {
      id: "activity",
      label: "Activity",
      icon: "SquareActivity",
      path: ROUTES.PRIVATE.ACTIVITY,
      roles: ["superadmin"],
    },
    {
      id: "projects",
      label: "Projects",
      icon: "ClipboardList",
      path: ROUTES.PRIVATE.PROJECTS,
      roles: ["clientadmin", "superadmin"], // both
    },
    {
      id: "materials",
      label: "Materials/Items",
      icon: "Package",
      path: ROUTES.PRIVATE.MATERIALS,
      roles: ["superadmin"],
    },
    {
      id: "prevention",
      label: "Preventive Action",
      icon: "ShieldCheck",
      path: ROUTES.PRIVATE.PREVENTION,
      roles: ["superadmin"],
    },
    {
      id: "root-cause",
      label: "Root Cause",
      icon: "Search",
      path: ROUTES.PRIVATE.ROOT_CAUSE,
      roles: ["superadmin"],
    },
    {
      id: "forms",
      label: "Forms/Checklists",
      icon: "ClipboardList",
      path: ROUTES.PRIVATE.FORMS,
      roles: ["superadmin"],
    },
    {
      id: "defects",
      label: "Defects",
      icon: "AlertCircle",
      path: ROUTES.PRIVATE.DEFECTS,
      roles: ["superadmin"],
    },
    {
      id: "qms",
      label: "QMS",
      icon: "BarChart3",
      path: ROUTES.PRIVATE.QMS,
      roles: ["clientadmin", "superadmin"], // both
    },
    {
      id: "sops-itp-ms",
      label: "SOPs / ITPs / MS",
      icon: "FileText",
      path: ROUTES.PRIVATE.SOPS_ITP_MS,
      roles: ["superadmin"],
    },
    {
      id: "users",
      label: "Users",
      icon: "Users2",
      path: ROUTES.PRIVATE.USERS,
      roles: ["superadmin"],
    },
    {
      id: "dictionary",
      label: "Predictive Dictionary",
      icon: "Book",
      path: ROUTES.PRIVATE.DICTIONARY,
      roles: ["superadmin"],
    },
    {
      id: "projectmilestone",
      label: "Project Milestone",
      icon: "Milestone",
      path: ROUTES.PRIVATE.PROJECT_MILESTONE,
      roles: ["superadmin"],
    },
    {
      id: "settings",
      label: "Settings",
      icon: "Settings",
      path: ROUTES.PRIVATE.SETTINGS,
      roles: ["clientadmin"],
    },
    {
      id: "getInTouch",
      label: "GetInTouch",
      icon: "Users2",
      path: ROUTES.PRIVATE.GET_IN_TOUCH,
      roles: ["clientadmin", "superadmin"],
    },
    {
      id: "faq",
      label: "FAQ",
      icon: "CircleQuestionMark",
      path: ROUTES.PRIVATE.FAQ,
      roles: ["superadmin"],
    },
    {
      id: "aboutUs",
      label: "AboutUs",
      icon: "Users2",
      path: ROUTES.PRIVATE.ABOUT_US,
      roles: ["superadmin"],
    },

    // {
    //   id: "analyticsdashboard",
    //   label: "AnalyticsDashboard",
    //   icon: "Users2",
    //   path: ROUTES.PRIVATE.ANALYTICS_DASHBOARD,
    //   roles: ["clientadmin"],
    // },
    // {
    //   id: "payments",
    //   label: "Payments & Plans",
    //   icon: "CreditCard",
    //   path: ROUTES.PRIVATE.PAYMENTS,
    // },
    // {
    //   id: "broadcast",
    //   label: "Broadcast",
    //   icon: "Megaphone",
    //   path: ROUTES.PRIVATE.BROADCAST,
    // },

    // 🔹 Example of a new section only for clientadmin
    // {
    //   id: "client-reports",
    //   label: "Client Reports",
    //   icon: "FileChart",
    //   path: "/client-reports",
    //   roles: ["clientadmin"], // 🚀 only clientadmin can see this
    // },
  ];

  // Filter based on role
  return allItems.filter((item) => item.roles.includes(userRole));
};
