import type { CollectionConfig } from 'payload'

export const Post: CollectionConfig = {
  slug: 'posts',
  labels: {
    singular: 'Post',
    plural: 'Posts',
  },
  admin: {
    useAsTitle: 'title',
  },
  timestamps: true,
  access: {
    read: () => {
      return {
        published: {
          equals: true,
        },
      }
    },
    update: ({ req, data }) => {
      if (req.user?.role === 'admin') return true

      return data.author === req.user?.id
    },
    delete: ({ req, data }) => {
      if (req.user?.role === 'admin') return true
      return data.author === req.user?.id
    },
    create: ({ req }) => !!req.user,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'content',
      type: 'richText',
      required: true,
    },
    {
      name: 'author',
      type: 'relationship',
      relationTo: 'users',
      required: true,
    },
    { name: 'published', type: 'checkbox', defaultValue: false },
  ],
}
