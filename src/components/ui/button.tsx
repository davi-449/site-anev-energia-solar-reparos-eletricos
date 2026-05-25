import * as React from "react"
import { cn } from "@/lib/utils"

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "secondary" | "accent" | "ghost" | "link"
  size?: "default" | "sm" | "lg" | "icon"
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    const variants = {
      default: "bg-primary text-white hover:bg-primary-dark shadow-md",
      outline: "border-2 border-primary text-primary hover:bg-primary hover:text-white",
      secondary: "bg-secondary text-white hover:bg-secondary-dark",
      accent: "bg-accent text-slate-900 hover:bg-accent-dark font-bold shadow-lg transform transition hover:scale-105",
      ghost: "hover:bg-slate-100 text-slate-700",
      link: "text-primary underline-offset-4 hover:underline",
    }
    const sizes = {
      default: "h-12 px-6 py-2 rounded-lg font-semibold",
      sm: "h-10 px-4 rounded-md text-sm",
      lg: "h-14 px-10 rounded-xl text-lg",
      icon: "h-12 w-12 rounded-full flex items-center justify-center",
    }

    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:pointer-events-none disabled:opacity-50 active:scale-95",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button }
