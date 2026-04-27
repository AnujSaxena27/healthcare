import { cn } from "./Card";
import { STATUS_COLORS } from "../../utils/constants";

export const Badge = ({ children, status, className, ...props }) => {
  const colorClass = STATUS_COLORS[status] || "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300";

  return (
    <span
      className={cn("px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase tracking-wide", colorClass, className)}
      {...props}
    >
      {children || status}
    </span>
  );
};
