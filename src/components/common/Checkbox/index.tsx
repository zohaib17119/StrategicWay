import Styles from "./styles.module.scss";
export const Checkbox = (props: any) => {
  return (
    <div className={`${Styles.checkboxMain} ${"dflexCenter"}`}>
      <input
        type="checkbox"
        id={props.id}
        value={props.value}
        name={props.name}
        onChange={props.onChange}
        {...props}
        className="cursor-pointer"
        defaultChecked={props.defaultChecked}
      />
      <label className="f16 graphik-reg cursor-pointer" htmlFor={props.id}>
        {props.label}
      </label>
    </div>
  );
};
