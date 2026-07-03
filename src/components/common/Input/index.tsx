import React from 'react'
import Styles from "./styles.module.scss"

interface InputProps {
    label?: string;
    name: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
    placeholder?: string;
    value: string | number;
    type?: string;
    disabled?: boolean;
}

const Input = ({ label, name, onChange, placeholder,onBlur, value, type = "text", disabled } : InputProps) => {
    return (
        <>
            {label && <label>{label}</label>}
            <input
                type={type}
                name={name}
                className={Styles.FieldInput}
                value={value}
                placeholder={placeholder}
                onChange={onChange}
                onBlur={onBlur}
                disabled={disabled}
            />
        </>
    )
}

export default Input