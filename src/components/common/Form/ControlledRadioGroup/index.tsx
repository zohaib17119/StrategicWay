import React from "react";
import { useController, UseControllerProps } from "react-hook-form";
import Styles from "./styles.module.scss";

interface IControlledRadioGroup {
  name: string;
  label?: string;
  options: { label: string; value: string | number, icon?: any, note?: string }[];
  control: any | UseControllerProps["control"];
  defaultValue?: string | number | readonly string[];
  disabled?: boolean;
  OnChange?: () => void;
  iconPosition?:string;
  varient?: "borderLess" | "bordered" | "showIconAndLabelOnly" | "widthFitContent" | "singlOptionInLine";
  color?: "primary" | "secondary";
}

const ControlledRadioGroup = ({
  varient = "bordered",
  color = "secondary",
  control,
  disabled = false,
  options,
  iconPosition,
  ...props
}: IControlledRadioGroup) => {
  const {
    field: { onChange, onBlur, name, value, ref },
    fieldState: { error },
  } = useController({
    ...props,
    control,
  });

  return (
    <div className={`${Styles.radioGroup_main} ${Styles[iconPosition]} my-2`}>
      {props.label && <label className="pb-2 f16"> {props.label} </label>}
      <div
        className={`${Styles.radiogroup_optionsMain} ${Styles[varient]} d-flex gap-3`}
      >
        {options.map((option) => (
          <div key={option.value} className={`dflexCenter gap-2`}>
            <input
              type="radio"
              value={option.value}
              onChange={onChange}
              onBlur={onBlur}
              name={name}
              checked={option.value === value}
              disabled={disabled}
              id={`${option.value}`}
              className={`${Styles[color]}`}
            />
            <div className={`${Styles.inpLabl_main} cursor-pointer  f16 dflexCenter gap-1 ${option.value === value ? Styles.selectedLabel : ''}`}>
              <label htmlFor={`${option.value}`} >
                <span className={Styles.inpIcon}>{option?.icon}</span>
                <span>{option.label}</span>
              </label>
              {option?.note ? <p className="f18 c-gray">{option?.note}</p> : ''}
            </div>
          </div>
        ))}
      </div>
      {iconPosition &&
        <p>
          {options.map((option) => (
            <div>
              {option.value === value ? (
                <>
                  {option?.note ? <p className="f16 m-2 graphik-reg ">{option?.note}</p> : ''}
                </>
              ) : ''}
            </div>
            ))
          }
        </p>
      }
      {error && (
        <p className="c-red f16" id={`validation-schema-${name}`}>
          {error.message || "Invalid input!"}
        </p>
      )}
    </div>
  );
};

export default ControlledRadioGroup;
