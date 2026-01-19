import * as React from "react"
import { VariantProps, cva } from "class-variance-authority"
import { X } from "lucide-react"
import { cn } from "../../lib/utils"

const ToastProvider = React.createContext<{
    toasts: Toast[]
    addToast: (toast: Omit<Toast, "id">) => void
    removeToast: (id: string) => void
} | null>(null)

export interface Toast {
    id: string
    title: string
    description?: string
    variant?: "default" | "destructive" | "success"
}

const toastVariants = cva(
    "group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-6 pr-8 shadow-lg transition-all data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full",
    {
        variants: {
            variant: {
                default: "border bg-white text-gray-900 border-gray-200",
                destructive:
                    "destructive group border-red-500 bg-red-500 text-white border-red-500",
                success: "border-green-500 bg-green-500 text-white border-green-500",
            },
        },
        defaultVariants: {
            variant: "default",
        },
    }
)

export function ToasterProvider({ children }: { children: React.ReactNode }) {
    const [toasts, setToasts] = React.useState<Toast[]>([])

    const addToast = (toast: Omit<Toast, "id">) => {
        const id = Math.random().toString(36).substr(2, 9)
        setToasts((prev) => [...prev, { ...toast, id }])

        setTimeout(() => {
            setToasts((prev) => prev.filter((t) => t.id !== id))
        }, 5000)
    }

    const removeToast = (id: string) => {
        setToasts((prev) => prev.filter((t) => t.id !== id))
    }

    return (
        <ToastProvider.Provider value={{ toasts, addToast, removeToast }}>
            {children}
            <div className="fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px] gap-2">
                {toasts.map((toast) => (
                    <div
                        key={toast.id}
                        className={cn(toastVariants({ variant: toast.variant }))}
                    >
                        <div className="grid gap-1">
                            <div className="text-sm font-semibold">{toast.title}</div>
                            {toast.description && (
                                <div className="text-sm opacity-90">{toast.description}</div>
                            )}
                        </div>
                        <button
                            onClick={() => removeToast(toast.id)}
                            className="absolute right-2 top-2 rounded-md p-1 text-inherit opacity-0 transition-opacity focus:opacity-100 focus:outline-none focus:ring-2 group-hover:opacity-100"
                        >
                            <X className="h-4 w-4" />
                        </button>
                    </div>
                ))}
            </div>
        </ToastProvider.Provider>
    )
}

export const useToast = () => {
    const context = React.useContext(ToastProvider)
    if (!context) {
        throw new Error("useToast must be used within a ToasterProvider")
    }
    return {
        toast: context.addToast,
        dismiss: context.removeToast,
        toasts: context.toasts,
    }
}
