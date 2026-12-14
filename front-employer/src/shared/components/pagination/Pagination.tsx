import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";
import { cn } from "../../utils/cn";

interface PaginationProps {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
}

const navButton = "flex items-center justify-center size-10 rounded-full bg-white ring-1 ring-slate-200 text-slate-600 transition-all"

const Pagination = ({currentPage, totalPages, onPageChange}: PaginationProps) => {

    return (
        <div className="flex gap-3 justify-center items-center my-6">
            <button
                className={cn(
                    navButton,
                    currentPage === 1 ? "opacity-40 cursor-not-allowed" : "hover:bg-primary hover:text-white hover:ring-primary hover:shadow-glow"
                )}
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
                aria-label="Trang trước"
            >
                <FaChevronLeft className="text-sm" />
            </button>
            <p className="min-w-20 rounded-full bg-white ring-1 ring-slate-200 px-4 py-2 text-center text-sm font-medium text-slate-500">
                <span className="font-bold text-primary">{currentPage}</span> / {totalPages || 1}
            </p>
            <button
                className={cn(
                    navButton,
                    (currentPage === totalPages || !totalPages) ? "opacity-40 cursor-not-allowed" : "hover:bg-primary hover:text-white hover:ring-primary hover:shadow-glow"
                )}
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages || !totalPages}
                aria-label="Trang sau"
            >
                <FaChevronRight className="text-sm" />
            </button>
        </div>
    )
}

export default Pagination;
