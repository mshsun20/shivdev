import { districts } from '../../data/districts';

export const districtsConfig = {
  "title": "District master",
  "singular": "District",
  "storageKey": "shivdev-admin-district-master",
  "basePath": "/district-master",
  "seed": "districts",
  "columns": [
    "id",
    "district",
    "state",
    "code",
    "region",
    "status"
  ],
  "fields": [
    {
      "name": "district",
      "label": "District name",
      "type": "text",
      "required": true
    },
    {
      "name": "state",
      "label": "State",
      "type": "text",
      "required": true
    },
    {
      "name": "code",
      "label": "District code",
      "type": "text",
      "required": true
    },
    {
      "name": "region",
      "label": "Region",
      "type": "select",
      "required": true,
      "options": [
        "East",
        "West",
        "North",
        "South"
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
