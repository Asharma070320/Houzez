export const ROUTES = {
  PUBLIC: {
    SIGN_IN: "/signin",
  },
  PRIVATE: {
    DASHBOARD: "/dashboard",
    MAIN_CATEGORY: "/main-category",
    SUB_CATEGORY: "/sub-category",
    COMPANY: "/company",
    PROJECTS: "/projects",
    MATERIALS: "/materials",
    FORMS: "/forms",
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
      label: "Main Categories",
      icon: "FolderTree",
      path: ROUTES.PRIVATE.MAIN_CATEGORY,
    },
    {
      id: "sub-category",
      label: "Sub Categories",
      icon: "Layers3",
      path: ROUTES.PRIVATE.SUB_CATEGORY,
    },
    {
      id: "company",
      label: "Companies",
      icon: "Building2",
      path: ROUTES.PRIVATE.COMPANY,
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
      id: "forms",
      label: "Forms/Checklists",
      icon: "ClipboardList",
      path: ROUTES.PRIVATE.FORMS,
    },
  ];

  if (userRole === "super_user") {
    return allItems.filter((item) =>
      ["projects", "materials", "dashboard"].includes(item.id)
    );
  }

  return allItems;
};
