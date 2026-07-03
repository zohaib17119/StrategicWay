import Styles from "../styles.module.scss"

const ItemsPerPageSelect = ({ options, selectedOption, setSelectedOption }) => {
  return (
    <div className="items-per-page-select">
      <label htmlFor="items-per-page" className='c-primary '>Items per page:</label>
      <select
        id="items-per-page"
        className={`${Styles.itemSelect} mx-3`}
        value={selectedOption}
        onChange={(e) => setSelectedOption(Number(e.target.value))}
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
};


export default ItemsPerPageSelect;