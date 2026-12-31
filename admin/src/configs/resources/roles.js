// import fetchApiData from "../fetchApiData";
import axiosInstance from "../axiosInstance";

export const rolesConfig = {
  title: "Role master",
  singular: "Role",
  storageKey: "shivdev-admin-role-master",
  basePath: "/role-master",

  // Used only as fallback/demo data.
  // Actual records will come from the backend API.
  seed: async () => {
    try {
      const response = await axiosInstance.get("/roles");
      const data = response.data?.data;

      if (!Array.isArray(data)) {
        throw new Error(`Invalid API response from roles api`);
      }

      return data?.map((item, index) => ({
        id: index + 1, // Assign a unique ID based on the index
        ...item,
      }));
    } catch (error) {
      console.error(`Error fetching data from roles api:`, error);
      throw error;
    }
  },

  // API configuration
  api: {
    enabled: true,
    endpoint: "/roles"
  },

  columns: [
    "id",
    "name",
    "description",
    "heirarchy",
    "status"
  ],

  fields: [
    {
      name: "name",
      label: "Role name",
      type: "text",
      required: true
    },
    {
      name: "description",
      label: "Description",
      type: "textarea",
      required: false
    },
    {
      name: "heirarchy",
      label: "Role hierarchy",
      type: "number",
      required: true
    },
    {
      name: "status",
      label: "Status",
      type: "select",
      required: true,
      options: ["Active", "Inactive"]
    }
  ]
};
