import { useState, useRef, useEffect } from 'react';
import Styles from "./styles.module.scss";
import { IoIosArrowDown, IoIosArrowUp } from 'react-icons/io';

const GoalsDropDown = ({ GoalsList, SelectedGoal, setSelectedGoal, }) => {
    const [ShowGoalDropDownMenu, setShowGoalDropDownMenu] = useState(false);
    const dropdownRef = useRef(null);

    const HandleSelectGoals = (Goal) => {
        if (SelectedGoal?._id === Goal?._id) return
        setSelectedGoal(Goal)
    }

    useEffect(() => {
        function handleClickOutside(event) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setShowGoalDropDownMenu(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };

    }, []);

    return (
        <div className={Styles.GoalDropdownMainWrapper} ref={dropdownRef}>
            <div className={Styles.GoalDropDownHeaderWrapper} onClick={() => setShowGoalDropDownMenu(!ShowGoalDropDownMenu)}>
                <div className={Styles.GoalDropDownHeading}>Goals</div>
                {ShowGoalDropDownMenu ? <IoIosArrowUp /> : <IoIosArrowDown />}
            </div>
            {ShowGoalDropDownMenu && (

                <div className={Styles.GoalDropDownBodyWrapper}>
                    {GoalsList?.length ?
                        <div className={`${Styles.GoalDropDownMenuHeading} ${!SelectedGoal?._id ? Styles.Show : null}`} onClick={() => !SelectedGoal?._id ? null : HandleSelectGoals({})}>All Goals</div>
                        : null}
                    {GoalsList?.length ? GoalsList?.map((el) => {
                        return (
                            <>
                                <div key={el?._id} className={`${Styles.GoalDropDownMenuHeading} ${SelectedGoal?._id === el?._id ? Styles.Show : null}`} onClick={() => HandleSelectGoals(el)}>{el?.title}.</div>
                            </>
                        )
                    }) :
                        <div className={`${Styles.GoalDropDownMenuNotGoalFound}`}>No Goal Found</div>
                    }
                </div>

            )
            }
        </div >
    );
};

export default GoalsDropDown;
