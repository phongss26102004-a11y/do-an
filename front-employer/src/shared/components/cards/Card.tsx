import { AllHTMLAttributes } from "react";
import { cn } from "../../utils/cn";


export default function Card({children, className, ...props}: AllHTMLAttributes<HTMLDivElement>) {

    return (
        <div
            {...props}
            className={cn(
                'surface-card p-5',
                className
            )}
        >
            {children}
        </div>
    )
}
