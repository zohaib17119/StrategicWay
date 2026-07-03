import { useEffect, useRef, useState } from 'react';
import Styles from "./styles.module.scss";
import { BsChevronDown, BsChevronUp } from 'react-icons/bs';

const CustomSelect = ({ selectedItem, setSelectedItem, ...props }) => {
    const [showDropdown, setShowDropdown] = useState(false);
    const selectRef = useRef(null);

    // Effect to handle clicks outside the dropdown
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (selectRef.current && !selectRef.current.contains(event.target)) {
                setShowDropdown(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        
        // Cleanup the event listener on component unmount
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    return (
        <div ref={selectRef} className={`${Styles.customSelectBox} ${Styles[props.customClass]} ${showDropdown ? Styles.show_Dropdown : ''}`}>
            <div 
                className={`cursor-pointer ${props.customClass? "": "dflexCenter"}  gap-3 ${Styles.selectItem}`} 
                onClick={props.disable ? null : () => setShowDropdown(!showDropdown)}
            >
                <span className={Styles.addMarginRight}>
                    {selectedItem?.label || props.placeholder || "Select Option"}
                </span>
                {showDropdown ? 
                    <BsChevronUp className={`${props.iconColor == "black"? "c-black": "c-primary"} f20 cursor-pointer ${Styles.selectIcon}`} /> 
                    : 
                    <BsChevronDown className={`${props.iconColor == "black"? "c-black": "c-primary"} f20 cursor-pointer ${Styles.selectIcon}`} />
                }
            </div>
            {showDropdown && (
                <ul className={Styles.selectDropdown}>
                    {props.select_list?.map((item) => (
                        <li 
                        key={item.id || item._id}
                            onClick={() => {
                                setShowDropdown(false);
                                setSelectedItem(item);
                            }}
                        >
                            {item.label}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default CustomSelect;
