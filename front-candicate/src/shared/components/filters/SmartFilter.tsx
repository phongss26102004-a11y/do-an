import { Select } from "antd";
import { useRef, useState } from "react";
import { SMART_FILTER_OPTIONS } from "./smartFilterOptions";
import { cn } from "../../utils/cn";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";

export type SmartFilterType = {
    type: "location" | "salary" | "exp" | "category";
    value: string | number;
}

interface SmartFilterProps {
    value: SmartFilterType;
    onFilterChange: (filter: SmartFilterType) => void;
}

const FILTER_OPTIONS = [
    {value: "location", label: "Địa điểm"},
    {value: "salary", label: "Mức lương"},
    {value: "exp", label: "Kinh nghiệm"},
    {value: "category", label: "Ngành nghề"}
]

export default function SmartFilter({ value, onFilterChange }: SmartFilterProps) {
    const [filter, setFilter] = useState(value);
    const containerRef = useRef<HTMLDivElement | null>(null);

    const scrollToStart = () => {
        if (containerRef.current) {
            containerRef.current.scrollTo({
                left: 0,
                behavior: "smooth",
            });
        }
    };

    const scrollToEnd = () => {
        if (containerRef.current) {
            containerRef.current.scrollTo({
                left: containerRef.current.scrollWidth,
                behavior: "smooth",
            });
        }
    };

    const handleTypeChange = (value: string) => {
        const newFilter = {type: value as SmartFilterType["type"], value: SMART_FILTER_OPTIONS[value as SmartFilterType["type"]][0].value};
        setFilter(newFilter);
        onFilterChange(newFilter);
    }

    const handleOptionChange = (value: string | number) => {
        const newFilter = {...filter, value};
        setFilter(newFilter);
        onFilterChange(newFilter);
    }

    return (
        <div className="flex flex-col sm:flex-row pt-5 pb-6 gap-4 sm:items-center">
            <Select
                value={filter.type}
                onChange={handleTypeChange}
                style={{ minWidth: 200 }}
                options={FILTER_OPTIONS.map(option => ({
                    label: <span className="text-slate-800 font-medium">{option.label}</span>, 
                    value: option.value
                }))}
                labelRender={(option) => <span className="text-slate-500">Lọc theo: <span className="font-semibold text-slate-800">{option.label}</span></span>}
            />
            <div className="flex flex-1 min-w-0 gap-3 items-center">
                <button onClick={scrollToStart} className="flex items-center justify-center size-9 rounded-full bg-white ring-1 ring-slate-200 text-slate-500 shrink-0 hover:bg-primary hover:text-white hover:ring-primary transition-all" aria-label="Cuộn">
                    <FaChevronLeft />
                </button>
                <div
                    ref={containerRef}
                    className="flex min-w-0 gap-2 flex-1 overflow-x-auto flex-nowrap scrollbar-hide p-1"
                >
                    {SMART_FILTER_OPTIONS[filter.type].map((options) => 
                        <label key={options.value} className={cn(
                            "flex items-center gap-2 py-2 px-4 rounded-full text-sm font-medium whitespace-nowrap cursor-pointer transition-all ring-1",
                            filter.value === options.value
                                ? "bg-primary text-white ring-primary shadow-glow"
                                : "bg-white text-slate-700 ring-slate-200 hover:ring-primary-300 hover:text-primary hover:bg-primary-50"
                        )}>
                            <input
                                type="radio"
                                onChange={() => handleOptionChange(options.value)}
                                name={filter.type}
                                className="hidden"
                            />
                            {options.label}
                        </label>
                    )}
                </div>
                <button onClick={scrollToEnd} className="flex items-center justify-center size-9 rounded-full bg-white ring-1 ring-slate-200 text-slate-500 shrink-0 hover:bg-primary hover:text-white hover:ring-primary transition-all" aria-label="Cuộn">
                    <FaChevronRight />
                </button>
            </div>
        </div>
    );
}