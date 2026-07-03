
import React, { useState } from "react";
import { FaSearch } from "react-icons/fa";
import styles from './styles.module.scss';

interface ISearchProps {
    icon?: boolean;
    variant?: "search1" | "underline";
    placeholder?: string;
    size?: "large" | "medium" | "small" | "x-small";
    buttonFunc?: () => void;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onKeyPress?: (e: React.KeyboardEvent<HTMLInputElement>) => void;
    value?: string;
    disabled?: boolean
    buttonDisable?: boolean
}
const Search = React.forwardRef<HTMLInputElement, ISearchProps>(
    ({
        icon = true,
        variant = 'search1',
        placeholder = 'Search...',
        buttonFunc,
        onChange,
        onKeyPress,
        size = 'medium',
        value,
        disabled = false,
        buttonDisable = false,
    }, ref) => {
        // Single return with conditional classes based on variant
        return (
            <div className={`${styles.searchContainer}`}>
                <div
                    className={variant === "underline" ? styles.searchForm : styles.searchFormPill}
                >
                    {variant === "underline" && (
                        <FaSearch className={styles.searchIcon} />
                    )}

                    <input
                        disabled={disabled}
                        onChange={onChange}
                        value={value}
                        type="text"
                        onKeyDown={onKeyPress}
                        placeholder={placeholder || (variant === "underline" ? "Search keyword" : "Search tasks, assignee, keywords")}
                        aria-label="Search"
                        className={`${styles.input} ${styles[size]} ${variant === "underline" ? styles.inputUnderline : styles.inputPill
                            }`}
                    />
                    {icon && variant === "search1" && (
                        <button
                            type="submit"
                            aria-label="Submit search"
                            className={`${styles.submitButtonPill} ${styles[size]}`}
                            disabled={buttonDisable} onClick={() => buttonFunc()}
                        >
                            <FaSearch />
                        </button>)}

                    {variant === "underline" && (
                        <button
                            type="submit"
                            aria-label="Submit search"
                            className={`${styles.submitButtonUnderline} ${styles[size]}`}
                            disabled={buttonDisable} onClick={() => buttonFunc()}
                        >
                            Search
                        </button>
                    )}
                </div>
            </div>
        );
    })


export default Search;

