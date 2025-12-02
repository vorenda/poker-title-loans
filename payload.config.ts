import { buildConfig, CollectionConfig } from 'payload'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { slateEditor } from '@payloadcms/richtext-slate'
import path from 'path'
import { fileURLToPath } from 'url'

// Import custom collections
import { Media } from './src/collections/Media'
import { Services } from './src/collections/Services'
import { Locations } from './src/collections/Locations'
import { StatePages } from './src/collections/StatePages'
import { CityPages } from './src/collections/CityPages'
import { Leads } from './src/collections/Leads'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

// Users collection with extended fields
const Users: CollectionConfig = {
  slug: 'users',
  auth: true,
  admin: {
    useAsTitle: 'email',
    group: 'Admin',
  },
  fields: [
    {
      name: 'email',
      type: 'email',
      required: true,
    },
    {
      name: 'name',
      type: 'text',
    },
    {
      name: 'role',
      type: 'select',
      options: [
        { label: 'Admin', value: 'admin' },
        { label: 'Editor', value: 'editor' },
        { label: 'Viewer', value: 'viewer' },
      ],
      defaultValue: 'editor',
      required: true,
    },
  ],
}

export default buildConfig({
  admin: {
    user: 'users',
    meta: {
      titleSuffix: ' - Poker Title Loans',
    },
  },
  collections: [
    Users,
    Media,
    Services,
    Locations,
    StatePages,
    CityPages,
    Leads,
  ],
  secret: process.env.PAYLOAD_SECRET || 'your-secret-key',
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URI || 'postgresql://postgres:password@localhost:5432/poker_title_loans',
    },
  }),
  editor: slateEditor({}),
  typescript: {
    outputFile: path.resolve(dirname, 'src/payload-types.ts'),
  },
  upload: {
    limits: {
      fileSize: 5000000, // 5MB
    },
  },
})
