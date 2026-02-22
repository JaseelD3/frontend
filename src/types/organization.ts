export type OrganizationList = {
  id: string
  name: string
  slug: string
  status: string
  logo_url: string | null
  industry: string | null
  country: string | null
  currency: string | null
  language: string | null
  website_url: string | null
  created_at: string
  updated_at: string
}

export type GetOrganizationsResponse = {
  organizations: OrganizationList[]
  total: number
  page: number
  limit: number
  hasMore: boolean
}

export interface CreateOrganizationResponse {
  message: string
  data: string
  success: boolean
}

export interface CreateOrganizationPayload {
  basicInfo: {
    organizationName: string
    industry: string
    language: string
    country: string
    currency: string
    state: string
    timezone: string
  }
  address: {
    enabled: boolean
    street1: string
    street2: string
    city: string
    district: string
    postalCode: string
  }
  tax: {
    enabled: boolean
    taxRegistrationLabel: string
    vatNumber: string
    vatRegistrationDate: string
  }
}

export type JsonObject = Record<string, unknown>

export interface OrganizationDetails {
  id: string
  name: string
  slug: string
  status: string
  language: string | null
  industry: string | null
  country: string | null
  state: string | null
  website_url: string | null
  logo_url: string | null

  address: JsonObject
  billing_address: JsonObject

  currency: string | null
  fiscal_year: string | null

  tax_settings: JsonObject
  timezone: string | null
  date_format: string | null
  time_format: string | null

  org_settings: JsonObject
  org_metadata: JsonObject
  usage_limit: JsonObject

  created_at: string
  updated_at: string
}

/**
 * Organization Details API Response
 */
export interface GetOrganizationDetailsResponse {
  success: boolean
  message: string
  data: OrganizationDetails
}