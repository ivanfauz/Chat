import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "../../pustaka/utils"

const varianBadge = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      varian: {
        default:
          "border-transparent bg-unp-biru-600 text-white hover:bg-unp-biru-700",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
        destructive:
          "border-transparent bg-red-500 text-white hover:bg-red-600",
        outline: "text-foreground",
        success:
          "border-transparent bg-green-500 text-white hover:bg-green-600",
        warning:
          "border-transparent bg-yellow-500 text-white hover:bg-yellow-600",
      },
    },
    defaultVariants: {
      varian: "default",
    },
  }
)

export interface PropsBadge
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof varianBadge> {}

function Badge({ className, varian, ...props }: PropsBadge) {
  return (
    <div className={cn(varianBadge({ varian }), className)} {...props} />
  )
}

export { Badge, varianBadge }