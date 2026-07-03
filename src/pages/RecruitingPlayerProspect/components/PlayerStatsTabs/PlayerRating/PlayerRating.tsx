import React from 'react';
import styles from './styles.module.scss';
import global from "src/global.module.scss";

const defaultRatings = [
  { category: 'Athleticism', score: 9 },
  { category: 'Size', score: 9 },
  { category: 'Defense', score: 8 },
  { category: 'Strength', score: 7 },
  { category: 'Quickness', score: 9 },
  { category: 'Leadership', score: 8 },
  { category: 'Jump Shot', score: 8 },
  { category: 'NBA Ready', score: 7 },
  { category: 'Potential', score: 7 },
];

type RatingData = [string, number];

const RatingComponent = ({ ratings }) => {
  const playerRating = ratings?.application?.skillsRating?.[0];
  const ratingData: RatingData[] = playerRating ? Object.entries(playerRating) as RatingData[] : defaultRatings?.map(r => [r?.category, r?.score]);

  const overallRating = ratingData?.length > 0 ? (ratingData?.reduce((acc: number, [_, curr]: RatingData) => acc + curr, 0) / ratingData?.length) * 10 : 0;

  return (
    <div className={`${styles.ratingContainer} ${global.cardboxshadowqa}`}>
      {ratingData.length > 0 ? (
        <table className={styles.ratingTable}>
          <thead>
            <tr>
              <th className={styles.ratingHeader}>Rating</th>
              <th className={styles.emptyHeader}></th>
              <th className={styles.ratingHeader}></th>
            </tr>
          </thead>
          <tbody>
            {ratingData.map(([key, value], index) => (
              <tr key={index} className={styles.ratingRow}>
                <td className={styles.ratingLabel}>{key}</td>
                <td className={styles.ratingBar}>
                  <div className={styles.progress}>
                    <div
                      className={styles.progressFill}
                      style={{ width: `${(Number(value) / 10) * 100}%` }}
                    ></div>
                  </div>
                </td>
                <td className={styles.ratingScore}>{value as React.ReactNode}</td>
              </tr>
            ))}
            <tr className={styles.overallRow}>
              <td className={styles.ratingLabelOverall}>Overall</td>
              <td></td>
              <td className={styles.ratingScore}>{overallRating}</td>
            </tr>
          </tbody>
        </table>
      ) : (
        <p>No rating to display</p>
      )}
    </div>
  );
};

export default RatingComponent;