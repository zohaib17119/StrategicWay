/* eslint-disable @typescript-eslint/no-explicit-any */
import  { useState, useEffect } from "react";
import Styles from "./styles.module.scss";
import { RiSearchLine } from "react-icons/ri";


function SelectWithSearch({ label, options, name, searchKey, insName, placeholder, customClasses, onSelect, state }: any) {

  const [showDropdown, setShowDropdown] = useState(false);
  const [optionList, setOptionList] = useState(options);
  const [searchValue, setSearchValue] = useState("");

  useEffect(() => {
    const search_by_user = options?.filter((value: any) => value[searchKey].toLowerCase().includes(searchValue.toLowerCase()));
    search_by_user.length > 0 ? setOptionList(search_by_user) : setOptionList([{ [searchKey]: 'No Result found' }]);
  }, [searchValue, JSON.stringify(options)]);

  useEffect(() => {
    if (insName) {
      setSearchValue(insName)
    }
  }, [insName])

  return (
    <>
      <div className={Styles.SelectWithSearchMainWrapper}>
        {label ? <label> {label} </label> : ''}
        <div className={Styles.SelectWithSearchMain}>
          <input
            type="search"
            placeholder={placeholder}
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            onClick={() => setShowDropdown(!showDropdown)}
          />
          <span className={Styles.SearchButton}>
            <RiSearchLine />
          </span>
        </div>
        <ul className={`${Styles.optionsBox} ${showDropdown ? Styles.show : ''}`}>
          {optionList?.map((option: any, index: number) => {
            return (
              <li className={Styles.selectList} key={index}
                onClick={() => {
                  if (option[searchKey] === 'No Result found') return;
                  setSearchValue(option[searchKey])
                  onSelect({ ...state, [name]: option._id })
                  setShowDropdown(!showDropdown)
                }}
              >
                {option[searchKey]}
              </li>
            );
          })}
        </ul>
      </div>
      {/* <div className={Styles.select_with_search}>
        {label ? <label> {label} </label> : ''}
        <input
          type="search"
          placeholder={placeholder}
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          onClick={() => setShowDropdown(!showDropdown)}
          className="searchInput-hideCrossIcon"
        />
        <button
          style={{ position: 'absolute', fontSize: '15px', top: '35px', color: 'lightgray' }}
        >
          <FaSearch />
        </button>
        <ul className={`${Styles.optionsBox} ${showDropdown ? Styles.show : ''}`}>
          {optionList?.map((option: any, index: number) => {
            return (
              <li
                className={Styles.selectList}
                key={index}
                onClick={() => {
                  if (option[searchKey] === 'No Result found') return;
                  setSearchValue(option[searchKey])
                  onSelect({ ...state, [name]: option._id })
                  setShowDropdown(!showDropdown)
                }}
              >
                {option[searchKey]}
              </li>
            );
          })}
        </ul>
      </div> */}
    </>
  );
}

export default SelectWithSearch;
