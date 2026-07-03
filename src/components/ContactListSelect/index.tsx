// ContactListSelect.tsx
import { lazy, useEffect, useMemo, useRef, useState } from "react";
import Styles from "./styles.module.scss";
const RenderAvatar = lazy(() => import("src/components/common/RenderAvatar"));
import InfiniteScroll from "react-infinite-scroll-component";
import SearchAndSelectContactInput from "src/components/SearchAndSelectContactInput";
import SkeletonLoading from "src/components/SkeletonLoading";
const UserListLoader = lazy(() => import("src/components/SkeltonLoaders/UserListLoader"));
import { useCrm } from "src/hooks/form/useCrm";

interface IContactListSelect {
  selectedContacts: any[];
  setSelectedContacts: (val: any[] | any) => void;
  multiple?: boolean;
  label?: string;
  disabled?: boolean;
  varaint?: "borderless" | "round" | "directMessage" | "squared";
  limit?: number;
  keepOpenOnSelect?: boolean;
  clearSelectionOnSearch?: boolean;
}

const ContactListSelect = ({
  multiple = false,
  selectedContacts = [],
  setSelectedContacts,
  disabled = false,
  varaint = "round",
  label,
  limit = 20,
  keepOpenOnSelect = true,
  clearSelectionOnSearch = true,
}: IContactListSelect) => {
  const { getContacts } = useCrm(null);

  const [showList, setShowList] = useState(false);
  const [list, setList] = useState<any[]>([]);
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [listLoaded, setListLoaded] = useState(false);

  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const clearOnSearchRef = useRef(clearSelectionOnSearch);
  const multipleRef = useRef(multiple);
  const limitRef = useRef(limit);
  const searchTermRef = useRef(searchTerm);
  const suppressClearOnSearchRef = useRef(false);

  useEffect(() => { clearOnSearchRef.current = clearSelectionOnSearch; }, [clearSelectionOnSearch]);
  useEffect(() => { multipleRef.current = multiple; }, [multiple]);
  useEffect(() => { limitRef.current = limit; }, [limit]);
  useEffect(() => { searchTermRef.current = searchTerm; }, [searchTerm]);

  const placeholder = useMemo(() => {
    if (!multiple && selectedContacts?.length) {
      const c = selectedContacts[0];
      return (c?.name || `${c?.firstName ?? ""} ${c?.lastName ?? ""}`)?.trim() || "Select Contact";
    }
    return "Select Contact";
  }, [multiple, selectedContacts]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) setShowList(false);
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  const buildQuery = (term: string) => (term ? `name=${encodeURIComponent(term)}` : "");

  const extract = (res: any): any[] => {
    if (Array.isArray(res)) return res;
    if (res?.payload?.data?.result?.data) return res.payload.data.result.data;
    if (res?.payload?.data?.result) return Array.isArray(res.payload.data.result) ? res.payload.data.result : res.payload.data.result?.data ?? [];
    if (res?.data?.result?.data) return res.data.result.data;
    if (res?.result?.data) return res.result.data;
    if (res?.data) return res.data;
    return [];
  };

  useEffect(() => {
    (async () => {
      setPage(1);
      setHasMore(true);
      setListLoaded(false);
      try {
        const res = await getContacts({ page: 1, limit: limitRef.current, query: buildQuery("") });
        const arr = extract(res);
        setList(Array.isArray(arr) ? arr : []);
        if ((Array.isArray(arr) ? arr.length : 0) < limitRef.current) setHasMore(false);
      } finally {
        setListLoaded(true);
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(async () => {
      if (!suppressClearOnSearchRef.current && clearOnSearchRef.current) {
        if (!multipleRef.current) setSelectedContacts(null as any);
        else setSelectedContacts([]);
      }
      suppressClearOnSearchRef.current = false;

      setIsSearching(true);
      setPage(1);
      setHasMore(true);
      const res = await getContacts({
        page: 1,
        limit: limitRef.current,
        query: buildQuery(searchTermRef.current),
      });
      const arr = extract(res);
      setList(arr);
      if (arr.length < limitRef.current) setHasMore(false);
      setIsSearching(false);
    }, 400);
    return () => debounceRef.current && clearTimeout(debounceRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchTerm]);

  const fetchMore = async () => {
    const next = page + 1;
    const res = await getContacts({
      page: next,
      limit: limitRef.current,
      query: buildQuery(searchTermRef.current),
    });
    const arr = extract(res);
    if (!arr.length) {
      setHasMore(false);
      return;
    }
    setList((p) => [...p, ...arr]);
    setPage(next);
    if (arr.length < limitRef.current) setHasMore(false);
  };

  const isChecked = (c: any) => selectedContacts?.some((s) => s?._id === c?._id);

  const toggle = (c: any) => {
    if (!multiple) {
      setSelectedContacts(c);
      suppressClearOnSearchRef.current = true;
      setSearchTerm("");
      if (!keepOpenOnSelect) setShowList(false);
      return;
    }
    if (isChecked(c)) setSelectedContacts(selectedContacts.filter((s) => s?._id !== c?._id));
    else setSelectedContacts([...selectedContacts, c]);
  };

  return (
    <div ref={wrapperRef} className={Styles.userlistSelectMain} onFocus={() => !disabled && setShowList(true)}>
      {label && <label className="pb-2 f16">{label}</label>}

      <SearchAndSelectContactInput
        searchField="name"
        layoutType="hideDropdown"
        inpLengthChk={false}
        setInpLength={() => {}}
        placeholder={placeholder}
        disable={disabled}
        varaint={varaint}
        placeholderColor={selectedContacts?.length && !multiple ? "blackColor" : "grayColor"}
        disableTypesense
        value={searchTerm}
        onQueryChange={setSearchTerm}
      />

      {showList && !disabled ? (
        <div className={`${Styles.usersListMain} scrollbar-none`}>
          <SkeletonLoading loaded={listLoaded && !isSearching} loader={<UserListLoader />}>
            <InfiniteScroll
              dataLength={list.length}
              next={fetchMore}
              hasMore={hasMore}
              height={"100%"}
              className={`${Styles.userListScroll} scrollbar-none`}
              loader={<UserListLoader />}
            >
              {list.length ? (
                list.map((contact: any) => (
                  <div key={contact?._id} className={`${Styles.userRow} dflexCenter my-2 gap-2`}>
                    <input
                      type="checkbox"
                      value={contact?._id}
                      onChange={() => toggle(contact)}
                      checked={isChecked(contact)}
                    />
                    <RenderAvatar
                      image={contact?.profilePicUrl}
                      name={contact?.name || `${contact?.firstName ?? ""} ${contact?.lastName ?? ""}`}
                      varaint="round"
                      size="m-small"
                    />
                    <div className={Styles.userDetails}>
                      <p className="f18">
                        {contact?.name || `${contact?.firstName ?? ""} ${contact?.lastName ?? ""}`}
                      </p>
                      <p className="f16">{contact?.email || contact?.organization?.name}</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="c-gray graphik-reg-i">No Results Found</div>
              )}
            </InfiniteScroll>
          </SkeletonLoading>
        </div>
      ) : null}
    </div>
  );
};

export default ContactListSelect;
