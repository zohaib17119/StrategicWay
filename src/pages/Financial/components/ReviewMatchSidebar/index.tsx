import { useEffect, useMemo, useState } from "react";
import { FiX, FiSearch } from "react-icons/fi";
import styles from "./styles.module.scss";

interface TransactionData {
  id: string;
  description: string;
  qboEntry: string;
  amount: string;
}

interface PotentialMatch {
  id: string;
  matchType: "invoice" | "bill";
  name: string;
  category: string;
  date: string;
  amount: string;
  confidence: "high" | "medium" | "low";
}

interface ReviewMatchSidebarProps {
  transaction: TransactionData;
  matches: PotentialMatch[];
  isLoadingMatches?: boolean;
  isSubmittingMatch?: boolean;
  onClose: () => void;
  onSearchMatches: (query: string) => void;
  onConfirmMatch: (matchId: string, matchType: "invoice" | "bill") => void;
  onCreateNewEntry: () => void;
  onSkip: () => void;
}

const ReviewMatchSidebar: React.FC<ReviewMatchSidebarProps> = ({
  transaction,
  matches,
  isLoadingMatches = false,
  isSubmittingMatch = false,
  onClose,
  onSearchMatches,
  onConfirmMatch,
  onCreateNewEntry,
  onSkip,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMatch, setSelectedMatch] = useState<string | null>(null);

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

  const getConfidenceBadge = (confidence: string) => {
    switch (confidence) {
      case "high":
        return { label: "High", className: styles.confidenceHigh };
      case "medium":
        return { label: "Medium", className: styles.confidenceMedium };
      case "low":
        return { label: "Low", className: styles.confidenceLow };
      default:
        return { label: "", className: "" };
    }
  };

  return (
    <div className={styles.sidebarOverlay} onClick={onClose}>
      <div className={styles.sidebar} onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className={styles.sidebarHeader}>
          <h2>Review Transaction Match</h2>
          <button type="button" className={styles.closeButton} onClick={onClose}>
            <FiX size={20} />
          </button>
        </div>

        {/* Transaction Details Card */}
        <div className={styles.detailsSection}>

          <div className={styles.detailsCard}>
            <h3 className={styles.sectionLabel}>Bank Transaction Details</h3>
            <div className={styles.detailsGrid}>
              <div className={styles.detailItem}>
                <span className={styles.detailLabel}>DESCRIPTION</span>
                <span className={styles.detailValue}>{transaction.description}</span>
              </div>
              <div className={styles.detailItem}>
                <span className={styles.detailLabel}>QBO ENTRY</span>
                <span className={styles.detailValueMuted}>{transaction.qboEntry}</span>
              </div>
              <div className={styles.detailItem}>
                <span className={styles.detailLabel}>AMOUNT</span>
                <span className={styles.detailValueAmount}>{transaction.amount}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Find QBO Match Section */}
        <div className={styles.matchSection}>
          <h3 className={styles.sectionLabel}>Find QBO Match</h3>
          <div className={styles.searchInputWrapper}>
            <FiSearch size={18} className={styles.searchIcon} />
            <input
              type="text"
              className={styles.searchInput}
              placeholder="Search QBO entries by vendor or category..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Potential Matches */}
        <div className={styles.matchesSection}>
          <h3 className={styles.sectionLabel}>Potential Matches</h3>
          <div className={styles.matchesList}>
            {matches.map((match) => {
              const badge = getConfidenceBadge(match.confidence);
              return (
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
                      <div className={styles.matchInfo}>
                        <span className={styles.matchName}>{match.name}</span>
                        <span className={styles.matchMeta}>
                          {match.category} • {match.date}
                        </span>
                      </div>
                      <div className={styles.matchAmountWrapper}>
                        <span className={styles.matchAmount}>{match.amount}</span>
                        <span className={`${styles.confidenceBadge} ${badge.className}`}>
                          {badge.label}
                        </span>
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}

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
        </div>

        {/* Footer */}
        <div className={styles.sidebarFooter}>
          <button type="button" className={styles.skipButton} onClick={onSkip}>
            Skip for Now
          </button>
          <button type="button" className={styles.createButton} onClick={onCreateNewEntry}>
            Create New Entry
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

export default ReviewMatchSidebar;
