import { useEffect, useMemo, useState } from "react";
import { FiX, FiSearch, FiChevronDown, FiPlus, FiCalendar } from "react-icons/fi";
import styles from "./styles.module.scss";

interface TransactionData {
  id: string;
  bankTransaction: string;
  amount: string;
  amountValue: number;
  date: string;
}

interface PotentialMatch {
  id: string;
  matchType: "invoice" | "bill";
  name: string;
  description: string;
  amount: string;
  date: string;
  account: string;
  tag?: string;
  tagColor?: string;
}

interface FindMatchSidebarProps {
  transaction: TransactionData;
  matches: PotentialMatch[];
  isLoadingMatches?: boolean;
  isSubmittingMatch?: boolean;
  onClose: () => void;
  onSearchMatches: (query: string) => void;
  onConfirmMatch: (matchId: string, matchType: "invoice" | "bill") => void;
  onCreateNewEntry: () => void;
  onSplitTransaction: () => void;
}

const FindMatchSidebar: React.FC<FindMatchSidebarProps> = ({
  transaction,
  matches,
  isLoadingMatches = false,
  isSubmittingMatch = false,
  onClose,
  onSearchMatches,
  onConfirmMatch,
  onCreateNewEntry,
  onSplitTransaction,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMatch, setSelectedMatch] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      onSearchMatches(searchQuery);
    }, 250);
    return () => clearTimeout(timeout);
  }, [searchQuery, onSearchMatches]);

  const selectedMatchItem = useMemo(
    () => matches.find((match) => match.id === selectedMatch) ?? null,
    [matches, selectedMatch]
  );

  const handleConfirm = () => {
    if (selectedMatchItem) {
      onConfirmMatch(selectedMatchItem.id, selectedMatchItem.matchType);
    }
  };

  const getTagColorClass = (color?: string) => {
    switch (color) {
      case "yellow":
        return styles.tagYellow;
      case "blue":
        return styles.tagBlue;
      case "teal":
        return styles.tagTeal;
      default:
        return styles.tagDefault;
    }
  };

  return (
    <div className={styles.sidebarOverlay} onClick={onClose}>
      <div className={styles.sidebar} onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className={styles.sidebarHeader}>
          <div className={styles.headerContent}>
            <h2>Find Matching QBO Entry</h2>
            <p className={styles.headerSubtitle}>
              Search for or create a matching QuickBooks Online entry for this transaction.
            </p>
          </div>
          <button type="button" className={styles.closeButton} onClick={onClose}>
            <FiX size={20} />
          </button>
        </div>

        {/* Transaction Info Card */}
        <div className={styles.transactionCard}>
          <div className={styles.transactionHeader}>
            <span className={styles.transactionLabel}>BANK TRANSACTION</span>
            <span className={styles.transactionLabel}>AMOUNT</span>
          </div>
          <div className={styles.transactionDetails}>
            <div className={styles.transactionInfo}>
              <span className={styles.transactionName}>{transaction.bankTransaction}</span>
              <span className={styles.transactionDate}>{transaction.date}</span>
            </div>
            <span className={styles.transactionAmount}>{transaction.amount}</span>
          </div>
        </div>

        {/* Search Bar */}
        <div className={styles.searchSection}>
          <div className={styles.searchInputWrapper}>
            <FiSearch size={18} className={styles.searchIcon} />
            <input
              type="text"
              className={styles.searchInput}
              placeholder="Search by vendor, description, or category..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <button
            type="button"
            className={styles.filterButton}
            onClick={() => setShowFilters(!showFilters)}
          >
            <FiChevronDown size={16} />
            <span>Filters</span>
          </button>
        </div>

        {/* Results Info */}
        <div className={styles.resultsInfo}>
          <span className={styles.resultsCount}>
            Found <strong>{matches.length}</strong> potential matches
          </span>
          <button type="button" className={styles.createNewButton} onClick={onCreateNewEntry}>
            <FiPlus size={16} />
            <span>Create New Entry</span>
          </button>
        </div>

        {/* Matches List */}
        <div className={styles.matchesList}>
          {matches.map((match) => (
            <button
              key={match.id}
              type="button"
              className={`${styles.matchCard} ${selectedMatch === match.id ? styles.matchCardSelected : ""}`}
              onClick={() => setSelectedMatch(match.id)}
            >
              <div className={styles.matchRadio}>
                <span
                  className={`${styles.radioOuter} ${selectedMatch === match.id ? styles.radioSelected : ""}`}
                >
                  {selectedMatch === match.id && <span className={styles.radioInner} />}
                </span>
              </div>
              <div className={styles.matchContent}>
                <div className={styles.matchHeader}>
                  <span className={styles.matchName}>{match.name}</span>
                  <div className={styles.matchAmountWrapper}>
                    <span className={styles.matchAmount}>{match.amount}</span>
                    {match.tag && (
                      <span className={`${styles.matchTag} ${getTagColorClass(match.tagColor)}`}>
                        {match.tag}
                      </span>
                    )}
                  </div>
                </div>
                <span className={styles.matchDescription}>{match.description}</span>
                <div className={styles.matchMeta}>
                  <FiCalendar size={12} />
                  <span>{match.date}</span>
                  <span className={styles.metaSeparator}>•</span>
                  <span>{match.account}</span>
                </div>
              </div>
            </button>
          ))}

          {!isLoadingMatches && matches.length === 0 && (
            <div className={styles.emptyState}>
              <p>No matches found. Try adjusting your search or create a new entry.</p>
            </div>
          )}
          {isLoadingMatches && (
            <div className={styles.emptyState}>
              <p>Loading matches...</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className={styles.sidebarFooter}>
          <button type="button" className={styles.splitButton} onClick={onSplitTransaction}>
            Split Transaction
          </button>
          <button type="button" className={styles.cancelButton} onClick={onClose}>
            Cancel
          </button>
          <button
            type="button"
            className={styles.confirmButton}
            disabled={!selectedMatch || isSubmittingMatch}
            onClick={handleConfirm}
          >
            {isSubmittingMatch ? "Confirming..." : "Confirm Match"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default FindMatchSidebar;
