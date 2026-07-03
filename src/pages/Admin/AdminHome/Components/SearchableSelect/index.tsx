import { useEffect, useRef, useState } from 'react';
import Styles from "./styles.module.scss";
import { BsChevronDown, BsChevronUp } from 'react-icons/bs';

const SearchableSelect = ({ selectedItem, setSelectedItem, enableSearch = true, searchPlaceholder = "Type to search...", ...props }) => {
    const [showDropdown, setShowDropdown] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const selectRef = useRef(null);
    const inputRef = useRef(null);

    // Effect to handle clicks outside the dropdown
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (selectRef.current && !selectRef.current.contains(event.target)) {
                setShowDropdown(false);
                setSearchTerm(""); // Clear search when closing
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        
        // Cleanup the event listener on component unmount
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    // Filter the select list based on search term
    const filteredList = props.select_list?.filter(item =>
        item.label?.toLowerCase().includes(searchTerm.toLowerCase())
    ) || [];

    const handleDropdownToggle = () => {
        if (props.disable) return;
        
        const newShowDropdown = !showDropdown;
        setShowDropdown(newShowDropdown);
        
        // Focus on search input when opening dropdown
        if (newShowDropdown && enableSearch) {
            setTimeout(() => {
                inputRef.current?.focus();
            }, 0);
        }
        
        // Clear search when closing
        if (!newShowDropdown) {
            setSearchTerm("");
        }
    };

    const handleItemSelect = (item) => {
        setShowDropdown(false);
        setSelectedItem(item);
        setSearchTerm(""); // Clear search after selection
    };

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
    };

    // Handle keyboard navigation
    const handleKeyDown = (e) => {
        if (e.key === 'Escape') {
            setShowDropdown(false);
            setSearchTerm("");
        }
    };

    return (
        <div ref={selectRef} className={`${Styles.customSelectBox} ${Styles[props.customClass]} ${showDropdown ? Styles.show_Dropdown : ''}`}>
            <div 
                className={`cursor-pointer ${props.customClass? "": "dflexCenter"}  gap-3 ${Styles.selectItem}`} 
                onClick={handleDropdownToggle}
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
                    {enableSearch && (
                        <li className={Styles.searchContainer} onClick={(e) => e.stopPropagation()}>
                            <input
                                ref={inputRef}
                                type="text"
                                value={searchTerm}
                                onChange={handleSearchChange}
                                onKeyDown={handleKeyDown}
                                placeholder={searchPlaceholder}
                                className={Styles.searchInput}
                                autoComplete="off"
                            />
                        </li>
                    )}
                    <div className={Styles.scrollableItems}>
                        {filteredList.length > 0 ? (
                            filteredList.map((item) => (
                                <li 
                                    key={item.id || item._id}
                                    onClick={() => handleItemSelect(item)}
                                >
                                    {item.label}
                                </li>
                            ))
                        ) : (
                            enableSearch && searchTerm && (
                                <li className={Styles.noResults}>
                                    No results found
                                </li>
                            )
                        )}
                    </div>
                </ul>
            )}
        </div>
    );
};

export default SearchableSelect;
