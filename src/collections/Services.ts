import type { CollectionConfig } from 'payload'

export const Services: CollectionConfig = {
  slug: 'services',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'slug', 'updatedAt'],
    group: 'Content',
  },
  access: {
    read: () => true,
    create: ({ req: { user } }) => Boolean(user),
    update: ({ req: { user } }) => Boolean(user),
    delete: ({ req: { user } }) => Boolean(user),
  },
  hooks: {
    beforeChange: [
      ({ data, operation }) => {
        // Auto-generate slug from name
        if (operation === 'create' && data?.name && !data?.slug) {
          data.slug = data.name
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/(^-|-$)/g, '')
        }
        return data
      },
    ],
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
      admin: {
        description: 'Name of the title loan service',
      },
    },
    {
      name: 'slug',
      type: 'text',
      unique: true,
      admin: {
        position: 'sidebar',
        description: 'URL-friendly identifier (auto-generated from name)',
      },
    },
    {
      name: 'shortDescription',
      type: 'text',
      maxLength: 200,
      admin: {
        description: 'Brief description for listings and previews',
      },
    },
    {
      name: 'longDescription',
      type: 'richText',
      admin: {
        description: 'Detailed service description',
      },
    },
    {
      name: 'benefits',
      type: 'array',
      admin: {
        description: 'List of service benefits',
      },
      fields: [
        {
          name: 'benefit',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'process',
      type: 'array',
      admin: {
        description: 'Step-by-step process for obtaining this service',
      },
      fields: [
        {
          name: 'step',
          type: 'number',
          required: true,
          admin: {
            description: 'Step number',
          },
        },
        {
          name: 'title',
          type: 'text',
          required: true,
        },
        {
          name: 'description',
          type: 'textarea',
        },
      ],
    },
    {
      name: 'faqs',
      type: 'array',
      admin: {
        description: 'Frequently asked questions about this service',
      },
      fields: [
        {
          name: 'question',
          type: 'text',
          required: true,
        },
        {
          name: 'answer',
          type: 'textarea',
          required: true,
        },
      ],
    },
    {
      name: 'loanAmounts',
      type: 'group',
      admin: {
        description: 'Loan amount ranges for this service',
      },
      fields: [
        {
          name: 'min',
          type: 'number',
          admin: {
            description: 'Minimum loan amount ($)',
          },
        },
        {
          name: 'max',
          type: 'number',
          admin: {
            description: 'Maximum loan amount ($)',
          },
        },
        {
          name: 'average',
          type: 'number',
          admin: {
            description: 'Average loan amount ($)',
          },
        },
      ],
    },
    {
      name: 'seoKeywords',
      type: 'array',
      admin: {
        description: 'SEO keywords for this service',
        position: 'sidebar',
      },
      fields: [
        {
          name: 'keyword',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description: 'Featured image for this service',
      },
    },
  ],
}
