import Styles from "./styles.module.scss";
interface IToggleButton {
  color?: "primary" | "secondary" | "yellow" | "green";
  customClasses?: string;
  label?: string;
  labelbefore?: string;
  size?: "medium" | "small" | "large";
  toggle: boolean;
  setToggle: () => void;
}
const ToggleButton = ({
  color = "yellow",
  size = "medium",
  customClasses,
  setToggle,
  ...props
}: IToggleButton) => {

  return (
    <div className={`dflexCenter gap-2`}>
      {props.labelbefore && <label> {props.labelbefore} </label>}
      <button
        className={` ${customClasses} ${Styles.toggleButton_main} ${props.toggle ? Styles.toggle_on : ""} ${Styles[size]} ${Styles[color]}`}
        onClick={setToggle} // Simplified toggle function
        type="button"
      >
        <span></span>
      </button>
      {props.label && <label> {props.label} </label>}
    </div>
  );
};

export default ToggleButton;
