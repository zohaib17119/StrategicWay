import React, { ReactNode } from 'react';
import Styles from '../styles.module.scss';

interface ReconciliationBoxProps {
    title: string;
    columns: string[];
    data: { [key: string]: ReactNode }[];
    onRowClick?: (row: { [key: string]: ReactNode }) => void; // Add onRowClick prop
}

const ReconciliationBox: React.FC<ReconciliationBoxProps> = ({ title, columns, data, onRowClick }) => {
    return (
        <div className={`bg-white p-4 ${Styles.reconciliationBox}`}>
            <h2 className="text-xl font-semibold mb-2">{title}</h2>

            <div className={Styles.scrollWrapper}>
                {/* Header Table */}
                <table className={`w-full ${Styles.headerTable}`}>
                    <colgroup>
                        {columns?.map((_, index) => (
                            <col key={index} style={{ width: `25%` }} />
                        ))}
                    </colgroup>
                    <thead>
                        <tr className="text-gray-500 text-sm">
                            {columns?.map((col, index) => (
                                <th key={index} className={`${Styles.boxHeading} text-left pb-2`}>
                                    {col}
                                </th>
                            ))}
                        </tr>
                    </thead>
                </table>

                {/* Scrollable Body */}
                <div className={Styles.scrollableBody}>
                    <table className={`w-full ${Styles.bodyTable}`}>
                        <colgroup>
                            {columns?.map((_, index) => (
                                <col key={index} style={{ width: `25%` }} />
                            ))}
                        </colgroup>
                        <tbody>
                            {data?.map((row, rowIndex) => (
                                <tr
                                    key={rowIndex}
                                    className="border-t text-sm cursor-pointer"
                                    onClick={() => onRowClick && onRowClick(row)}
                                >
                                    {Object.values(row)?.map((cell, cellIndex) => (
                                        <td key={cellIndex} className={`${Styles.boxData} py-2`} style={{ textAlign: cellIndex === Object.values(row).length - 1 ? 'center' : 'left' }}>
                                            {typeof cell === 'string' ? (
                                                cell.includes('view') ? (
                                                    <span className="d-flex align-items-center justify-content-start px-4">
                                                        <span style={{width:"40px"}}>{cell ? cell.split(' ')[0] : '0'}</span>
                                                        <span className={`${Styles.viewText} ms-2`}>view</span>
                                                    </span>
                                                ) : (
                                                    <span className="d-flex justify-content-start">
                                                        {cell}
                                                    </span>
                                                )
                                            ) : (
                                                <span className="d-flex justify-content-start align-items-center">
                                                    {cell}
                                                </span>
                                            )}
                                        </td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default ReconciliationBox;