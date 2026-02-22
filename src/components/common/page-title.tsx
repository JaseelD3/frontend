import React from "react"

type PageTitleProps = {
    title: string
    description?: string
    total?: number
    organizationLength?: number
    isLoading?: boolean
}

const PageTitle: React.FC<PageTitleProps> = ({
    title,
    description,
   
}) => {
    return (
        <div className="">
            <div>
                <h1 className="text-lg font-semibold">{title}</h1>
                {description && (
                    <p className="text-sm text-muted-foreground">{description}</p>
                )}
            </div>
         
        </div>
    )
}

export default PageTitle