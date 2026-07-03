import { Controller, useController, UseControllerProps } from "react-hook-form";
import Styles from "./styles.module.scss";


interface ControlledTextArea {
  name: string;
  label?: string;
  height?: string;
  placeholder?: string;
  control: any | UseControllerProps["control"];
  disabled?: boolean;
  variant?: 'square' | 'borderBottom'
  customClass?: string;
}

const ControlledTextArea = ({
  control,
  height,
  disabled = false,
  variant = 'square',
  customClass,
  ...props
}: ControlledTextArea) => {

  const {
    field: { name },
    fieldState: { error },
    formState: { isSubmitted },
  } = useController({
    ...props,
    control,
  });

  return (
    <div className={`${Styles.textarea_main} ${Styles[variant]} ${Styles[customClass]}  ${Styles[height]} my-2`}>
      {props.label && <label className="pb-2"> {props.label} </label>}
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <textarea
            {...field}
            placeholder={props.placeholder}
            disabled={disabled}
          ></textarea>
        )}
      />
      {
        // isSubmitted flag is useed to show error onlu once form is submitted
        error && isSubmitted ? (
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

export default ControlledTextArea;
