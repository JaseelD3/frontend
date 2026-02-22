export interface CountryOption {
  id: string
  name: string
  code: string
  currency_symbol?: string | null
  currency_name: string
  currency_short_name: string
  timezone: string
  states: string[]
}

export interface IndustryOption {
  value: string
  label: string
}

export interface MetadataOrgCreateData {
  industries: IndustryOption[]
  countries: CountryOption[]
}

export interface MetadataOrgCreateResponse {
  success: boolean
  message: string
  data: MetadataOrgCreateData
}
