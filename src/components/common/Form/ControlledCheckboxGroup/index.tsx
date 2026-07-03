import React from "react";
import { Controller, useController, UseControllerProps } from "react-hook-form";
import Styles from "./styles.module.scss";

interface IControlledCheckboxGroup {
  name: string;
  label?: string;
  options: { label: string; value: string | number }[];
  control: any | UseControllerProps["control"];
  defaultValue?: string | number | readonly string[];
  disabled?: boolean;
  OnChange?: () => void;
  variant?: "borderLess" | "bordered";
  color?: "primary" | "secondary";
}

const ControlledCheckboxGroup = ({
  variant = "bordered",
  color = "secondary",
  control,
  disabled = false,
  options,
  ...props
}: IControlledCheckboxGroup) => {
  const {
    field: { onChange, onBlur, name, value, ref },
    fieldState: { error },
    formState: { isSubmitted },
  } = useController({
    ...props,
    control,
  });
  return (
    <div className={`${Styles.radioGroup_main} my-2`}>
      <div
        className={`${Styles.radiogroup_optionsMain}   ${Styles[variant]} dflexCenter gap-3`}
      >
        <Controller
          name={name}
          control={control}
          render={({ field }) => (
            <>
              <input
                type="checkbox"
                {...field}
                onChange={onChange}
                onBlur={onBlur}
                name={name}
                defaultChecked={value !== "" && value == "true" ? true : false}
                disabled={disabled}
                className={`${Styles[color]}`}
              />
              <label htmlFor={`${props.label}`} className="cursor-pointer f18">
                {props.label}
              </label>
            </>
          )}
        />
      </div>
      {error && isSubmitted ? (
        <p className="c-red f16" id={`validation-schema-${name}`}>
          {error?.message || "Invalid input!"}
        </p>
      ) : (
        ""
      )}
    </div>
  );
};

export default ControlledCheckboxGroup;
