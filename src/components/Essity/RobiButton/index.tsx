const RobiIcon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/RobiAiColorfullIcon.png";
import Button from 'src/components/common/Button';
import Styles from './style.module.scss';

type RobiDataAnalyzeProps = {
  placeholder?: string;
  buttonLabel?: string;
  onClick?: () => void;
  value?: string;
  onChange?: (value: string) => void;
  loadingStates?: boolean;
  disabled?: boolean;
};

function RobiDataAnalyze({
  placeholder = 'Ask Robi a specific question about your data (optional)',
  buttonLabel = 'Analyze Data',
  onClick,
  value,
  onChange,
  loadingStates,
  disabled = false,
}: RobiDataAnalyzeProps) {
  return (
    <div className={Styles.RobiROute}>
      <div className={Styles.RobiMessageMain}>
        <div className={Styles.RobiMessageImage}>
          <img fetchPriority="high" decoding="async"src={RobiIcon} alt="Robi Icon" />
        </div>

        <input
          type="text"
          className={Styles.RobiInput}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          disabled={disabled}
          id="robiSocialStrategyInputField"
          name="robiSocialStrategyInput"
        />
      </div>

      <Button
        label={buttonLabel}
        customClasses={`robiAnalyzDataBtn`}
        onClick={onClick}
        isLoading={loadingStates}
        disable={loadingStates}
      />
    </div>
  );
}

export default RobiDataAnalyze;