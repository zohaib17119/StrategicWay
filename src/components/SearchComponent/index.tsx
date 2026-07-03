import { useState, useEffect, useRef, lazy } from "react";
import { useNavigate } from "react-router-dom";
import debounce from "lodash/debounce";
import globalStyles from "src/global.module.scss";
import Styles from "./styles.module.scss";
import Skeleton from "react-loading-skeleton";
import { ImSpinner8 } from "react-icons/im";
import { useSearch } from "src/hooks/form/useSearch";
import { FaSearch } from "react-icons/fa";
import { useAuth } from "src/hooks/useAuth";
const RenderAvatar = lazy(() => import("src/components/common/RenderAvatar"));;

interface ISearchInput {
  icon?: boolean;
  endPoint: string;
  searchField: string;
  redirectUrl?: string;
  variant?: "search1" | "search3" | "search4";

  iconColor?: "primary" | "secondary";
  placeholder?: string;
  size?: "small";
  onClose?: any;
  customClasses?: string;
  showAvatar?: boolean;
}

const SearchComponent = ({ endPoint, searchField, icon = true, variant = "search1", redirectUrl, customClasses = "customClasses", iconColor = "primary", placeholder = "Search...", size, showAvatar = false, }: ISearchInput) => {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
    const { user } = useAuth();
  const { searchInTypesense, resetSearchResult, store: { searchResult, status: searchStatus } } = useSearch()


  useEffect(() => {
    const handleSearch = async () => {
      const text = query.trim();
      resetSearchResult()
      if (text.length >= 2) {
        const body = {
          query: text,
          query_by: searchField,
          filtered_by: user?.businessId
        };
        await searchInTypesense({ endPoint, body })
      }
    };
    const debounceHandleSearch = debounce(handleSearch, 3000);
    debounceHandleSearch();
  }, [query, searchField]);

  const handleInputChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    if (!value?.length) {
      resetSearchResult();
    }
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


  return (
    <div className={Styles.searchComp_main} ref={divRef}>
      <div className={`${Styles.searchMain} ${Styles[variant]} ${Styles[size]} ${Styles[customClasses]} dflexCenter`} >
        <input
          type="search"
          placeholder={placeholder}
          value={query}
          onChange={handleInputChange}
          onFocus={() => setShowDropdown(true)}
          className={Styles.inpField}
        />
        <div className={`${Styles.inpBtnsMain} dflexCenter`}>
          {searchStatus === 'pending' && query?.length ?
            <span className={Styles.loadingSpinner}>
              <ImSpinner8 />
            </span>
            : ''
          }
          {icon ?
            <button className={`${Styles[iconColor]}`}>
              <FaSearch />
            </button>
            :
            ""
          }
        </div>
      </div>

      {showDropdown && searchResult?.length && query?.length ? (
        <ul className={`${globalStyles.cardboxshadowqa}  ${Styles.searchComp_results}`}>
          {searchResult?.map((res, index) => {
            return (
              <li
                key={index}
                className="my-1 cursor-pointer f20 d-flex justify-content-between"
                onClick={() => {
                  navigate(`${redirectUrl}/${res?.document._id}`);
                  resetSearchResult();
                }}
              >
                <div className="dflexCenter gap-2">
                  {showAvatar ? (
                    <RenderAvatar
                      image={res.document?.profilePicUrl}
                      name={`${res.document?.firstName} ${res.document?.lastName}`}
                      varaint="round"
                      size="x-small"
                    />
                  ) : (
                    ""
                  )}
                  <span className="f18 text-capitalize">
                    {
                      searchField.split(",").map((mapRes, index) => {
                        return (
                          <span key={index}> {res?.document[mapRes.trim()]} </span>
                        )
                      })
                    }
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      ) : (
        ""
      )}

      {showDropdown && !searchResult?.length && query?.length >= 2 ? (
        <div className={`${globalStyles.cardboxshadowqa}  ${Styles.searchComp_results}`}>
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
        </div>
      ) : (
        ""
      )}
    </div>
  );
};

export default SearchComponent;