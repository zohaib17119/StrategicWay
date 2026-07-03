import { FaCheck } from "react-icons/fa";
import { TbLoader2 } from "react-icons/tb";
import { BsStopCircle } from "react-icons/bs";

export function getTaskStatusMeta(status: string) {
    switch (status) {
        case "COMPLETED":
            return {
                label: "Completed",
                className: "bg-primary",
                Icon: FaCheck,
                iconClass: "CheckIcon"
            };
        case "IN_PROGRESS":
            return {
                label: "In Progress",
                className: "bg-grey",
                Icon: TbLoader2,
                iconClass: "LoaderIcon"
            };
        case "PENDING":
        default:
            return {
                label: "Pending",
                className: "bg-yellow",
                Icon: BsStopCircle,
                iconClass: "PendingIcon"
            };
    }
}