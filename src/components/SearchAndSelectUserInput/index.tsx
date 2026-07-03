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
import { useAppSelector } from "src/store";

interface ISearchAndSelectUserInput {
  endPoint: string;
  searchField: string;
  resultArray?: any[];
  setResultArray?: any;
  resultDepartmentArray?: any;
  setResultDepartmentArray?: any;
  resultRolesArray?:any;
  setResultRoleArray?: any;
  customClass?: string;
  showSelected?: boolean;
  label?: string;
  placeholder?: string;
  varaint?: "borderless" | "round" | "directMessage" | "squared";
  layoutType?: "hideDropdown" | "normal"
  inpLengthChk?: boolean;
  setInpLength?: any;
  selectMultiple?: boolean;
  disable?: boolean;
  onOptionPress?: Function;
  icon?: boolean;
  isDepartment?: boolean;
  resetTrigger?: number;
  isRole?: boolean;
  placeholderColor?: "grayColor" | "blackColor"
}

const SearchAndSelectUserInput = ({
  endPoint,
  searchField,
  resultArray,
  setResultArray,
  disable,
  resultDepartmentArray = [],
  setResultDepartmentArray = (data) => { },
  resultRolesArray = [],
  setResultRoleArray = (data) => { },
  customClass,
  showSelected = false,
  layoutType = 'normal',
  inpLengthChk = false,
  setInpLength,
  selectMultiple = true,
  onOptionPress,
  icon = false,
  isDepartment = false,
  isRole = false,
  resetTrigger,
  placeholderColor = "grayColor",
  ...props
}: ISearchAndSelectUserInput) => {
  const [query, setQuery] = useState("");
    const { user } = useAuth();

  const { searchInTypesense, searchDepartments, resetSearchResult, searchRoles, store: { searchResult, status: searchStatus, searchDepartment, searchRole } } = useSearch()


  useEffect(() => {
    const debounceTimeout = setTimeout(async () => {
      const text = query.trim();
      if (inpLengthChk) {
        setInpLength(text.length);
      }
      if (text.length >= 2) {
        const body = {
          query: text,
          query_by: searchField,
          filtered_by: `businessId:${user?.businessId}`,
        };
        await searchInTypesense({ endPoint, body });
        if (isDepartment) {
          await searchDepartments({ departmentName: text });
        }
        if (isRole) {
          await searchRoles({ roleName: text });
        }
      }
    }, 2000); // 2-second debounce

    return () => clearTimeout(debounceTimeout); // Cleanup to prevent multiple calls
  }, [query, searchField]);

  const handleInputChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    if (!value?.length) {
      resetSearchResult();
    }
  };

  const selectOption = (option, type: 'user' | 'department' | 'role' = 'user') => {
    setQuery("");
    if (type == 'user') {
      if (!selectMultiple && resultArray.length) return;
      const isAlreadySelected = resultArray.some(
        (ele) => ele._id === option.document._id
      );
      if (isAlreadySelected) return;
      setResultArray([...resultArray, option.document]);
    } else if (type == 'department' && isDepartment) {
      if (!selectMultiple && resultDepartmentArray.length) return;
      const isAlreadySelected = resultDepartmentArray.some(
        (ele) => ele._id === option._id
      );
      if (isAlreadySelected) return;
      setResultDepartmentArray([...resultDepartmentArray, option]);
    } else if (type == 'role' && isRole) {
      if (!selectMultiple && resultRolesArray.length) return;
      const isAlreadySelected = resultRolesArray.some(
        (ele) => ele._id === option._id
      );
      if (isAlreadySelected) return;
      setResultRoleArray([...resultRolesArray, option]);
    }
    setShowDropdown(false);
    if (onOptionPress) onOptionPress();
  };

  const divRef = useRef(null);
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    const handleDocumentClick = (event) => {
      if (divRef.current && !divRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("click", handleDocumentClick);

    return () => {
      document.removeEventListener("click", handleDocumentClick);
    };
  }, []);

  const removeUser = (user) => {
    const filteredUsers = resultArray?.filter((selUser) => selUser !== user);
    setResultArray([...filteredUsers]);
  };

  useEffect(() => {
    if (resetTrigger !== undefined) {
      setQuery("");
      setShowDropdown(false);
      resetSearchResult();
    }
  }, [resetTrigger]);  

  return (
    <div
      ref={divRef}
      className={`${Styles.searchComp_main} ${Styles[props?.varaint]} ${Styles[customClass]
        }`}
    >
      {props.label && <label htmlFor="searchInput">{props.label}</label>}

      <div className={`${Styles.inpFieldMain} dflexCenter`}>
        <input
          id={"searchInput"}
          style={{
            marginTop: "0px",
            borderColor: "rgb(0 0 0 / 50%)",
          }}
          type="text"
          placeholder={props.placeholder ? props.placeholder : "Search"}
          value={query}
          disabled={disable}
          onChange={handleInputChange}
          onFocus={() => setShowDropdown(true)}
          className={Styles[placeholderColor]}
        />
        {
          searchStatus === 'pending' && query?.length ? (
            <span className={Styles.loadingSpinner}>
              <ImSpinner8 />
            </span>
          ) : (
            icon ? (
              <span className={Styles.Searchicon}>
                <RiSearchLine />
              </span>
            ) : ""
          )
        }
      </div>
      {showDropdown && (searchResult?.length || (isDepartment && searchDepartment?.length) || (isRole && searchRole?.length)) && layoutType !== "hideDropdown" ? (
        <ul
          className={`${globalStyles.cardboxshadowqa} ${Styles.searchComp_results}`}
        >
          <SkeletonLoading
            loaded={searchStatus === "pending" ? false : true}
            loader={<UserListLoader />}
          >
            {searchResult?.length > 0 ? searchResult?.map((res, index) => {
              return (
                <li
                  key={index}
                  className="my-1 cursor-pointer f20 dflexCenter gap-2"
                  onClick={() => selectOption(res)}
                >
                  <RenderAvatar
                    image={res.document?.profilePicUrl}
                    name={`${res.document?.firstName} ${res.document?.lastName}`}
                    varaint="round"
                    size="x-small"
                  />
                  {
                    searchField.split(",").map((mapRes, index) => {
                      return (
                        <span key={index} className="f16">{res?.document[mapRes.trim()]}</span>
                      )
                    })
                  }
                </li>
              );
            }) : null}
            {(isDepartment && searchDepartment?.length) > 0 ? searchDepartment?.map((res, index) => {
              return (
                <li
                  key={index}
                  className="my-1 cursor-pointer f20 dflexCenter gap-2"
                  onClick={() => selectOption(res, 'department')}
                >
                  <RenderAvatar
                    name={`Dep`}
                    varaint="round"
                    size="x-small"
                  />
                  <span className="f16">{res.title} (Department)</span>
                </li>
              );
            }) : null}
            {(isRole && searchRole?.length) > 0 ? searchRole?.map((res, index) => {
              return (
                <li
                  key={index}
                  className="my-1 cursor-pointer f20 dflexCenter gap-2"
                  onClick={() => selectOption(res, 'role')}
                >
                  <RenderAvatar
                    name={`R`}
                    varaint="round"
                    size="x-small"
                  />
                  <span className="f16">{res.name} (Role)</span>

                </li>
              );
            }) : null}
          </SkeletonLoading>
        </ul>
      ) : showDropdown && !searchResult?.length && query?.length >= 2 && layoutType !== "hideDropdown" ? (
        <ul
          className={`${globalStyles.cardboxshadowqa} ${Styles.searchComp_results}`}
        >
          {searchStatus === 'pending' ?
            <>
              <div className='mt-3 mb-3 w-100'>
                <Skeleton height={20} />
              </div>
              <div className='mt-3 mb-3 w-100'>
                <Skeleton height={20} />
              </div>
            </>
            :
            <span>No search results...</span>
          }
        </ul>
      )
        : (
          ""
        )}

      {showSelected && resultArray?.length ? (
        <div className="dflexCenter gap-2 mt-3">
          {resultArray.map((user) => (
            <div
              key={user._id}
              className={`${Styles.selectedUser_avatarMain} dflexCenter gap-1 flex-column`}
            >
              <span onClick={() => removeUser(user)} className={`${Styles.removeUserIcon} cursor-pointer`}>
                <HiMiniXMark />
              </span>
              <div className={Styles.userAvatarMeet}>
                <RenderAvatar
                  image={user?.profilePicUrl}
                  name={`${user?.firstName} ${user?.lastName}`}
                  varaint="round"
                  size="small"
                />
              </div>
              <p className="f16 text-center oneline-text">
                {user?.firstName} {user?.lastName}
              </p>
            </div>
          ))}
        </div>
      ) : (
        ""
      )}
    </div>
  );
};

export default SearchAndSelectUserInput;