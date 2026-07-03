import { useEffect, useState, useRef } from "react";
import Styles_module from "./styles.module.scss";
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";

const MultiSelect = ({ options, smallWidth = false, placeholder, setOptions, setFunctionNames, functionNames, setCurrentPage, setPaginatedRecommendations, setHasMore, handleReset, HandleAll, }: any) => {
    const dropdownRef = useRef(null);
    const [showDropdown, setShowDropdown] = useState(false);

    const closeMenu = (event) => {
        if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
            setShowDropdown(false);
        }
    };

    const selectGoals = (e: any, item: any) => {
        const checked = e.target.checked

        setOptions(options.map(obj =>
            obj._id === item._id ? { ...obj, checked: !obj.checked } : obj
        ));
        setCurrentPage(1)
        setPaginatedRecommendations([])
        setHasMore(true)
        if (!checked) {
            const title = item?.title === "Learning and Development" ? "Leadership Learning" : item?.title
            const unselectItem = functionNames?.filter((el) => el !== title)
            setFunctionNames(unselectItem)
        }
        if (checked) {
            const newFunctionName = item.title === "Learning and Development" ? "Leadership Learning" : item?.title;
            setFunctionNames([...functionNames, newFunctionName]);
        }
    }

    useEffect(() => {
        document.addEventListener('click', closeMenu);
        return () => {
            document.removeEventListener('click', closeMenu);
        };
    }, []);

    const toggleMenu = (e) => {
        e.stopPropagation()
        setShowDropdown(!showDropdown)
    };

    return (
        <>
            <div className={`${Styles_module.MultiSelectBoxWrapper}`}>
                <div className={Styles_module.selectDropdown} ref={dropdownRef}>
                    <div className={Styles_module.selectboxDisplay}>
                        <span className={Styles_module.selectedItem}>
                            <input type='text' disabled placeholder={placeholder} />
                        </span>
                        <span className={Styles_module.dropdownIcon} onClick={toggleMenu}>
                            {
                                showDropdown ?
                                    <IoIosArrowUp />
                                    :
                                    <IoIosArrowDown />
                            }
                        </span>
                    </div>
                    <ul className={`${smallWidth ? Styles_module.dropdownMenuSmallWidth: Styles_module.dropdownMenu} ${showDropdown ? Styles_module.show : ""}`}>
                        {options?.length > 1 ?
                            <li className={Styles_module.selectList} key={"all"}>
                                <div className={Styles_module.All_Button} onClick={() => HandleAll()}>All Functions</div>
                            </li>
                            : null}
                        {options && options?.length > 0 ? options.map((element: any) => {
                            return (
                                <li className={Styles_module.selectList} key={element._id}>
                                    <label htmlFor={element._id} >
                                        <input
                                            type="checkbox"
                                            id={element._id}
                                            checked={element?.checked}
                                            onChange={(e) => selectGoals(e, element)}
                                            value={element.function}
                                        />
                                        <span> {element.title === "Learning and Development" ? "Learning" : element.title === "Rewards and Recognition" ? "Rewards" : element.title} </span>
                                    </label>
                                </li>
                            )
                        }) :
                            <li className={Styles_module.selectList} >
                                <div className={Styles_module.NotFound} >Not Function Found</div>
                            </li>}
                        {options?.length > 1 ?
                            <li className={Styles_module.selectList} key={"reset"}>
                                <div className={Styles_module.Reset_Button} onClick={() => handleReset()}>Reset Filter</div>
                            </li>
                            : null}
                    </ul>
                </div>
            </div>
        </>
    )
}

export default MultiSelect