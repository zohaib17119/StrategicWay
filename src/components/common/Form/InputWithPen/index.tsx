import { Controller, useController, UseControllerProps } from "react-hook-form";
import Styles from "./styles.module.scss";
import { BsPencil } from "react-icons/bs";
import { useState } from "react";

type IInputTypes = "text" | "email" | "number" | "date" | "password";

interface IInputWithPen {
    name: string;
    type?: IInputTypes;
    label?: string;
    placeholder?: string;
    control: any | UseControllerProps["control"];
    defaultValue?: string | number | readonly string[];
    disabled?: boolean;
    step?: string
}

const InputWithPen = ({ control, type = 'text', disabled = false, ...props }: IInputWithPen) => {

    const {
        field: { name },
        fieldState: { error },
        formState: { isSubmitted },
    } = useController({
        ...props,
        control,
    });

    const [isDisabled, setIsDisabled] = useState(true)


    return (
        <div>
            {props.label && <label className="pb-2"> {props.label} </label>}
            <div>
                <Controller
                    name={name}
                    control={control}
                    defaultValue={props.defaultValue}
                    render={({ field }) => (
                        <div className={`${Styles.inputField_main} dflexCenter w-100 ${isDisabled ? Styles.disabledInpMain : ''}`}>
                            <input
                                type={type}
                                {...field}
                                placeholder={props.placeholder}
                                disabled={isDisabled}
                                step={props?.step}
                            />
                            {
                                disabled ? '' : <span onClick={() => setIsDisabled(false)}> <BsPencil /> </span>
                            }
                        </div>

                    )}
                />
            </div>
            {
                // isSubmitted flag is useed to show error onlu once form is submitted
                error && isSubmitted ? (
                    <p className="c-red f16" id={`validation-schema-${name}`}>
                        {error.message || "Invalid input!"}
                    </p>
                ) : ''
            }
        </div>
    );
};

export default InputWithPen;
