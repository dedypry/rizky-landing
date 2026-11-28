import { forwardRef, type SelectHTMLAttributes } from 'react'
import { ChevronDown } from 'lucide-react'

export interface SelectOption {
  value: string
  label: string
  disabled?: boolean
}

export interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'children'> {
  options?: SelectOption[]
  children?: React.ReactNode
  icon?: React.ReactNode
  variant?: 'default' | 'rounded' | 'sm'
  error?: boolean
}

export const AppSelect = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className = '', options, children, icon, variant = 'default', error, ...props }, ref) => {
    const baseCls =
      'w-full cursor-pointer appearance-none bg-white font-semibold text-slate-900 outline-none transition disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400'

    const variantStyles = {
      default:
        'rounded-xl border border-slate-300 px-3.5 py-2.5 pr-10 text-sm leading-5 focus:border-brand focus:ring-4 focus:ring-brand-soft shadow-xs',
      rounded:
        'rounded-2xl border border-slate-300 px-4 py-2.5 pr-10 text-xs leading-5 font-bold focus:border-brand focus:ring-4 focus:ring-brand-soft shadow-xs',
      sm:
        'rounded-xl border border-slate-300 px-3 py-1.5 pr-9 text-xs leading-5 focus:border-brand focus:ring-2 focus:ring-brand-soft',
    }

    const errorCls = error ? 'border-red-500 focus:border-red-500 focus:ring-red-100' : ''

    return (
      <div className="relative w-full">
        {icon && (
          <div className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-slate-400">
            {icon}
          </div>
        )}
        <select
          ref={ref}
          className={`${baseCls} ${variantStyles[variant]} ${icon ? 'pl-10' : ''} ${errorCls} ${className}`}
          {...props}
        >
          {options
            ? options.map((opt) => (
                <option key={opt.value} value={opt.value} disabled={opt.disabled}>
                  {opt.label}
                </option>
              ))
            : children}
        </select>
        <div className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-slate-400">
          <ChevronDown className="size-4" />
        </div>
      </div>
    )
  },
)

AppSelect.displayName = 'AppSelect'
