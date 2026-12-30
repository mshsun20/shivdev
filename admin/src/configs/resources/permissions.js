import { permissions } from '../../data/permissions';

export const permissionsConfig = {
  "title": "Permission master",
  "singular": "Permission",
  "storageKey": "shivdev-admin-permission-master",
  "basePath": "/permission-master",
  "seed": "permissions",
  "columns": [
    "id",
    "name",
    "key",
    "module",
    "method",
    "status"
  ],
  "fields": [
    {
      "name": "name",
      "label": "Permission name",
      "type": "text",
      "required": true
    },
    {
      "name": "key",
      "label": "Permission key",
      "type": "text",
      "required": true
    },
    {
      "name": "module",
      "label": "Module",
      "type": "text",
      "required": true
    },
    {
      "name": "method",
      "label": "HTTP method",
      "type": "select",
      "required": true,
      "options": [
        "GET",
        "POST",
        "PUT",
        "PATCH",
        "DELETE"
      ]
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
