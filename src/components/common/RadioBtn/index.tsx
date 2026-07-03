/* eslint-disable @typescript-eslint/no-explicit-any */
import Styles from './styles.module.scss'

interface IRadioBtn{
    type?: string,
    name?: string,
    value?: string,
    id?: string,
    onChange?: any,
    label?: string,
    checked?: boolean;
}

function RadioBtn(
    {
        type = 'radio',
        name='gender',
        value='male',
        id='gender',
        checked = false,
        ...props
    }:IRadioBtn
) {

    return (
        <>
            <div className={Styles.RadioBtn} onChange={props.onChange}>
                <input type={type} value={value} name={name} id={id} onChange={props.onChange} checked={checked}/>
                { props.label ? <label htmlFor={id}> {props.label} </label> : '' }
            </div>
        </>
    );
}



export default RadioBtn;