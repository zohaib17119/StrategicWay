/* eslint-disable @typescript-eslint/no-explicit-any */
import Styles from './styles.module.scss'

interface ISkill{
    icon?: any,
    label?: string,
}
function Skill(props:ISkill) {
    return (
        <li className={Styles.skillItem}>
            <span className={Styles.icon}>
                {props.icon}
            </span>
            <span> {props.label} </span>
        </li>
    );
}

export default Skill;
