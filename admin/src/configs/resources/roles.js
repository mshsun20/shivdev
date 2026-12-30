import { roles } from '../../data/roles';

export const rolesConfig = {
  "title": "Role master",
  "singular": "Role",
  "storageKey": "shivdev-admin-role-master",
  "basePath": "/role-master",
  "seed": "roles",
  "columns": [
    "id",
    "name",
    "code",
    "description",
    "privileges",
    "status"
  ],
  "fields": [
    {
      "name": "name",
      "label": "Role name",
      "type": "text",
      "required": true
    },
    {
      "name": "code",
      "label": "Role code",
      "type": "text",
      "required": true
    },
    {
      "name": "description",
      "label": "Description",
      "type": "textarea",
      "required": false
    },
    {
      "name": "privileges",
      "label": "Privilege count",
      "type": "number",
      "required": false
    },
    {
      "name": "status",
      "label": "Status",
      "type": "select",
      "required": true,
      "options": [
        "Active",
        "Inactive"
      ]
    }
  ]
};
