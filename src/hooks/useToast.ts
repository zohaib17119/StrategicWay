import { useContext } from "react";
import { ToastContext } from "src/context/ToastContext";
import { ToastValues } from "src/types/toast";

interface ToastContextType {
    open: (content: ToastValues) => void;
}

export const useToast = (): ToastContextType => {
    const context = useContext(ToastContext);
    if (!context) {
        throw new Error('useToast must be used within a ToastProvider');
    }
    return context;
};
