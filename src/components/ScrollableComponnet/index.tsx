import { ReactNode, useEffect, useRef, useState } from 'react'
import Styles from './styles.module.scss'
interface IScrollableComponnet{
    showScrollBar?:boolean;
    children?: ReactNode;
    className?: string;
}

const ScrollableComponnet = ({ children , showScrollBar = true, className }:IScrollableComponnet) => {
    const divRef = useRef(null);
    const [divPosition, setDivPosition] = useState({ top: 0, left: 0 });
    const updateDivPosition = () => {
        if (divRef.current) {
            const rect = divRef.current.getBoundingClientRect();
            setDivPosition({ top: rect.top, left: rect.left });
        }
    };

    useEffect(() => {
        updateDivPosition();
    }, [children]);

    return (
        <div ref={divRef} className={`${!showScrollBar && 'scrollbar-none'} ${Styles.ScrollableComponnet} ${className || ''}`} style={{maxHeight: `calc(100vh - ${divPosition.top}px)`}} >
            {children}
        </div>
    )
}

export default ScrollableComponnet