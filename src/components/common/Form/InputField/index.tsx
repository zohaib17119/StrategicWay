import { Controller, useController, UseControllerProps } from "react-hook-form";
import Styles from "./styles.module.scss";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { useEffect, useState } from "react";
import { LuLock } from "react-icons/lu";
import { HiOutlineEnvelope } from "react-icons/hi2";

type IInputTypes =
  | "text"
  | "email"
  | "number"
  | "date"
  | "time"
  | "password"
  | "datetime-local"
  | "tel"
  | "url"
  | "range";
interface IInputField {
  name: string;
  type?: IInputTypes;
  label?: string;
  min?: string;
  max?: string;
  tag?: string;
  placeholder?: string;
  control: any | UseControllerProps["control"];
  defaultValue?: string | number | readonly string[];
  disabled?: boolean;
  onBlur?: any;
  haveMarginVertical?: boolean;
  color?: "transparent" | "colored";
  varaint?: "square" | "round" | "borderBottom" | "borderLess";
  step?: string;
  customClass?: string;
  page?: "login";
  onFocus?: () => void;         // Add this line
  onChange?: (e: any) => void;  // Add this line
  value? : string;
}

const InputField = ({
  control,
  disabled = false,
  color = "transparent",
  varaint = "square",
  haveMarginVertical = true,
  tag = "",
  customClass = "",
  onFocus,  
  onChange,
  value ,
  ...props
}: IInputField) => {
  const [inputType, setInputType] = useState<IInputTypes>("text");

  const {
    field: { name },
    fieldState: { error },
    formState: { isSubmitted },
  } = useController({
    ...props,
    control,
  });

  useEffect(() => {
    setInputType(props.type);
  }, [props.type]);

  const renderIcon = () => {
    if (tag === "password") {
      return <LuLock className="c-gray2" />;
    } else if (tag === "email") {
      return <HiOutlineEnvelope className="c-gray2" />;
    }
    return null;
  };

  return (
    <div
      className={`${Styles.inputField_main} ${Styles[color]} ${Styles[props.page]} ${Styles[varaint]
        } ${haveMarginVertical && "my-2"} ${Styles[customClass]}`}
    >
      {props.label && <label className="pb-2"> {props.label} </label>}
      <div
        className={`
          ${tag === "password" || tag === "email" ? 'd-flex align-items-center justify-content-center' : 'dflexCenter'} 
          ${tag === "password" || tag === "email" ? Styles.NewInpField
            : props.type === "password" ? Styles.passwordField_main : Styles.inpField}
        `}>
        {renderIcon() && (
          <span className="input-icon">
            {renderIcon()}
          </span>
        )}
        <Controller
          name={name}
          control={control}
          defaultValue={props.defaultValue}
          render={({ field }) => (
            <input
              type={inputType}
              {...field}
              placeholder={props.placeholder}
              disabled={disabled}
              min={props?.min}
              max={props?.max}
              step={props?.step}
              onBlur={props?.onBlur}
              onFocus={onFocus}  
              onChange={(e) => {
                field.onChange(e);
                if (onChange) 
                  onChange(e); 
              }}
              className={`${Styles[customClass]}`}
            />
          )}
        />
        {props.type === "password" ? (
          <>
            {inputType === "password" ? (
              <span
                onClick={() => setInputType("text")}
                className="cursor-pointer"
              >
                <AiOutlineEye className="c-gray2" />
              </span>
            ) : (
              <span
                onClick={() => setInputType("password")}
                className="cursor-pointer"
              >
                <AiOutlineEyeInvisible className="c-gray2" />
              </span>
            )}
          </>
        ) : (
          ""
        )}
        {tag === "email" ? <span className="cursor-pointer"></span> : ''}
      </div>
      {
        // Show error if it exists (either after submit or if manually set)
        error ? (
          <p className="c-red f16" id={`validation-schema-${name}`}>
            {error.message || "Invalid input!"}
          </p>
        ) : (
          ""
        )
      }
    </div>
  );
};

export default InputField;
