import Styles from './styles.module.scss'
interface IProfileCount{
  variant: string,
  count: number | string,
  text: string,
  onClick?: () => void;
}

function formatCount(value: number | string): string {
  const num = typeof value === 'string' ? parseFloat(value) : value;
  
  if (isNaN(num)) return '0';
  
  if (num >= 1000000) {
    const rounded = Math.round(num / 1000000);
    return `${rounded}M+`;
  } else if (num >= 1000) {
    const rounded = Math.round(num / 1000);
    return `${rounded}K+`;
  } else if (num >= 100) {
    const rounded = Math.round(num / 100) * 100;
    return `${rounded}+`;
  }
  
  return `${num}`;
}

function ProfileCount( { variant = 'primary', count, text , onClick}:IProfileCount ) {
  return (
    <div className={Styles.countDiv} onClick={onClick}>
      <span
        className={` ${Styles.count} ${Styles[variant]} `}>
        {formatCount(count)}
      </span>
      <span className={Styles.text}>
        {text}
      </span>
    </div>
  )
}
export default ProfileCount