import { FaRegBuilding, FaStore } from "react-icons/fa6"
import { cn } from "../../../../shared/utils/cn"

type BusinessTypeOptionsProps = {
    selectedValue?: number
    onChange?: (value: number) => void
}

const options = [
    "Doanh nghiệp",
    "Hộ kinh doanh"
]

const icons = [FaRegBuilding, FaStore]

export default function BusinessTypeOptions({selectedValue = 0, onChange}: BusinessTypeOptionsProps) {

    const handleChange = (value: number) => {
        onChange?.(value)
    }

    return (
        <div className="grid w-full grid-cols-1 sm:grid-cols-2 gap-3">
            {options.map((item, index) => {
                const isSelected = index === selectedValue
                const Icon = icons[index]
                return (
                    <button
                        key={item}
                        type="button"
                        className={cn(
                            "flex items-center gap-3 rounded-xl px-4 py-3 text-left transition-all cursor-pointer",
                            isSelected
                                ? "bg-primary-50/60 ring-2 ring-primary"
                                : "bg-white ring-1 ring-slate-200 hover:bg-slate-50 hover:ring-slate-300"
                        )}
                        onClick={() => handleChange(index)}
                    >
                        <span className={cn(
                            "flex size-10 shrink-0 items-center justify-center rounded-xl text-lg transition-colors",
                            isSelected ? "bg-brand-gradient text-white shadow-glow" : "bg-slate-100 text-slate-500"
                        )}>
                            <Icon />
                        </span>
                        <span className={cn(
                            "grow font-semibold",
                            isSelected ? "text-primary-800" : "text-slate-700"
                        )}>{item}</span>
                        <span className={cn(
                            "flex size-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors",
                            isSelected ? "border-primary" : "border-slate-300"
                        )}>
                            <span className={cn(
                                "size-2.5 rounded-full bg-primary transition-transform",
                                isSelected ? "scale-100" : "scale-0"
                            )}></span>
                        </span>
                    </button>
                )
            })}
        </div>
    )
}
