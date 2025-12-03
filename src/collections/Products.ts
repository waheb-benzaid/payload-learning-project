import type { CollectionConfig } from 'payload'

export const Products: CollectionConfig = {
  slug: 'products',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'price', 'published'],
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    {
      name: 'price',
      type: 'number',
      required: true,
      access: {
        update: ({ req }) => req.user?.role === 'admin',
      },
    },
    { name: 'description', type: 'textarea' },
    {
      name: 'published',
      type: 'checkbox',
      defaultValue: false,
      access: {
        update: ({ req }) => req.user?.role === 'admin',
      },
    },
  ],
  access: {
    read: () => {
      return {
        published: {
          equals: true,
        },
      }
    },
    create: ({ req }) => !!req.user,
    update: ({ req }) => !!req.user,
    delete: ({ req }) => {
      if (req.user?.role === 'admin') return true
      return false
    },
  },
  hooks: {
    beforeChange: [
      ({ req, data }) => {
        if (req.user) {
          data.author = req.user.id
        }
        if (data.price < 0) {
          throw new Error('errors.priceNegative')
        }
        return data
      },
    ],
  },
}
