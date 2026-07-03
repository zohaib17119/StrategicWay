import { OverlayTrigger, Tooltip } from "react-bootstrap";
import { useState, useEffect, useRef } from "react";
import './styles.css';
import { AiOutlineInfoCircle } from "react-icons/ai";

interface ITooltipCustom {
    placement?: 'auto-start' | 'auto' | 'auto-end' | 'top-start' | 'top' | 'top-end' | 'right-start' | 'right' | 'right-end' | 'bottom-end' | 'bottom' | 'bottom-start' | 'left-end' | 'left' | 'left-start' | any;
    content: string | any;
    tooltipKey?: string;
    icon?: JSX.Element;
    customClass?: string | any;
    fontSizeOfIcon?: string;
    contentColor?: "c-primary" | "c-secondary" | "c-black";
    contentFont?: 'graphik-medium' | "graphik-reg" | "graphik-reg-i" | "graphik-light";
}

const TooltipCustom = ({ fontSizeOfIcon, customClass, tooltipKey, content, placement = 'auto', icon, contentColor = "c-black", contentFont = "graphik-medium" }: ITooltipCustom) => {
    const defaultIcon = <AiOutlineInfoCircle />;
    const fontSizeClassName = fontSizeOfIcon === null ? "f22" : fontSizeOfIcon;
    const [show, setShow] = useState(false);
    const triggerRef = useRef<HTMLSpanElement>(null);

    // Detect if device is mobile
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

    // Handle click outside to close tooltip on mobile
    useEffect(() => {
        if (isMobile && show) {
            const handleClickOutside = (event: MouseEvent | TouchEvent) => {
                if (triggerRef.current && !triggerRef.current.contains(event.target as Node)) {
                    setShow(false);
                }
            };

            // Add both mouse and touch event listeners for mobile
            document.addEventListener('mousedown', handleClickOutside);
            document.addEventListener('touchstart', handleClickOutside);

            return () => {
                document.removeEventListener('mousedown', handleClickOutside);
                document.removeEventListener('touchstart', handleClickOutside);
            };
        }
    }, [isMobile, show]);

    // Handle touch events for mobile
    const handleTouchStart = (e: React.TouchEvent) => {
        if (isMobile) {
            e.preventDefault();
            setShow(!show);
        }
    };

    return (
        <OverlayTrigger
            key={tooltipKey}
            placement={placement}
            show={isMobile ? show : undefined}
            onToggle={isMobile ? setShow : undefined}
            trigger={isMobile ? [] : ["hover", "focus"]}
            overlay={
                <Tooltip id={`tooltip-${placement}`} className={`tooltipBoxQa ${contentFont} f16 ${customClass || ''}`}>
                    <p className={contentColor}>{content}</p>
                </Tooltip>
            }
        >
            <span 
                ref={triggerRef}
                className={`${fontSizeClassName} cursor-pointer`}
                onTouchStart={handleTouchStart}
            >
                {icon || defaultIcon}
            </span>
        </OverlayTrigger>
    );
}

export default TooltipCustom;
