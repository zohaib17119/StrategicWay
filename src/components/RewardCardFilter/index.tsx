import Styles from './styles.module.scss';

interface IRewardCardFilterProps {
  defaultValue: string;
  fiterOptions: { value: string; label: string }[];
  disabled: boolean;
  onchangedValue?: (value: { value: string; label: string }) => void;
}

const RewardCardFilter = ({ defaultValue, fiterOptions, disabled, onchangedValue }: IRewardCardFilterProps) => {
  const Alerter = (e) => {
    return (
      onchangedValue({ ...fiterOptions[e.target.value - 1] })
    )
  }
  return (
    <div className={Styles.cardSelect}>
      <select onChange={Alerter} className="form-select" name="" id="" defaultValue={defaultValue} disabled={disabled}>
        {fiterOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default RewardCardFilter;
