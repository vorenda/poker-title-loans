import type { CollectionConfig } from 'payload'

export const Locations: CollectionConfig = {
  slug: 'locations',
  admin: {
    useAsTitle: 'city',
    defaultColumns: ['city', 'stateCode', 'county', 'population'],
    group: 'Content',
    listSearchableFields: ['city', 'stateCode', 'county'],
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
        // Auto-generate slug from city and stateCode
        if (operation === 'create' && data?.city && data?.stateCode && !data?.slug) {
          data.slug = `${data.city}-${data.stateCode}`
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
      name: 'city',
      type: 'text',
      required: true,
      admin: {
        description: 'City name',
      },
    },
    {
      name: 'stateCode',
      type: 'text',
      required: true,
      maxLength: 2,
      admin: {
        description: 'Two-letter state code (e.g., FL, CA)',
      },
    },
    {
      name: 'stateName',
      type: 'text',
      admin: {
        description: 'Full state name (e.g., Florida, California)',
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
      name: 'county',
      type: 'text',
      admin: {
        description: 'County name for local SEO',
      },
    },
    {
      name: 'population',
      type: 'number',
      admin: {
        description: 'City population',
      },
    },
    {
      name: 'areaCode',
      type: 'text',
      maxLength: 3,
      admin: {
        description: 'Local phone area code (e.g., 305, 213)',
        position: 'sidebar',
      },
    },
    {
      name: 'localFacts',
      type: 'group',
      label: 'Local Facts (Anti-Doorway Content)',
      admin: {
        description: 'Local facts to prove genuine local presence and avoid doorway page penalties',
      },
      fields: [
        {
          name: 'landmarks',
          type: 'array',
          admin: {
            description: 'Notable local landmarks (e.g., "Space Needle", "Golden Gate Bridge")',
          },
          fields: [
            {
              name: 'name',
              type: 'text',
              required: true,
            },
          ],
        },
        {
          name: 'highways',
          type: 'array',
          admin: {
            description: 'Major highways serving the area (e.g., "I-95", "US-1", "FL-826")',
          },
          fields: [
            {
              name: 'name',
              type: 'text',
              required: true,
            },
          ],
        },
        {
          name: 'exits',
          type: 'array',
          admin: {
            description: 'Notable highway exits (e.g., "Exit 12A", "Exit 54B")',
          },
          fields: [
            {
              name: 'name',
              type: 'text',
              required: true,
            },
          ],
        },
        {
          name: 'neighboringTowns',
          type: 'array',
          admin: {
            description: 'Nearby towns for "Also serving" section',
          },
          fields: [
            {
              name: 'name',
              type: 'text',
              required: true,
            },
          ],
        },
        {
          name: 'description',
          type: 'textarea',
          admin: {
            description: 'Local description using landmarks, highways, and local knowledge naturally',
          },
        },
      ],
    },
  ],
}
