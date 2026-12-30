import { articles } from '../../data/articles';

export const articlesConfig = {
  "title": "Knowledge base",
  "singular": "Article",
  "storageKey": "shivdev-admin-content-knowledge-base",
  "basePath": "/content/knowledge-base",
  "seed": "articles",
  "columns": [
    "id",
    "title",
    "category",
    "author",
    "status",
    "views"
  ],
  "fields": [
    {
      "name": "title",
      "label": "Article title",
      "type": "text",
      "required": true
    },
    {
      "name": "category",
      "label": "Category",
      "type": "select",
      "required": true,
      "options": [
        "Getting started",
        "Guides",
        "Security",
        "Release notes"
      ]
    },
    {
      "name": "author",
      "label": "Author",
      "type": "text",
      "required": true
    },
    {
      "name": "status",
      "label": "Status",
      "type": "select",
      "required": true,
      "options": [
        "Draft",
        "Published",
        "Archived"
      ]
    },
    {
      "name": "summary",
      "label": "Summary",
      "type": "textarea",
      "required": false
    }
  ]
};
