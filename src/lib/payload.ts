import { getPayload as getPayloadClient } from 'payload'
import config from '@/payload-config'

// Get Payload client instance
export async function getPayload() {
  return getPayloadClient({ config })
}

// Get all published services
export async function getServices() {
  const payload = await getPayload()

  const services = await payload.find({
    collection: 'services',
    limit: 100,
  })

  return services.docs
}

// Get single service by slug
export async function getServiceBySlug(slug: string) {
  const payload = await getPayload()

  const services = await payload.find({
    collection: 'services',
    where: {
      slug: { equals: slug },
    },
    depth: 2,
  })

  return services.docs[0] || null
}

// Get all locations
export async function getLocations() {
  const payload = await getPayload()

  const locations = await payload.find({
    collection: 'locations',
    limit: 500,
  })

  return locations.docs
}

// Get locations by state
export async function getLocationsByState(stateCode: string) {
  const payload = await getPayload()

  const locations = await payload.find({
    collection: 'locations',
    where: {
      stateCode: { equals: stateCode.toUpperCase() },
    },
    limit: 100,
  })

  return locations.docs
}

// Get single location by slug
export async function getLocationBySlug(slug: string) {
  const payload = await getPayload()

  const locations = await payload.find({
    collection: 'locations',
    where: {
      slug: { equals: slug },
    },
    depth: 2,
  })

  return locations.docs[0] || null
}

// Get all state pages
export async function getStatePages() {
  const payload = await getPayload()

  const statePages = await payload.find({
    collection: 'state-pages',
    limit: 100,
  })

  return statePages.docs
}

// Get state page by state code
export async function getStatePageByCode(stateCode: string) {
  const payload = await getPayload()

  const statePages = await payload.find({
    collection: 'state-pages',
    where: {
      stateCode: { equals: stateCode.toUpperCase() },
    },
    depth: 2,
  })

  return statePages.docs[0] || null
}

// Get all city pages
export async function getCityPages() {
  const payload = await getPayload()

  const cityPages = await payload.find({
    collection: 'city-pages',
    where: {
      status: { equals: 'published' },
    },
    limit: 500,
    depth: 2, // Include related locations
  })

  return cityPages.docs
}

// Get city page by slug
export async function getCityPageBySlug(slug: string) {
  const payload = await getPayload()

  const cityPages = await payload.find({
    collection: 'city-pages',
    where: {
      slug: { equals: slug },
      status: { equals: 'published' },
    },
    depth: 3, // Include related locations and nearby locations
  })

  return cityPages.docs[0] || null
}

// Get city pages by state
export async function getCityPagesByState(stateCode: string) {
  const payload = await getPayload()

  // First, get all location IDs for this state
  const locations = await payload.find({
    collection: 'locations',
    where: {
      stateCode: { equals: stateCode.toUpperCase() },
    },
    limit: 100,
  })

  const locationIds = locations.docs.map((loc) => loc.id)

  if (locationIds.length === 0) {
    return []
  }

  // Then get city pages for these locations
  const cityPages = await payload.find({
    collection: 'city-pages',
    where: {
      city: { in: locationIds },
      status: { equals: 'published' },
    },
    limit: 100,
    depth: 2,
  })

  return cityPages.docs
}

// Submit a lead
export async function submitLead(data: {
  name: string
  email: string
  phone?: string
  city?: string
  message?: string
  source?: string
}) {
  const payload = await getPayload()

  return payload.create({
    collection: 'leads',
    data: {
      ...data,
      status: 'new',
    },
  })
}

// Get media by ID
export async function getMediaById(id: string) {
  const payload = await getPayload()

  try {
    return await payload.findByID({
      collection: 'media',
      id,
    })
  } catch {
    return null
  }
}
