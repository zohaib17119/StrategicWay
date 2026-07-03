import Styles from "./styles.module.scss";

const PacsTableLoader = ({ rows }: { rows: number }) => {
  return (
    <>
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <tr key={rowIndex}>
          {Array.from({ length: 7 }).map((_, colIndex) => (
            <td key={colIndex}>
              <div className={Styles.skeleton}></div>
            </td>
          ))}
        </tr>
      ))}
    </>
  );
};

export default PacsTableLoader;