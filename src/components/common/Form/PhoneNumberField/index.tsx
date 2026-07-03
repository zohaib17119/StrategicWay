// "With country select" component.
import PhoneInputWithCountry from "react-phone-number-input/react-hook-form";
import "react-phone-number-input/style.css";
import Styles from "./styles.module.scss";

interface IPhoneNumberField {
  name: string;
  control: any;
  label?: string;
  haveMarginVertical?: boolean;
  showLabel?: boolean;
  errorMessage?: string;
  disabled?: boolean;
}
const PhoneNumberField = ({showLabel = true,haveMarginVertical = true,disabled = false ,...props}: IPhoneNumberField) => {

  return (
    <div
      className={`${Styles.phonefield_main} ${haveMarginVertical && "my-2"}`}
    >
      {showLabel && (
        <label className="pb-2"> {props.label || "Phone Number"} </label>
      )}
      <PhoneInputWithCountry
        name={props.name}
        control={props.control}
        limitMaxLength={true}
        className={Styles.phoneInpDiv}
        disabled={disabled}
      />
      {
        props?.errorMessage?.length ?
          <p className="c-red f16"> {props?.errorMessage} </p>
          : ''
      }
    </div>
  );
};

export default PhoneNumberField;
