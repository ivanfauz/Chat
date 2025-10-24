import * as React from "react"
import * as AvatarPrimitive from "@radix-ui/react-avatar"
import { cn } from "../../pustaka/utils"
import { dapatkanInitial, warnaAvatar } from "../../pustaka/utils"

const Avatar = React.forwardRef<
  React.ElementRef<typeof AvatarPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof AvatarPrimitive.Root>
>(({ className, ...props }, ref) => (
  <AvatarPrimitive.Root
    ref={ref}
    className={cn(
      "relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full border-2 border-unp-biru-200",
      className
    )}
    {...props}
  />
))
Avatar.displayName = AvatarPrimitive.Root.displayName

const AvatarImage = React.forwardRef<
  React.ElementRef<typeof AvatarPrimitive.Image>,
  React.ComponentPropsWithoutRef<typeof AvatarPrimitive.Image>
>(({ className, ...props }, ref) => (
  <AvatarPrimitive.Image
    ref={ref}
    className={cn("aspect-square h-full w-full object-cover", className)}
    {...props}
  />
))
AvatarImage.displayName = AvatarPrimitive.Image.displayName

interface PropsAvatarFallback
  extends React.ComponentPropsWithoutRef<typeof AvatarPrimitive.Fallback> {
  nama?: string
}

const AvatarFallback = React.forwardRef<
  React.ElementRef<typeof AvatarPrimitive.Fallback>,
  PropsAvatarFallback
>(({ className, nama, children, ...props }, ref) => {
  const initials = nama ? dapatkanInitial(nama) : children
  const warnaLatar = nama ? warnaAvatar(nama) : 'bg-unp-biru-500'
  
  return (
    <AvatarPrimitive.Fallback
      ref={ref}
      className={cn(
        "flex h-full w-full items-center justify-center rounded-full text-white font-medium text-sm",
        warnaLatar,
        className
      )}
      {...props}
    >
      {initials}
    </AvatarPrimitive.Fallback>
  )
})
AvatarFallback.displayName = AvatarPrimitive.Fallback.displayName

// Komponen gabungan untuk kemudahan penggunaan
interface PropsAvatarLengkap {
  src?: string
  alt?: string
  nama: string
  ukuran?: 'sm' | 'md' | 'lg' | 'xl'
  className?: string
  statusOnline?: boolean
  onClick?: () => void
}

const AvatarLengkap = React.forwardRef<HTMLDivElement, PropsAvatarLengkap>(
  ({ 
    src, 
    alt, 
    nama, 
    ukuran = 'md', 
    className, 
    statusOnline, 
    onClick,
    ...props 
  }, ref) => {
    const ukuranClass = {
      sm: "h-8 w-8 text-xs",
      md: "h-10 w-10 text-sm", 
      lg: "h-12 w-12 text-base",
      xl: "h-16 w-16 text-lg"
    }
    
    return (
      <div 
        ref={ref}
        className={cn("relative", onClick && "cursor-pointer")}
        onClick={onClick}
        {...props}
      >
        <Avatar className={cn(ukuranClass[ukuran], className)}>
          <AvatarImage src={src} alt={alt || nama} />
          <AvatarFallback nama={nama} />
        </Avatar>
        
        {statusOnline !== undefined && (
          <div
            className={cn(
              "absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-background",
              statusOnline ? "bg-green-500" : "bg-gray-400"
            )}
            aria-label={statusOnline ? "Online" : "Offline"}
          />
        )}
      </div>
    )
  }
)
AvatarLengkap.displayName = "AvatarLengkap"

export { Avatar, AvatarImage, AvatarFallback, AvatarLengkap }