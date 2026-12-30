import { users } from '../../data/users';

export const usersConfig = {
  "title": "Users",
  "singular": "User",
  "storageKey": "shivdev-admin-users",
  "basePath": "/users",
  "seed": "users",
  "columns": [
    "id",
    "name",
    "email",
    "role",
    "status",
    "joined"
  ],
  "fields": [
    {
      "name": "name",
      "label": "Full name",
      "type": "text",
      "required": true
    },
    {
      "name": "email",
      "label": "Email address",
      "type": "email",
      "required": true
    },
    {
      "name": "role",
      "label": "Role",
      "type": "select",
      "required": true,
      "options": [
        "Administrator",
        "Editor",
        "Viewer"
      ]
    },
    {
      "name": "status",
      "label": "Status",
      "type": "select",
      "required": true,
      "options": [
        "Active",
        "Pending",
        "Inactive"
      ]
    },
    {
      "name": "joined",
      "label": "Joined date",
      "type": "date",
      "required": false
    }
  ]
};
