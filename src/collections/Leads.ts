import type { CollectionConfig } from 'payload'

export const Leads: CollectionConfig = {
  slug: 'leads',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'email', 'city', 'status', 'createdAt'],
    group: 'CRM',
    listSearchableFields: ['name', 'email', 'phone'],
  },
  access: {
    // Public can create leads (form submissions)
    create: () => true,
    // Only authenticated users can read/update/delete
    read: ({ req: { user } }) => Boolean(user),
    update: ({ req: { user } }) => Boolean(user),
    delete: ({ req: { user } }) => Boolean(user),
  },
  hooks: {
    afterChange: [
      async ({ doc, operation }) => {
        // Log new lead submissions
        if (operation === 'create') {
          console.log('New lead received:', {
            name: doc.name,
            email: doc.email,
            phone: doc.phone,
            city: doc.city,
          })

          // Optional: Send webhook notification
          if (process.env.WEBHOOK_NEW_LEAD) {
            try {
              await fetch(process.env.WEBHOOK_NEW_LEAD, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(doc),
              })
            } catch (error) {
              console.error('Failed to send lead webhook:', error)
            }
          }
        }
      },
    ],
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
      admin: {
        description: 'Full name of the lead',
      },
    },
    {
      name: 'email',
      type: 'email',
      required: true,
      admin: {
        description: 'Email address',
      },
    },
    {
      name: 'phone',
      type: 'text',
      admin: {
        description: 'Phone number',
      },
    },
    {
      name: 'city',
      type: 'relationship',
      relationTo: 'locations',
      admin: {
        description: 'City where the lead is located',
      },
    },
    {
      name: 'message',
      type: 'textarea',
      admin: {
        description: 'Message or notes from the lead',
      },
    },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'new',
      options: [
        { label: 'New', value: 'new' },
        { label: 'Contacted', value: 'contacted' },
        { label: 'Qualified', value: 'qualified' },
        { label: 'Closed', value: 'closed' },
      ],
      admin: {
        position: 'sidebar',
        description: 'Lead status in the sales pipeline',
      },
    },
    {
      name: 'source',
      type: 'text',
      admin: {
        position: 'sidebar',
        description: 'Source page URL where lead was captured',
        readOnly: true,
      },
    },
    {
      name: 'notes',
      type: 'textarea',
      admin: {
        description: 'Internal notes about this lead',
      },
    },
  ],
  timestamps: true,
}
