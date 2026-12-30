import { projects } from '../../data/projects';

export const projectsConfig = {
  "title": "Projects",
  "singular": "Project",
  "storageKey": "shivdev-admin-projects",
  "basePath": "/projects",
  "seed": "projects",
  "columns": [
    "id",
    "name",
    "category",
    "client",
    "status"
  ],
  "fields": [
    {
      "name": "name",
      "label": "Project name",
      "type": "text",
      "required": true
    },
    {
      "name": "category",
      "label": "Category",
      "type": "select",
      "required": true,
      "options": [
        "Web application",
        "AI platform",
        "Business platform",
        "Analytics"
      ]
    },
    {
      "name": "client",
      "label": "Client",
      "type": "text",
      "required": false
    },
    {
      "name": "status",
      "label": "Status",
      "type": "select",
      "required": true,
      "options": [
        "Draft",
        "In progress",
        "Published"
      ]
    },
    {
      "name": "featured",
      "label": "Featured project",
      "type": "checkbox",
      "required": false
    },
    {
      "name": "startDate",
      "label": "Start date",
      "type": "date",
      "required": false
    },
    {
      "name": "url",
      "label": "Project URL",
      "type": "url",
      "required": false
    },
    {
      "name": "description",
      "label": "Description",
      "type": "textarea",
      "required": false
    }
  ]
};
