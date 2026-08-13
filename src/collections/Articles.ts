import type { CollectionConfig } from 'payload'

/**
 * Simple collection with NO upload fields.
 * When saving a document in this collection, the admin panel
 * sends the request as multipart/form-data even though there
 * are no files to upload. The expected behavior would be to
 * send as application/json since no File/Blob is present.
 */
export const Articles: CollectionConfig = {
  slug: 'articles',
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'subtitle', type: 'text' },
    { name: 'content', type: 'textarea' },
    { name: 'author', type: 'text' },
    { name: 'category', type: 'text' },
    {
      name: 'metadata',
      type: 'group',
      fields: [
        { name: 'color', type: 'text' },
        { name: 'visible', type: 'checkbox' },
      ],
    },
  ],
}
