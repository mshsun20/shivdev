import { inquiries } from '../../data/inquiries';

export const inquiriesConfig = {
  "title": "Inquiries",
  "singular": "Inquiry",
  "storageKey": "shivdev-admin-inquiries",
  "basePath": "/inquiries",
  "seed": "inquiries",
  "columns": [
    "id",
    "name",
    "email",
    "subject",
    "receivedAt",
    "status"
  ],
  "fields": [
    {
      "name": "name",
      "label": "Contact name",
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
      "name": "subject",
      "label": "Subject",
      "type": "text",
      "required": true
    },
    {
      "name": "receivedAt",
      "label": "Received date",
      "type": "date",
      "required": false
    },
    {
      "name": "status",
      "label": "Status",
      "type": "select",
      "required": true,
      "options": [
        "New",
        "In progress",
        "Resolved"
      ]
    },
    {
      "name": "message",
      "label": "Message",
      "type": "textarea",
      "required": false
    }
  ]
};
