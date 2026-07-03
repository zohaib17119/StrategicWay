// SearchAndSelectContactInput.tsx
import { useState, useEffect, useRef } from "react";
import globalStyles from "src/global.module.scss";
import Styles from "./styles.module.scss";
import RenderAvatar from "../common/RenderAvatar";
import { HiMiniXMark } from "react-icons/hi2";
import { useAuth } from "src/hooks/useAuth";
import { useSearch } from "src/hooks/form/useSearch";
import SkeletonLoading from "src/components/SkeletonLoading";
import UserListLoader from "src/components/SkeltonLoaders/UserListLoader";
import { ImSpinner8 } from "react-icons/im";
import Skeleton from "react-loading-skeleton";
import { RiSearchLine } from "react-icons/ri";

interface IsearchAndSelectContactInput {
  endPoint?: string;
  searchField: string;
  resultArray?: any[];
  setResultArray?: any;
  resultDepartmentArray?: any;
  setResultDepartmentArray?: any;
  resultRolesArray?: any;
  setResultRoleArray?: any;
  customClass?: string;
  showSelected?: boolean;
  label?: string;
  placeholder?: string;
  varaint?: "borderless" | "round" | "directMessage" | "squared";
  layoutType?: "hideDropdown" | "normal";
  inpLengthChk?: boolean;
  setInpLength?: any;
  selectMultiple?: boolean;
  disable?: boolean;
  onOptionPress?: Function;
  icon?: boolean;
  isDepartment?: boolean;
  isRole?: boolean;
  placeholderColor?: "grayColor" | "blackColor";
  disableTypesense?: boolean;
  onQueryChange?: (q: string) => void;
  value?: string;
}

