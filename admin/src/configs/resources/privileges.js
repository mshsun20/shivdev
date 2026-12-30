import { privileges } from '../../data/privileges';

export const privilegesConfig = {
  "title": "Privilege master",
  "singular": "Privilege",
  "storageKey": "shivdev-admin-privilege-master",
  "basePath": "/privilege-master",
  "seed": "privileges",
  "columns": [
    "id",
    "name",
    "key",
    "description",
    "status"
  ],
  "fields": [
    {
      "name": "name",
      "label": "Privilege name",
      "type": "text",
      "required": true
    },
    {
      "name": "key",
      "label": "Privilege key",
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
