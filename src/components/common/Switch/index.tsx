import Styles from "./styles.module.scss";

interface IProps {
  isOn: boolean;
  handleToggle: any;
  customSwitchLabelClasses: any;
  customSwitchButtonClasses: any;
  customClasses?: string;
}
const Switch = ({
  isOn = false,
  handleToggle = () => {},
  customSwitchLabelClasses = "",
  customSwitchButtonClasses = "",
  customClasses = "",
}: IProps) => {
  return (
    <>
      <input
        checked={isOn}
        onChange={handleToggle}
        className={Styles.reactSwitchCheckbox}
        id={`react-switch-new`}
        type="checkbox"
      />
      <label
        className={`${Styles.reactSwitchLabel} ${customSwitchLabelClasses} ${Styles[customClasses]}`}
        htmlFor={`react-switch-new`}
      >
        <span
          className={`${Styles.reactSwitchButton} ${customSwitchButtonClasses}`}
        />
      </label>
    </>
  );
};

export default Switch;
