import { apiClients } from '../../data/apiClients';

export const apiClientsConfig = {
  "title": "API clients",
  "singular": "API client",
  "storageKey": "shivdev-admin-api-client-master",
  "basePath": "/api-client-master",
  "seed": "apiClients",
  "columns": [
    "id",
    "name",
    "clientId",
    "environment",
    "owner",
    "status"
  ],
  "fields": [
    {
      "name": "name",
      "label": "Client name",
      "type": "text",
      "required": true
    },
    {
      "name": "clientId",
      "label": "Client identifier",
      "type": "text",
      "required": true
    },
    {
      "name": "environment",
      "label": "Environment",
      "type": "select",
      "required": true,
      "options": [
        "Development",
        "Quality",
        "Production"
      ]
    },
    {
      "name": "owner",
      "label": "Owner",
      "type": "text",
      "required": true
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
    }
  ]
};
