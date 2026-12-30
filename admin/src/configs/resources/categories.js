import { categories } from '../../data/categories';

export const categoriesConfig = {
  "title": "Knowledge base categories",
  "singular": "Category",
  "storageKey": "shivdev-admin-kb-category-master",
  "basePath": "/kb-category-master",
  "seed": "categories",
  "columns": [
    "id",
    "name",
    "slug",
    "description",
    "articles",
    "status"
  ],
  "fields": [
    {
      "name": "name",
      "label": "Category name",
      "type": "text",
      "required": true
    },
    {
      "name": "slug",
      "label": "Slug",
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
      "name": "articles",
      "label": "Article count",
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
