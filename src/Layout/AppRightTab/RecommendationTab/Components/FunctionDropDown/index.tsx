import { useState, useRef, useEffect } from 'react';
import Styles from "./styles.module.scss";
import { IoIosArrowDown, IoIosArrowUp } from 'react-icons/io';

const FunctionDropDown = ({ PossessCardsList, setPossessCardsList , setCurrentPage }) => {
    const [ShowFunctionDropDownMenu, setShowFunctionDropDownMenu] = useState(false);
    const dropdownRef = useRef(null);

    const HandleSelectPossessCards = (e: any, item: any) => {
        if (item === "All" && e?.target.checked === true) {
            setPossessCardsList(PossessCardsList?.map(obj => {
                return {
                    ...obj, checked: true
                }
            }));
            setCurrentPage(1)
        } else if (item === "All" && e?.target.checked === false) {
            setPossessCardsList(PossessCardsList?.map(obj => {
                return {
                    ...obj, checked: false
                }
            }));
            setCurrentPage(1)
        } else {
            setPossessCardsList(PossessCardsList?.map(obj => obj?._id === item?._id ? { ...obj, checked: !obj.checked } : obj));
            setCurrentPage(1)
        }
    }

    const HandleReset = () => {
        setPossessCardsList(PossessCardsList?.map(obj => {
            return {
                ...obj, checked: false
            }
        }));
        setCurrentPage(1)
    }

    useEffect(() => {
        function handleClickOutside(event) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setShowFunctionDropDownMenu(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    return (
        <div className={Styles.FunctionDropdownMainWrapper} ref={dropdownRef}>
            <div className={Styles.FunctionDropDownHeaderWrapper} onClick={() => setShowFunctionDropDownMenu(!ShowFunctionDropDownMenu)}>
                <div className={Styles.FunctionDropDownHeading}>Function</div>
                {ShowFunctionDropDownMenu ? <IoIosArrowUp /> : <IoIosArrowDown />}
            </div>
            {ShowFunctionDropDownMenu && (
                <div className={Styles.FunctionDropDownBodyWrapper}>
                    {PossessCardsList?.length ?
                        <label htmlFor={"All"} className={Styles.FuncationDropDownMenuMain}>
                            <input
                                type="checkbox"
                                id={"All"}
                                checked={PossessCardsList.every((el) => el.checked)}
                                onChange={(e) => HandleSelectPossessCards(e, "All")}
                                value={"All"}
                            />
                            <div className={Styles.FunctionDropDownMenuHeading}>All Functions</div>
                        </label>
                        : null}

                    {PossessCardsList?.length ? PossessCardsList?.map((el) => {
                        return (
                            <>
                                <label htmlFor={el?.id} className={Styles.FuncationDropDownMenuMain}>
                                    <input
                                        type="checkbox"
                                        id={el?.id}
                                        checked={el?.checked}
                                        onChange={(e) => HandleSelectPossessCards(e, el)}
                                        value={el?.function}
                                    />
                                    <div className={Styles.FunctionDropDownMenuHeading}>{el.title}</div>
                                </label>
                            </>
                        )
                    }) : <div className={Styles.FunctionDropDownNoFuncationFound} >No Function Found</div>}

                    {PossessCardsList?.length ?
                        <div className={Styles.FunctionDropDownResetButton} onClick={() => HandleReset()}>Reset</div>
                        : null}
                </div>
            )
            }
        </div >
    );
};

export default FunctionDropDown;
