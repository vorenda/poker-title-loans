import type { CollectionConfig } from 'payload'

export const CityPages: CollectionConfig = {
  slug: 'city-pages',
  admin: {
    useAsTitle: 'metaTitle',
    defaultColumns: ['metaTitle', 'slug', 'city', 'updatedAt'],
    group: 'Content',
    listSearchableFields: ['metaTitle', 'slug'],
  },
  access: {
    read: () => true,
    create: ({ req: { user } }) => Boolean(user),
    update: ({ req: { user } }) => Boolean(user),
    delete: ({ req: { user } }) => Boolean(user),
  },
  hooks: {
    beforeChange: [
      async ({ data, operation, req }) => {
        // Auto-generate slug from city relationship
        if (operation === 'create' && data?.city && !data?.slug) {
          const payload = req.payload
          try {
            const location = await payload.findByID({
              collection: 'locations',
              id: data.city,
            })
            if (location) {
              data.slug = `${location.city}-${location.stateCode}`
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, '-')
                .replace(/(^-|-$)/g, '')
            }
          } catch (error) {
            // If location not found, leave slug empty
          }
        }
        return data
      },
    ],
  },
  fields: [
    {
      name: 'city',
      type: 'relationship',
      relationTo: 'locations',
      required: true,
      admin: {
        description: 'Select the city/location for this page',
      },
    },
    {
      name: 'slug',
      type: 'text',
      unique: true,
      admin: {
        position: 'sidebar',
        description: 'URL-friendly identifier (auto-generated from city)',
      },
    },
    // SEO Fields
    {
      name: 'metaTitle',
      type: 'text',
      maxLength: 70,
      admin: {
        description: 'Page title for SEO (max 70 characters)',
      },
    },
    {
      name: 'metaDescription',
      type: 'textarea',
      maxLength: 160,
      admin: {
        description: 'Meta description for SEO (max 160 characters)',
      },
    },
    {
      name: 'heroImage',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description: 'Hero image - should be real branch photo, NOT stock!',
      },
    },
    // Anti-Doorway Content Sections
    {
      name: 'localProofContent',
      type: 'richText',
      admin: {
        description: 'Content proving local presence (landmarks, highways, local knowledge)',
      },
    },
    {
      name: 'servicesContent',
      type: 'richText',
      admin: {
        description: 'Services offered in this location with internal links to service pillar pages',
      },
    },
    {
      name: 'complianceContent',
      type: 'richText',
      admin: {
        description: 'State compliance information (YMYL requirements)',
      },
    },
    {
      name: 'testimonialsContent',
      type: 'richText',
      admin: {
        description: 'Local testimonials and reviews',
      },
    },
    // NAP (Name, Address, Phone)
    {
      name: 'napContent',
      type: 'group',
      label: 'NAP (Name, Address, Phone)',
      admin: {
        description: 'Business contact information - MUST use LOCAL area code!',
      },
      fields: [
        {
          name: 'businessName',
          type: 'text',
          admin: {
            description: 'Business name',
          },
        },
        {
          name: 'street',
          type: 'text',
          admin: {
            description: 'Street address',
          },
        },
        {
          name: 'cityStateZip',
          type: 'text',
          admin: {
            description: 'City, State ZIP',
          },
        },
        {
          name: 'phone',
          type: 'text',
          admin: {
            description: 'Phone number - MUST use LOCAL area code (NOT 1-800!)',
          },
        },
        {
          name: 'googleMapsUrl',
          type: 'text',
          admin: {
            description: 'Google Maps URL for directions',
          },
        },
      ],
    },
    // Related Content
    {
      name: 'nearbyLocations',
      type: 'relationship',
      relationTo: 'locations',
      hasMany: true,
      admin: {
        description: 'Nearby locations for "Also Serving" section',
      },
    },
    {
      name: 'faqs',
      type: 'array',
      admin: {
        description: 'Location-specific FAQs with local keywords',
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
    // Schema Markup
    {
      name: 'schemaMarkup',
      type: 'code',
      admin: {
        language: 'json',
        description: 'JSON-LD schema markup (FinancialService or LocalBusiness)',
      },
    },
    // Status
    {
      name: 'status',
      type: 'select',
      defaultValue: 'draft',
      options: [
        { label: 'Draft', value: 'draft' },
        { label: 'Published', value: 'published' },
      ],
      admin: {
        position: 'sidebar',
      },
    },
  ],
}
