// import { ScrollArea } from '@/components/ui/scroll-area'
// import { cn } from '@/lib/utils'
 
 
// type MainProps = React.HTMLAttributes<HTMLElement> & {
//     fixed?: boolean
//     fluid?: boolean
//     ref?: React.Ref<HTMLElement>
// }
 
// export function MainBody({ fixed, fluid, className, children }: MainProps) {
//     return (
//         <main
//         data-layout={fixed ? 'fixed' : 'auto'}
//         className={cn('p-0 m-0' ,
//             fixed && 'flex grow flex-col overflow-hidden',
//             !fluid &&
//             '@7xl/content:mx-auto @7xl/content:w-full @7xl/content:max-w-7xl',
//             className
//         )}
//         >
//             <ScrollArea className="flex-1 min-h-0">
//                 <div className="p-4">
//                     {children}
//                 </div>
//             </ScrollArea>
//         </main>
//     )
// }


import { ScrollArea } from '@/components/ui/scroll-area'
import { cn } from '@/lib/utils'

type MainProps = React.HTMLAttributes<HTMLElement> & {
    fixed?: boolean
    fluid?: boolean
    ref?: React.Ref<HTMLElement>
}

export function MainBody({ fixed, fluid, className, children }: MainProps) {
    return (
        <main
            data-layout={fixed ? 'fixed' : 'auto'}
            className={cn(
                'p-0 m-0',
                fixed && 'flex grow flex-col overflow-hidden',
                fluid && 'flex flex-col flex-1 min-h-0 overflow-hidden',
                !fluid &&
                    '@7xl/content:mx-auto @7xl/content:w-full @7xl/content:max-w-7xl',
                className
            )}
        >
            {fluid ? (
                // Fluid pages manage their own layout and scrolling internally.
                // No ScrollArea wrapper — it breaks the overflow-hidden chain
                // and prevents child scroll containers (like DataTable) from working.
                children
            ) : (
                // Non-fluid pages get the standard ScrollArea + padding wrapper.
                <ScrollArea className="flex-1 min-h-0">
                    <div className="p-4">
                        {children}
                    </div>
                </ScrollArea>
            )}
        </main>
    )
}