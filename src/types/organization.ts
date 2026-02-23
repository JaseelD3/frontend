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


export interface AddressFields {
  primary?: string;
  secondary?: string;
}

export interface TaxSettingsFields {
  enabled?: boolean;
  vatNumber?: string;
  vatRegistrationDate?: string;
  taxRegistrationLabel?: string;
}


/**
 * Organization Users
 * Matches backend response for /admin/orgs/{orgId}/users
 */

export type OrgUserStatus = "ACTIVE" | "INACTIVE" | string

export interface OrganizationUser {
  id: string
  user_id: string
  role_id: string
  role_name: string
  is_owner: boolean
  is_default: boolean
  status: OrgUserStatus
  updated_at: string

  // user info
  email: string
  full_name: string
  avatar: string
  phone: string
}

export interface OrganizationUsersResponse {
  success?: boolean
  message?: string
  data: {
    users: OrganizationUser[]
    total: number
    page: number
    limit: number
    hasMore: boolean
    org_id: string
  }
}


/**
 * Edit Organization
 * Matches backend PUT /admin/orgs/{orgId}
 */
// types/organization.ts

export interface UpdateOrganizationPayload {
  name?: string
  industry?: string
  language?: string
  country?: string
  state?: string
  website_url?: string
  logo_url?: string
  currency?: string
  fiscal_year?: string
  timezone?: string
  date_format?: string
  time_format?: string
  status?: OrgUserStatus
  address?: Record<string, unknown>
  tax_settings?: Record<string, unknown>
}
export interface UpdateOrganizationResponse {
  success: boolean
  message: string
  data: string
}