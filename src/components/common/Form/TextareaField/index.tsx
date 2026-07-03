import { Controller, useController, UseControllerProps } from "react-hook-form";
import Styles from "./styles.module.scss";

interface ITextareaField {
  name: string;
  label?: string;
  placeholder?: string;
  control: any | UseControllerProps["control"];
  defaultValue?: string;
  disabled?: boolean;
  onBlur?: any;
  haveMarginVertical?: boolean;
  customClass?: string;
  variant?: "square" | "round" | "borderBottom" | "borderLess";
  page?: "login";
}

const TextareaField = ({
  control,
  disabled = false,
  haveMarginVertical = true,
  customClass = "",
  variant = "square",
  ...props
}: ITextareaField) => {
  const {
    field: { name },
    fieldState: { error },
    formState: { isSubmitted },
  } = useController({
    ...props,
    control,
  });
  const autoExpand = (event) => {
    const MAX_LINES = 5;
    const lineHeight = 20; // This should match your CSS or be dynamically calculated if needed
    
    event.target.style.height = 'auto';
    
    const maxScrollHeight = MAX_LINES * lineHeight;
    if (event.target.scrollHeight > maxScrollHeight) {
      // If the content would take more than 4 lines, set height to max and enable scrolling
      event.target.style.height = `${maxScrollHeight}px`;
      event.target.style.overflowY = 'auto'; // Enable vertical scroll
    } else {
      // Content fits within 4 lines, expand without enabling scroll
      event.target.style.height = event.target.scrollHeight + 'px';
      event.target.style.overflowY = 'hidden'; // Hide vertical scroll
    }
  };
  return (
    <div
      className={`${Styles.inputField_main} ${Styles[props.page]} ${haveMarginVertical && "my-2"} ${Styles[variant]} ${Styles[customClass]}`}
    >
      {props.label && <label className="pb-2"> {props.label} </label>}
      <div className={`${Styles.textareaField} dflexCenter`}>
        <Controller
          name={name}
          control={control}
          defaultValue={props.defaultValue}
          render={({ field }) => (
            <textarea
              {...field}
              placeholder={props.placeholder}
              disabled={disabled}
              onBlur={props.onBlur}
              onInput={autoExpand} 
              className={`${Styles[customClass]}`}
              rows={1}
            />
          )}
        />
      </div>
      {
        // isSubmitted flag is used to show error only once form is submitted
        error && isSubmitted ? (
          <p className="c-secondary f16" id={`validation-schema-${name}`}>
            {error.message || "Invalid input!"}
          </p>
        ) : (
          ""
        )
      }
    </div>
  );
};

export default TextareaField;
