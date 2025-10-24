import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "../../pustaka/utils"

const varianTombol = cva(
  "inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      varian: {
        default: "bg-unp-biru-600 text-white hover:bg-unp-biru-700 active:bg-unp-biru-800",
        destructive:
          "bg-red-500 text-white hover:bg-red-600",
        outline:
          "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-unp-biru-600 underline-offset-4 hover:underline",
      },
      ukuran: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      varian: "default",
      ukuran: "default",
    },
  }
)

export interface PropsTombol
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof varianTombol> {
  asChild?: boolean
}

const Tombol = React.forwardRef<HTMLButtonElement, PropsTombol>(
  ({ className, varian, ukuran, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(varianTombol({ varian, ukuran, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Tombol.displayName = "Tombol"

export { Tombol, varianTombol }