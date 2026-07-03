import { BlockMath } from "react-katex";
import styles from "./styles.module.scss";
import "katex/dist/katex.min.css";
import { useDomainConfig } from "src/hooks/useDomainConfig";

const AlgebraThumbnail = ({
  heading = "FUNCTIONS",
  subheading1 = "& GRAPHICAL",
  equation = "f(x) = 2^x - 3",
  thumbnail,
  className = "",
  isSmall = false,
  style,
}) => {
  const domainConfig = useDomainConfig();
  const isstretegic = domainConfig.isstretegic;

  return (
    <div className={`${styles.thumbnailContainer} ${className}`} style={style}>
      <div className={styles.thumbnailWrapper}>
        <div className={styles.grid}>
          {/* Left image */}
          <div className={styles.imagePane}>
            {thumbnail ? (
              <img fetchPriority="high" decoding="async" src={thumbnail} alt="" />
            ) : (
              <div className={styles.imageFallback} />
            )}
          </div>

          {/* Right content */}
          <div className={`${styles.contentSection} ${isstretegic ? styles.stretegicMode : ""}`}>
            <div className={styles.contentFlex}>
              <div className={isSmall ? styles.titleMainsmall : styles.titleMain}>{heading}</div>
              <div className={isSmall ? styles.titleSubsmall : styles.titleSub}>{subheading1}</div>
              <div className={styles.decorativeLine} />
              {isstretegic ? (
                <div className={isSmall ? styles.courseButtonSmall : styles.courseButton}>
                  Course
                </div>
              ) : (
                <div className={isSmall ? styles.equationHighlightsmall : styles.equationHighlight}>
                  <BlockMath math={equation} errorColor="#ff6b6b" />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Floating math symbols */}
        {/* <div className={`${styles.mathSymbol} ${styles.mathSymbol1}`}>∑</div>
        <div className={`${styles.mathSymbol} ${styles.mathSymbol2}`}>∫</div>
        <div className={`${styles.mathSymbol} ${styles.mathSymbol3}`}>≠</div>
        <div className={`${styles.mathSymbol} ${styles.mathSymbol4}`}>∞</div> */}

        <div className={styles.cornerGlow} />
      </div>
    </div>
  );
};

export default AlgebraThumbnail;
