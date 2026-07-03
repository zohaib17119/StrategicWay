import React from 'react';
import { useAppSelector } from "src/store";
import Styles from './style.module.scss'; // Assuming you're using SCSS

// Utility function to generate team abbreviation from teamSlug
const getTeamAbbreviation = (teamSlug: string) => {
  const words = teamSlug.split('-');
  const abbreviation = words.map(word => word.charAt(0).toUpperCase()).join('').slice(0, 3);
  return abbreviation;
};

interface StatTableProps {
  stats: {
    categories: Array<{
      name: string;
      displayName: string;
      labels?: string[];
      displayNames?: string[]; // Tooltip display names
      abbreviation?: string;
      // Basketball structure (Washington Wizards)
      statistics?: Array<{
        teamId: string;
        teamSlug: string;
        season: { year: number; displayName: string };
        stats: string[];
        position: string;
      }>;
      totals?: string[];
      // Baseball structure (Atlanta Braves) - stats directly in category
      stats?: Array<{
        name: string;
        displayName: string;
        shortDisplayName?: string;
        abbreviation: string;
        value: number | string;
      }>;
      // Baseball structure (Atlanta Braves) - nested categories (alternative structure)
      categories?: Array<{
        name: string;
        displayName: string;
        abbreviation: string;
        stats: Array<{
          name: string;
          displayName: string;
          shortDisplayName?: string;
          abbreviation: string;
          value: number | string;
        }>;
      }>;
    }> | undefined; // categories can be undefined
  } | undefined; // stats itself can be undefined
}
// sameer check it 
const StatsTable: React.FC<StatTableProps> = ({ stats }) => {
  const selectedSportsModule = useAppSelector((state) => state.auth.selectedSportsModule);
  console.log("Stats data:", stats);
  console.log("selectedSportsModule:", selectedSportsModule);
  
  return (
    <div className={Styles.statsTable}>
      {Array.isArray(stats?.categories) && stats?.categories?.map((category, categoryIndex) => {
        
        // Handle Atlanta Braves (Baseball) - stats array directly in category
        if ((selectedSportsModule === 'atlanta-braves' || selectedSportsModule === 'philadelphia-phillies') && category.stats) {
          return (
            <div key={categoryIndex} className={Styles.categorySection}>
              <div className={Styles.categoryHeader}>
                <h2 className={Styles.categoryTitle}>{category.displayName}</h2>
              </div>
              <div className={Styles.tableContainer}>
                <table className={Styles.styledTable}>
                  <thead>
                    <tr className="">
                      {category?.stats?.map((stat, statIndex) => (
                        <th key={statIndex} className={`${Styles.tableHeader} ${Styles.statColumn}`} title={stat.displayName}>
                          {stat.abbreviation}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <tr className={Styles.statsRow}>
                      {category?.stats?.map((stat, statIndex) => {
                        let displayValue = stat?.value ?? "--";
                        
                        // Format decimal values to 3 decimal places if it's a number
                        if (typeof displayValue === 'number' && !Number.isInteger(displayValue)) {
                          displayValue = displayValue.toFixed(3);
                        }
                        
                        return (
                          <td key={statIndex} className={`${Styles.tableCell} ${Styles.statCell}`}>
                            {displayValue}
                          </td>
                        );
                      })}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          );
        }
        
        // Handle Washington Wizards (Basketball) - check for statistics array
        if (category.statistics) {
          return (
            <div key={categoryIndex} className={Styles.categorySection}>
              <div className={Styles.categoryHeader}>
                <h2 className={Styles.categoryTitle}>{category.displayName}</h2>
              </div>
              <div className={Styles.tableContainer}>
                <table className={Styles.styledTable}>
                  <thead>
                    <tr className="">
                      <th className={`${Styles.tableHeader} ${Styles.yearColumn}`}>YEAR</th>
                      <th className={`${Styles.tableHeader} ${Styles.teamColumn}`}>TEAM</th>
                      {category?.labels?.map((label, labelIndex) => (
                        <th key={labelIndex} className={`${Styles.tableHeader} ${Styles.statColumn}`} title={category.displayNames?.[labelIndex]}>
                          {label}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {category?.statistics?.map((stat, statIndex) => (
                      <tr key={statIndex} className={Styles.statsRow}>
                        <td className={`${Styles.tableCell} ${Styles.yearCell}`}>{stat.season.displayName}</td>
                        <td className={`${Styles.tableCell} ${Styles.teamCell}`}>{getTeamAbbreviation(stat.teamSlug)}</td>
                        {stat.stats && stat.stats.map((statValue, statValueIndex) => (
                          <td key={statValueIndex} className={`${Styles.tableCell} ${Styles.statCell}`}>{statValue ?? "--"}</td>
                        ))}
                      </tr>
                    ))}
                    {/* Basketball Totals row */}
                    {category?.totals && (
                      <tr className={`${Styles.statsRow} ${Styles.totalsRow}`}>
                        <td className={Styles.tableCell} colSpan={2}><strong>Total</strong></td>
                        {category.totals.map((totalValue, totalIndex) => (
                          <td key={totalIndex} className={Styles.tableCell}><strong>{totalValue}</strong></td>
                        ))}
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          );
        }
        
        // Fallback for other data structures
        return null;
      })}
    </div>
  );
};

export default StatsTable;
