"use client"

import { useState, useMemo } from "react"
import { SideSheet } from "@/components/common/side-sheet"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { CreateOrganizationPayload, CreateOrganizationResponse } from "@/types/organization"
import { useMetadataOrgCreate } from "@/hooks/api/use-public"
import { useCreateOrganization } from "@/hooks/api/use-organization"
import { toast } from "sonner"


const LANGUAGES = ["English", "Arabic",]
const TAX_LABELS = ["VAT"]

interface AddOrganisationSheetProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSave?: (data: CreateOrganizationPayload) => Promise<void | CreateOrganizationResponse> | void
}

function SectionLabel({ label }: { label: string }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-4">
      {label}
    </p>
  )
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null
  return <p className="text-xs text-destructive mt-1">{message}</p>
}

export function AddOrganizationSheet({ open, onOpenChange, onSave }: AddOrganisationSheetProps) {
  const [submitting, setSubmitting] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const { industries, countries, isLoading: metadataLoading } = useMetadataOrgCreate()
  const { createOrganization, isCreating } = useCreateOrganization()

  // Basic Info
  const [orgName, setOrgName] = useState("")
  const [industry, setIndustry] = useState("")
  const [language, setLanguage] = useState("English")
  const [countryId, setCountryId] = useState("")
  const [state, setState] = useState("")

  // Derived from selected country
  const selectedCountry = useMemo(
    () => countries.find((c) => c.id === countryId) ?? null,
    [countries, countryId]
  )
  const currency = selectedCountry?.currency_short_name ?? ""
  const timezone = selectedCountry?.timezone ?? ""
  const availableStates = selectedCountry?.states ?? []

  function handleCountryChange(id: string) {
    setCountryId(id)
    setState("")
    if (errors.country) setErrors((prev) => ({ ...prev, country: "" }))
  }
  const [addressEnabled, setAddressEnabled] = useState(false)
  const [taxEnabled, setTaxEnabled] = useState(false)
  // Address
  const [street1, setStreet1] = useState("")
  const [street2, setStreet2] = useState("")
  const [city, setCity] = useState("")
  const [district, setDistrict] = useState("")
  const [postalCode, setPostalCode] = useState("")

  // Tax
  const [taxLabel, setTaxLabel] = useState("VAT")
  const [vatNumber, setVatNumber] = useState("")
  const [vatDate, setVatDate] = useState("")

  // Validation
  function validate() {
    const newErrors: Record<string, string> = {}
    if (!orgName.trim()) newErrors.orgName = "Organisation name is required"
    if (!industry) newErrors.industry = "Industry is required"
    if (!language) newErrors.language = "Language is required"
    if (!countryId) newErrors.country = "Country is required"
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  function clearError(field: string) {
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }))
  }

  async function handleSubmit() {
    if (!validate()) return

    const payload: CreateOrganizationPayload = {
      basicInfo: {
        organizationName: orgName.trim(),
        industry,
        language,
        country: countryId,
        currency,
        state,
        timezone,
      },
      address: {
        enabled: addressEnabled,
        street1,
        street2,
        city,
        district,
        postalCode,
      },
      tax: {
        enabled: taxEnabled,
        taxRegistrationLabel: taxLabel,
        vatNumber,
        vatRegistrationDate: vatDate
          ? new Date(vatDate).toISOString()
          : new Date().toISOString(),
      },
    }

    setSubmitting(true)

    try {
      const res = await createOrganization(payload)

      toast.success(res?.message || "Organization created successfully")

      await onSave?.(payload)
      onOpenChange(false)

    } catch (err: any) {
      toast.error(err?.response?.data?.message || "Failed to create organization")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <SideSheet
      open={open}
      onOpenChange={onOpenChange}
      title="Add Organisation"
      description="Fill in the details below to create a new organisation."
      onSubmit={handleSubmit}
      submitting={submitting || isCreating}
      maxWidth="sm:max-w-lg"
    >
      <div className="space-y-8">

        {/* Basic Info */}
        <section>
          <SectionLabel label="Basic Info" />
          <div className="space-y-4">

            <div className="space-y-1.5">
              <Label htmlFor="orgName">
                Organisation Name <span className="text-destructive">*</span>
              </Label>
              <Input
                id="orgName"
                placeholder="Acme Corp"
                value={orgName}
                onChange={(e) => { setOrgName(e.target.value); clearError("orgName") }}
                className={errors.orgName ? "border-destructive" : ""}
              />
              <FieldError message={errors.orgName} />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="industry">
                Industry <span className="text-destructive">*</span>
              </Label>
              <Select
                value={industry}
                onValueChange={(v) => { setIndustry(v); clearError("industry") }}
                disabled={metadataLoading}
              >
                <SelectTrigger id="industry" className={errors.industry ? "border-destructive" : ""}>
                  <SelectValue placeholder={metadataLoading ? "Loading..." : "Select industry"} />
                </SelectTrigger>
                <SelectContent>
                  {industries.map((i) => (
                    <SelectItem key={i.value} value={i.value}>{i.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FieldError message={errors.industry} />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="language">
                Language <span className="text-destructive">*</span>
              </Label>
              <Select
                value={language}
                onValueChange={(v) => { setLanguage(v); clearError("language") }}
              >
                <SelectTrigger id="language" className={errors.language ? "border-destructive" : ""}>
                  <SelectValue placeholder="Select language" />
                </SelectTrigger>
                <SelectContent>
                  {LANGUAGES.map((l) => (
                    <SelectItem key={l} value={l}>{l}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FieldError message={errors.language} />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="country">
                Country <span className="text-destructive">*</span>
              </Label>
              <Select
                value={countryId}
                onValueChange={handleCountryChange}
                disabled={metadataLoading}
              >
                <SelectTrigger id="country" className={errors.country ? "border-destructive" : ""}>
                  <SelectValue placeholder={metadataLoading ? "Loading..." : "Select country"} />
                </SelectTrigger>
                <SelectContent>
                  {countries.map((c) => (
                    <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FieldError message={errors.country} />
            </div>

            {/* Currency & Timezone - auto-filled */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label>Currency</Label>
                <Input
                  value={currency}
                  readOnly
                  placeholder="Auto-filled"
                  className="bg-muted text-muted-foreground cursor-not-allowed"
                />
              </div>
              <div className="space-y-1.5">
                <Label>Timezone</Label>
                <Input
                  value={timezone}
                  readOnly
                  placeholder="Auto-filled"
                  className="bg-muted text-muted-foreground cursor-not-allowed"
                />
              </div>
            </div>

            {/* State - dropdown if country has states */}
            <div className="space-y-1.5">
              <Label htmlFor="state">State / Region</Label>
              {availableStates.length > 0 ? (
                <Select value={state} onValueChange={setState} disabled={!countryId}>
                  <SelectTrigger id="state">
                    <SelectValue placeholder="Select state" />
                  </SelectTrigger>
                  <SelectContent>
                    {availableStates.map((s) => (
                      <SelectItem key={s} value={s}>{s}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              ) : (
                <Input
                  id="state"
                  placeholder="Enter state / region"
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  disabled={!countryId}
                />
              )}
            </div>

          </div>
        </section>

        <Separator />

        {/* Address */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <SectionLabel label="Address" />
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">
                {addressEnabled ? "Enabled" : "Disabled"}
              </span>
              <Switch
                checked={addressEnabled}
                onCheckedChange={setAddressEnabled}
                aria-label="Enable address"
              />
            </div>
          </div>

          {addressEnabled && (
            <div className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="street1">Street Line 1</Label>
                <Input
                  id="street1"
                  placeholder="123 Main St"
                  value={street1}
                  onChange={(e) => setStreet1(e.target.value)}
                  disabled={!addressEnabled}
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="street2">Street Line 2</Label>
                <Input
                  id="street2"
                  placeholder="Suite 400"
                  value={street2}
                  onChange={(e) => setStreet2(e.target.value)}
                  disabled={!addressEnabled}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="city">City</Label>
                  <Input
                    id="city"
                    placeholder="San Francisco"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    disabled={!addressEnabled}
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="district">District</Label>
                  <Input
                    id="district"
                    placeholder="Downtown"
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    disabled={!addressEnabled}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="postalCode">Postal Code</Label>
                <Input
                  id="postalCode"
                  placeholder="94103"
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  disabled={!addressEnabled}
                />
              </div>
            </div>
          )}
        </section>

        <Separator />
        {/* Tax */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <SectionLabel label="Tax" />
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">
                {taxEnabled ? "Enabled" : "Disabled"}
              </span>
              <Switch
                checked={taxEnabled}
                onCheckedChange={setTaxEnabled}
                aria-label="Enable tax"
              />
            </div>
          </div>

          {taxEnabled && (
            <div className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="taxLabel">Tax Registration Label</Label>
                <Select
                  value={taxLabel}
                  onValueChange={setTaxLabel}
                  disabled={!taxEnabled}
                >
                  <SelectTrigger id="taxLabel">
                    <SelectValue placeholder="Select label" />
                  </SelectTrigger>
                  <SelectContent>
                    {TAX_LABELS.map((l) => (
                      <SelectItem key={l} value={l}>
                        {l}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="vatNumber">{taxLabel} Number</Label>
                <Input
                  id="vatNumber"
                  placeholder="GB123456789"
                  value={vatNumber}
                  onChange={(e) => setVatNumber(e.target.value)}
                  disabled={!taxEnabled}
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="vatDate">{taxLabel} Registration Date</Label>
                <Input
                  id="vatDate"
                  type="date"
                  value={vatDate}
                  onChange={(e) => setVatDate(e.target.value)}
                  disabled={!taxEnabled}
                />
              </div>
            </div>
          )}
        </section>

      </div>
    </SideSheet>
  )
}