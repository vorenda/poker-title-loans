import type { CollectionConfig } from 'payload'

export const StatePages: CollectionConfig = {
  slug: 'state-pages',
  admin: {
    useAsTitle: 'state',
    defaultColumns: ['state', 'stateCode', 'legalStatus', 'updatedAt'],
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
        // Auto-generate slug from state name
        if (operation === 'create' && data?.state && !data?.slug) {
          data.slug = data.state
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
      name: 'state',
      type: 'text',
      required: true,
      admin: {
        description: 'Full state name (e.g., Florida, California)',
      },
    },
    {
      name: 'stateCode',
      type: 'text',
      required: true,
      unique: true,
      maxLength: 2,
      admin: {
        description: 'Two-letter state code (e.g., FL, CA)',
      },
    },
    {
      name: 'slug',
      type: 'text',
      unique: true,
      admin: {
        position: 'sidebar',
        description: 'URL-friendly identifier (auto-generated)',
      },
    },
    {
      name: 'legalStatus',
      type: 'text',
      admin: {
        description: 'Legal status of title loans in this state',
      },
    },
    {
      name: 'regulations',
      type: 'group',
      label: 'State Regulations (YMYL Compliance)',
      admin: {
        description: 'State-specific regulations for title loans',
      },
      fields: [
        {
          name: 'aprCap',
          type: 'text',
          admin: {
            description: 'Maximum APR allowed (e.g., "No cap", "36%")',
          },
        },
        {
          name: 'maxLoanAmount',
          type: 'text',
          admin: {
            description: 'Maximum loan amount allowed',
          },
        },
        {
          name: 'minLoanTerm',
          type: 'text',
          admin: {
            description: 'Minimum loan term required',
          },
        },
        {
          name: 'maxLoanTerm',
          type: 'text',
          admin: {
            description: 'Maximum loan term allowed',
          },
        },
        {
          name: 'licensingRequired',
          type: 'checkbox',
          defaultValue: true,
          admin: {
            description: 'Whether lenders must be licensed',
          },
        },
        {
          name: 'regulatoryBody',
          type: 'text',
          admin: {
            description: 'State regulatory agency (e.g., "Florida Office of Financial Regulation")',
          },
        },
        {
          name: 'regulatoryUrl',
          type: 'text',
          admin: {
            description: 'URL to regulatory agency website',
          },
        },
        {
          name: 'rolloverRestrictions',
          type: 'text',
          admin: {
            description: 'Restrictions on loan rollovers',
          },
        },
        {
          name: 'repossessionRules',
          type: 'textarea',
          admin: {
            description: 'Rules governing vehicle repossession',
          },
        },
      ],
    },
    {
      name: 'consumerProtections',
      type: 'array',
      admin: {
        description: 'Consumer protection laws and rights in this state',
      },
      fields: [
        {
          name: 'protection',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'requiredDisclaimers',
      type: 'array',
      admin: {
        description: 'Required legal disclaimers for this state (YMYL compliance)',
      },
      fields: [
        {
          name: 'disclaimer',
          type: 'textarea',
          required: true,
        },
      ],
    },
    {
      name: 'cityPageContent',
      type: 'richText',
      admin: {
        description: 'Pre-written content for city pages in this state',
      },
    },
    {
      name: 'sources',
      type: 'array',
      admin: {
        description: 'Research sources for E-E-A-T compliance',
        position: 'sidebar',
      },
      fields: [
        {
          name: 'source',
          type: 'text',
          required: true,
        },
      ],
    },
  ],
}