const SearchAndSelectContactInput = ({
  endPoint,
  searchField,
  resultArray = [],
  setResultArray = () => {},
  disable,
  resultDepartmentArray = [],
  setResultDepartmentArray = () => {},
  resultRolesArray = [],
  setResultRoleArray = () => {},
  customClass,
  showSelected = false,
  layoutType = "normal",
  inpLengthChk = false,
  setInpLength = () => {},
  selectMultiple = true,
  onOptionPress,
  icon = false,
  isDepartment = false,
  isRole = false,
  placeholderColor = "grayColor",
  disableTypesense = false,
  onQueryChange,
  value,
  ...props
}: IsearchAndSelectContactInput) => {
  const [query, setQuery] = useState(value ?? "");
  const { user } = useAuth();
  const {
    searchInTypesense,
    searchDepartments,
    resetSearchResult,
    searchRoles,
    store: { searchResult, status: searchStatus, searchDepartment, searchRole },
  } = useSearch();

  useEffect(() => {
    if (value !== undefined && value !== query) setQuery(value);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  useEffect(() => {
    if (disableTypesense) return;
    const timeout = setTimeout(async () => {
      const text = (value ?? query).trim();
      if (inpLengthChk) setInpLength(text.length);
      if (text.length >= 2) {
        const body = {
          query: text,
          query_by: searchField,
          filtered_by: `businessId:${user?.businessId}`,
        };
        await searchInTypesense({ endPoint: endPoint || "", body });
        if (isDepartment) await searchDepartments({ departmentName: text });
        if (isRole) await searchRoles({ roleName: text });
      }
    }, 2000);
    return () => clearTimeout(timeout);
  }, [
    disableTypesense,
    endPoint,
    inpLengthChk,
    isDepartment,
    isRole,
    query,
    value,
    searchDepartments,
    searchField,
    searchInTypesense,
    searchRoles,
    setInpLength,
    user?.businessId,
  ]);

  const handleInputChange = (e) => {
    const val = e.target.value;
    setQuery(val);
    onQueryChange?.(val);
    if (!val?.length) {
      resetSearchResult();
      if (inpLengthChk) setInpLength(0);
    }
  };

  const divRef = useRef(null);
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    const handleDocumentClick = (event) => {
      if (divRef.current && !divRef.current.contains(event.target)) setShowDropdown(false);
    };
    document.addEventListener("click", handleDocumentClick);
    return () => document.removeEventListener("click", handleDocumentClick);
  }, []);

  const selectOption = (option, type: "user" | "department" | "role" = "user") => {
    setQuery("");
    if (type === "user") {
      if (!selectMultiple && resultArray.length) return;
      const exists = resultArray.some((ele) => ele._id === option.document._id);
      if (exists) return;
      setResultArray([...resultArray, option.document]);
    } else if (type === "department" && isDepartment) {
      if (!selectMultiple && resultDepartmentArray.length) return;
      const exists = resultDepartmentArray.some((ele) => ele._id === option._id);
      if (exists) return;
      setResultDepartmentArray([...resultDepartmentArray, option]);
    } else if (type === "role" && isRole) {
      if (!selectMultiple && resultRolesArray.length) return;
      const exists = resultRolesArray.some((ele) => ele._id === option._id);
      if (exists) return;
      setResultRoleArray([...resultRolesArray, option]);
    }
    setShowDropdown(false);
    onOptionPress?.();
  };

  const removeUser = (u) => {
    const filtered = resultArray?.filter((selUser) => selUser !== u);
    setResultArray([...filtered]);
  };

  return (
    <div ref={divRef} className={`${Styles.searchComp_main} ${Styles[props?.varaint]} ${Styles[customClass] || ""}`}>
      {props.label && <label htmlFor="searchInput">{props.label}</label>}

      <div className={`${Styles.inpFieldMain} dflexCenter`}>
        <input
          id="searchInput"
          style={{ marginTop: 0, borderColor: "rgb(0 0 0 / 50%)" }}
          type="text"
          placeholder={props.placeholder ?? "Search"}
          value={value ?? query}
          disabled={disable}
          onChange={handleInputChange}
          onFocus={() => setShowDropdown(true)}
          className={Styles[placeholderColor]}
        />
        {searchStatus === "pending" ? (
          <span className={Styles.loadingSpinner}><ImSpinner8 /></span>
        ) : (
          <></>
          // <span className={Styles.Searchicon}><RiSearchLine /></span>
        )}
      </div>

      {!disableTypesense && showDropdown && (searchResult?.length ||
        (isDepartment && searchDepartment?.length) ||
        (isRole && searchRole?.length)) &&
        layoutType !== "hideDropdown" ? (
        <ul className={`${globalStyles.cardboxshadowqa} ${Styles.searchComp_results}`}>
          <SkeletonLoading loaded={searchStatus !== "pending"} loader={<UserListLoader />}>
            {searchResult?.length ? searchResult.map((res, i) => (
              <li key={i} className="my-1 cursor-pointer f20 dflexCenter gap-2" onClick={() => selectOption(res)}>
                <RenderAvatar
                  image={res.document?.profilePicUrl}
                  name={`${res.document?.firstName} ${res.document?.lastName}`}
                  varaint="round"
                  size="x-small"
                />
                {searchField.split(",").map((f, idx) => (
                  <span key={idx} className="f16">{res?.document[f.trim()]}</span>
                ))}
              </li>
            )) : null}
            {(isDepartment && searchDepartment?.length) ? searchDepartment.map((res, i) => (
              <li key={i} className="my-1 cursor-pointer f20 dflexCenter gap-2" onClick={() => selectOption(res, "department")}>
                <RenderAvatar name="Dep" varaint="round" size="x-small" />
                <span className="f16">{res.title} (Department)</span>
              </li>
            )) : null}
            {(isRole && searchRole?.length) ? searchRole.map((res, i) => (
              <li key={i} className="my-1 cursor-pointer f20 dflexCenter gap-2" onClick={() => selectOption(res, "role")}>
                <RenderAvatar name="R" varaint="round" size="x-small" />
                <span className="f16">{res.name} (Role)</span>
              </li>
            )) : null}
          </SkeletonLoading>
        </ul>
      ) : showDropdown && !disableTypesense && !(searchResult?.length) && (value ?? query)?.length >= 2 && layoutType !== "hideDropdown" ? (
        <ul className={`${globalStyles.cardboxshadowqa} ${Styles.searchComp_results}`}>
          {searchStatus === "pending" ? (
            <>
              <div className="mt-3 mb-3 w-100"><Skeleton height={20} /></div>
              <div className="mt-3 mb-3 w-100"><Skeleton height={20} /></div>
            </>
          ) : (
            <span>No search results...</span>
          )}
        </ul>
      ) : null}

      {showSelected && resultArray?.length ? (
        <div className="dflexCenter gap-2 mt-3">
          {resultArray.map((u) => (
            <div key={u._id} className={`${Styles.selectedUser_avatarMain} dflexCenter gap-1 flex-column`}>
              <span onClick={() => removeUser(u)} className="cursor-pointer"><HiMiniXMark /></span>
              <RenderAvatar image={u?.profilePicUrl} name={`${u?.firstName} ${u?.lastName}`} varaint="round" size="small" />
              <p className="f16 text-center oneline-text">{u?.firstName} {u?.lastName}</p>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
};

export default SearchAndSelectContactInput;
