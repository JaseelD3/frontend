import { SidebarTrigger } from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb"


// export function MainHeader({ navigation, currentPage }: { navigation: string, currentPage: string }) {
//     return (
//         <header className="sticky top-0 z-10 flex h-15 shrink-0 items-center gap-2 border-b bg-background transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-15">
//             <div className="flex items-center gap-2 px-4">
//                 <SidebarTrigger className="-ml-1" />
//                 <Separator orientation="vertical" className="mr-2 data-[orientation=vertical]:h-8" />
//                 <Breadcrumb>
//                     <BreadcrumbList>
//                     <BreadcrumbItem className="hidden md:block">
//                         <BreadcrumbLink href={navigation}>{navigation}</BreadcrumbLink>
//                     </BreadcrumbItem>
//                     <BreadcrumbSeparator className="hidden md:block" />
//                     <BreadcrumbItem>
//                         <BreadcrumbPage>{currentPage}</BreadcrumbPage>
//                     </BreadcrumbItem>
//                     </BreadcrumbList>
//                 </Breadcrumb>
//             </div>
//         </header>
//     )
// }

export function MainHeader({
  navigation,
}: {
  navigation: { label: string; link?: string }[];
}) {
  return (
    <header className="sticky top-0 z-10 flex h-15 items-center gap-2 border-b bg-background">
      <div className="flex items-center gap-2 px-4">
        <SidebarTrigger className="-ml-1" />
        <Separator orientation="vertical" className="mr-2 h-8" />

        <Breadcrumb>
          <BreadcrumbList>
            {navigation.map((item, index) => (
              <div key={index} className="flex items-center gap-2">
                
                <BreadcrumbItem>
                  {item.link ? (
                    <BreadcrumbLink href={item.link}>
                      {item.label}
                    </BreadcrumbLink>
                  ) : (
                    <BreadcrumbPage>{item.label}</BreadcrumbPage>
                  )}
                </BreadcrumbItem>

                {index !== navigation.length - 1 && (
                  <BreadcrumbSeparator />
                )}

              </div>
            ))}
          </BreadcrumbList>
        </Breadcrumb>
      </div>
    </header>
  );
}