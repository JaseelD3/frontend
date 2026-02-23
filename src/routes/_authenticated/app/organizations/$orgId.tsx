import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { useEffect, useState } from "react";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";

import { HugeiconsIcon } from "@hugeicons/react";
import { Location01Icon, TaxesIcon, Settings01Icon, UserIcon } from "@hugeicons/core-free-icons";

import { useGetOrganizationDetails } from "@/hooks/api/use-organization";
import { MainHeader } from "@/components/common/layout/main-header";
import { MainBody } from "@/components/common/layout/main-body";

import { OrgHeader } from "./components/org-header";
import { AddressTab } from "./components/address-tab";
import { TaxTab } from "./components/tax-tab";
import { SystemTab } from "./components/system-tab";
import { OrgDetailsSkeleton } from "@/components/common/skelton/org-details-skeleton";
import { ErrorState } from "./components/error-state";
import { OrgUsersTab } from "./components/org-users-tab";
import PageTitle from "@/components/common/page-title";
import { CreateButton } from "@/components/common/create-button";
import { OrganizationSheet } from "./components/org-form-sheet";

// ─── Route ────────────────────────────────────────────────────────────────────

export const Route = createFileRoute("/_authenticated/app/organizations/$orgId")({
  component: RouteComponent,
});

// ─── Route Component ──────────────────────────────────────────────────────────

function RouteComponent() {
  const { orgId } = Route.useParams();
  const { organization, isLoading, isError, error, refetch } =
    useGetOrganizationDetails(orgId);
  const [Open, setOpen] = useState(false)

  useEffect(() => {
    if (isError && error) {
      toast.error("Failed to load organization", {
        description:
          error instanceof Error ? error.message : "An unexpected error occurred.",
      });
    }
  }, [isError, error]);

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      <MainHeader
        navigation={[
          { label: "Home", link: "/app" },
          { label: "Organizations", link: "/app/organizations" },
          { label: "Organization Details" },
        ]}
      />

      <MainBody fluid className="flex-1 min-h-0 flex flex-col">
        <div className="flex flex-col gap-4 p-4 flex-1 min-h-0 overflow-hidden">

          {/* ── Main content ── */}
          {!orgId ? (
            <div className="flex items-center justify-center flex-1 text-foreground text-sm">
              No organization ID provided.
            </div>
          ) : isLoading ? (
            <OrgDetailsSkeleton />
          ) : isError ? (
            <ErrorState onRetry={() => refetch()} />
          ) : organization ? (
            /* Outer wrapper: no scroll — just a flex column */
            <div className="flex flex-col gap-3 min-h-0 max-w-7xl w-full mx-auto">
              <div className="flex justify-between">

                <PageTitle
                  title="Organization's details"
                  description="View and manage organization information"
                />
                <CreateButton
                  label="Edit Organization"
                  // onClick={() => setOpenAdd(true)}
                  onClick={() => setOpen(true)}
                />
              </div>
              {/* Hero header card — always visible, never scrolls away */}
              <OrgHeader org={organization} />

              {/* Tabs panel — tab bar is sticky, only content area scrolls */}
              <div className="border border-border overflow-hidden flex flex-col min-h-0">
                <Tabs defaultValue="address" className="flex flex-col min-h-0">

                  {/* Tab bar — fixed, does not scroll */}
                  <div className="border-b border-border bg-muted px-4 shrink-0">
                    <TabsList
                      className="bg-transparent gap-0 p-0 h-auto rounded-none"
                      aria-label="Organization detail sections"
                    >
                      {[
                        { value: "address", icon: Location01Icon, label: "Address" },
                        { value: "tax", icon: TaxesIcon, label: "Tax" },
                        { value: "system", icon: Settings01Icon, label: "System" },
                        { value: "org_users", icon: UserIcon, label: "Organization Users" },
                      ].map(({ value, icon, label }) => (
                        <TabsTrigger
                          key={value}
                          value={value}
                          aria-label={label}
                          className="
                            relative gap-1.5 px-4 py-2.5 rounded-none text-xs font-medium
                            text-foreground bg-transparent shadow-none
                            hover:text-foreground hover:bg-card
                            data-[state=active]:text-background
                            data-[state=active]:bg-primary
                            data-[state=active]:shadow-none
                            transition-colors duration-100
                            after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5
                            after:bg-transparent
                            data-[state=active]:after:bg-primary
                          "
                        >
                          <HugeiconsIcon icon={icon} size={12} />
                          {label}
                        </TabsTrigger>
                      ))}
                    </TabsList>
                  </div>

                  {/* Tab content — only this area scrolls */}
                  <ScrollArea className="flex-1 min-h-0">
                    <div className="p-5">
                      <TabsContent value="address" className="mt-0 focus-visible:outline-none">
                        <AddressTab org={organization} />
                      </TabsContent>
                      <TabsContent value="tax" className="mt-0 focus-visible:outline-none">
                        <TaxTab org={organization} />
                      </TabsContent>
                      <TabsContent value="system" className="mt-0 focus-visible:outline-none">
                        <SystemTab org={organization} />
                      </TabsContent>
                      <TabsContent value="org_users" className="mt-0 focus-visible:outline-none">
                        <OrgUsersTab orgId={organization.id} />
                      </TabsContent>
                    </div>
                  </ScrollArea>

                </Tabs>
              </div>
              <OrganizationSheet
                open={Open}
                onOpenChange={setOpen}
                organization={{
                  id: organization.id,
                  name: organization.name,
                  industry: organization.industry,
                  language: organization.language,
                  country: organization.country,
                  state: organization.state,
                  currency: organization.currency,
                  timezone: organization.timezone,
                  address: organization.address,
                  tax: organization.tax_settings,
                }}
                onSave={async () => {
                  await refetch()
                }}
              />
            </div>
          ) : null}
        </div>
      </MainBody>

    </div>
  );
}