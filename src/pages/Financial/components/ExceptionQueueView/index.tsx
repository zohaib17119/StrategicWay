import { useState } from "react";
import { FiChevronLeft, FiSearch, FiChevronDown } from "react-icons/fi";
import styles from "./styles.module.scss";

type ExceptionType = "all" | "bill" | "invoice" | "bank_transaction";

interface ExceptionItem {
  id: string;
  type: ExceptionType;
  title: string;
  amount: string;
  date: string;
  description?: string;
  tags?: string[];
  actions: string[];
}

interface ExceptionQueueViewProps {
  onBack: () => void;
  exceptions?: ExceptionItem[];
}

const filterTabs = [
  { id: "all", label: "Total Exceptions", countKey: "all" },
  { id: "bill", label: "Overdue Bills", countKey: "bill" },
  { id: "invoice", label: "Overdue Invoices", countKey: "invoice" },
  { id: "bank_transaction", label: "Unmatched Transactions", countKey: "bank_transaction" },
];

const getTypeBadge = (type: ExceptionType): { label: string; className: string } => {
  switch (type) {
    case "bill":
      return { label: "BILL", className: "badgeCategorize" };
    case "invoice":
      return { label: "INVOICE", className: "badgeDuplicate" };
    case "bank_transaction":
      return { label: "BANK TXN", className: "badgeNewVendor" };
    default:
      return { label: "OTHER", className: "badgeDefault" };
  }
};

const ExceptionQueueView: React.FC<ExceptionQueueViewProps> = ({
  onBack,
  exceptions = [],
}) => {
  const [activeFilter, setActiveFilter] = useState<ExceptionType>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterDropdownOpen, setFilterDropdownOpen] = useState(false);

  const getCounts = () => ({
    all: exceptions.length,
    bill: exceptions.filter((e) => e.type === "bill").length,
    invoice: exceptions.filter((e) => e.type === "invoice").length,
    bank_transaction: exceptions.filter((e) => e.type === "bank_transaction").length,
  });

  const counts = getCounts();

  const filteredExceptions = exceptions.filter((exception) => {
    const matchesFilter = activeFilter === "all" || exception.type === activeFilter;
    const matchesSearch =
      searchQuery === "" ||
      exception.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      exception.amount.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (exception.description?.toLowerCase().includes(searchQuery.toLowerCase()) ?? false);
    return matchesFilter && matchesSearch;
  });

  const handleTagClick = (tag: string, exceptionId: string) => {
    console.log(`Tag "${tag}" clicked for exception ${exceptionId}`);
  };

  const handleActionClick = (action: string, exceptionId: string) => {
    console.log(`Action "${action}" clicked for exception ${exceptionId}`);
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <button type="button" className={styles.backButton} onClick={onBack}>
          <FiChevronLeft size={20} />
        </button>
        <div className={styles.filterTabs}>
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`${styles.filterTab} ${activeFilter === tab.id ? styles.filterTabActive : ""}`}
              onClick={() => setActiveFilter(tab.id as ExceptionType)}
            >
              <span className={styles.tabCount}>{counts[tab.countKey as keyof typeof counts]}</span>
              <span className={styles.tabLabel}>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className={styles.searchBar}>
        <div className={styles.searchInputWrapper}>
          <FiSearch size={18} className={styles.searchIcon} />
          <input
            type="text"
            className={styles.searchInput}
            placeholder="Search by title, amount, or description..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className={styles.filterDropdown}>
          <button
            type="button"
            className={styles.filterDropdownButton}
            onClick={() => setFilterDropdownOpen(!filterDropdownOpen)}
          >
            <span>All Exception Types</span>
            <FiChevronDown size={16} />
          </button>
          {filterDropdownOpen && (
            <div className={styles.dropdownMenu}>
              <button
                type="button"
                className={styles.dropdownItem}
                onClick={() => {
                  setActiveFilter("all");
                  setFilterDropdownOpen(false);
                }}
              >
                All Exception Types
              </button>
              <button
                type="button"
                className={styles.dropdownItem}
                onClick={() => {
                  setActiveFilter("bill");
                  setFilterDropdownOpen(false);
                }}
              >
                Overdue Bills
              </button>
              <button
                type="button"
                className={styles.dropdownItem}
                onClick={() => {
                  setActiveFilter("invoice");
                  setFilterDropdownOpen(false);
                }}
              >
                Overdue Invoices
              </button>
              <button
                type="button"
                className={styles.dropdownItem}
                onClick={() => {
                  setActiveFilter("bank_transaction");
                  setFilterDropdownOpen(false);
                }}
              >
                Unmatched Transactions
              </button>
            </div>
          )}
        </div>
      </div>

      <div className={styles.tableCard}>
        <div className={styles.tableHeader}>
          <span>TRANSACTION DETAILS</span>
          <span>ACTIONS REQUIRED</span>
        </div>

        <div className={styles.tableBody}>
          {filteredExceptions.map((exception) => {
            const badge = getTypeBadge(exception.type);
            return (
              <div key={exception.id} className={styles.tableRow}>
                <div className={styles.transactionCell}>
                  <div className={styles.transactionMain}>
                    <span className={styles.transactionTitle}>{exception.title}</span>
                    <span className={`${styles.typeBadge} ${styles[badge.className]}`}>
                      {badge.label}
                    </span>
                  </div>
                  <div className={styles.transactionMeta}>
                    {exception.description && <span>{exception.description}</span>}
                    {exception.description && <span className={styles.metaSeparator}>•</span>}
                    <span>{exception.amount}</span>
                    <span className={styles.metaSeparator}>•</span>
                    <span>{exception.date}</span>
                  </div>
                </div>

                <div className={styles.actionsCell}>
                  {exception.tags && exception.tags.length > 0 && (
                    <div className={styles.tagGroup}>
                      {exception.tags.map((tag) => (
                        <button
                          key={tag}
                          type="button"
                          className={styles.tagButton}
                          onClick={() => handleTagClick(tag, exception.id)}
                        >
                          {tag}
                        </button>
                      ))}
                    </div>
                  )}
                  {exception.actions.length > 0 && (
                    <div className={styles.actionGroup}>
                      {exception.actions.map((action) => (
                        <button
                          key={action}
                          type="button"
                          className={styles.actionButton}
                          onClick={() => handleActionClick(action, exception.id)}
                        >
                          {action}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {filteredExceptions.length === 0 && (
            <div className={styles.emptyState}>
              <p>No exceptions found matching your criteria.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ExceptionQueueView;
