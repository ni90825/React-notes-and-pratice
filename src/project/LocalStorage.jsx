import React, { useState, useEffect, useRef, useMemo } from 'react'

const styles = {
    wrapper: {
        display: "flex",
        justifyContent: "center",
        padding: "24px 16px",
    },
    card: {
        width: "100%",
        maxWidth: "780px",
        backgroundColor: "#f5f5f5",
        color: "#111827",
        borderRadius: "16px",
        padding: "20px 24px",
        boxSizing: "border-box",
        textAlign: "left",
        display: "flex",
        flexDirection: "column",
        gap: "18px",
        fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
    },
    field: {
        display: "flex",
        flexDirection: "column",
        gap: "10px",
    },
    label: {
        fontSize: "15px",
        fontWeight: 500,
        color: "#4b5563",
    },
    input: {
        width: "100%",
        boxSizing: "border-box",
        padding: "12px 18px",
        fontSize: "16px",
        color: "#111827",
        backgroundColor: "transparent",
        border: "1px solid #6b7280",
        borderRadius: "9999px",
        outline: "none",
    },
    row: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
    },
    rowLabel: {
        fontSize: "16px",
        fontWeight: 600,
        color: "#111827",
    },
    themeBtn: {
        display: "inline-flex",
        alignItems: "center",
        gap: "6px",
        padding: "6px 14px",
        fontSize: "14px",
        fontWeight: 500,
        color: "#374151",
        backgroundColor: "#f9fafb",
        border: "1px solid #d1d5db",
        borderRadius: "9999px",
        cursor: "pointer",
    },
    themeIcon: {
        width: "15px",
        height: "15px",
        display: "block",
    },
    counterControls: {
        display: "flex",
        alignItems: "center",
        gap: "12px",
    },
    stepBtn: {
        width: "36px",
        height: "28px",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "16px",
        lineHeight: 1,
        color: "#4b5563",
        backgroundColor: "#f9fafb",
        border: "1px solid #d1d5db",
        borderRadius: "9999px",
        cursor: "pointer",
        padding: 0,
    },
    counterValue: {
        minWidth: "18px",
        textAlign: "center",
        fontSize: "17px",
        fontWeight: 600,
        color: "#111827",
    },
};

const themeColors = {
    light: {
        cardBg: "#ffffff",
        cardBorder: "1px solid #e5e7eb",
        text: "#111827",
        labelText: "#4b5563",
        btnBg: "#f9fafb",
        btnText: "#374151",
        btnBorder: "1px solid #d1d5db",
        inputBg: "#ffffff",
        inputBorder: "1px solid #6b7280",
    },
    dark: {
        cardBg: "#000000",
        cardBorder: "1px solid #4b5563",
        text: "#ffffff",
        labelText: "#d1d5db",
        btnBg: "#000000",
        btnText: "#ffffff",
        btnBorder: "1px solid #4b5563",
        inputBg: "#000000",
        inputBorder: "1px solid #6b7280",
    },
};
const useLocalStorage = (key, initialValue) => {
    const [storedValue, setStoredValue] = useState(() => {
        const saved = localStorage.getItem(key);
        return saved ? JSON.parse(saved) : initialValue;
    });

    useEffect(() => {
        localStorage.setItem(key, JSON.stringify(storedValue));
    }, [key, storedValue]);

    return [storedValue, setStoredValue];
}

const LocalStorage = () => {
    const [storedValue, setStoredValue] = useLocalStorage("localcustom", {
        username: "",
        theme: "light",
        counter: 0,
    });

    useEffect(() => {
        if (storedValue && storedValue.counter === 0 && storedValue.theme.toLowerCase() === "light" && storedValue.username === "") {
            setStoredValue(storedValue)
        }
    }, [storedValue])

    const handleCounter = (action) => {
        setStoredValue((prev) => ({
            ...prev,
            counter: action === "inc" ? prev.counter + 1 : prev.counter - 1,
        }));
    };

    const handleThemeToggle = () => {
        setStoredValue((prev) => ({
            ...prev,
            theme: prev.theme === "dark" ? "light" : "dark",
        }));
    };

    const colors = themeColors[storedValue?.theme === "dark" ? "dark" : "light"];

    return (
        <div style={styles.wrapper}>
            <div style={{ ...styles.card, backgroundColor: colors.cardBg, color: colors.text, border: colors.cardBorder }}>
                <div style={styles.field}>
                    <label htmlFor="username" style={{ ...styles.label, color: colors.labelText }}>Username</label>
                    <input
                        type="text"
                        id="username"
                        style={{ ...styles.input, color: colors.text, backgroundColor: colors.inputBg, border: colors.inputBorder }}
                        placeholder="Enter your name"
                        value={storedValue && storedValue.username}
                        onChange={(e) => {
                            setStoredValue((prev) => ({ ...prev, "username": e.target.value }))
                        }}
                    />
                </div>

                <div style={styles.row}>
                    <label htmlFor="theme" style={{ ...styles.rowLabel, color: colors.text }}>Theme</label>
                    <button
                        id="theme"
                        onClick={handleThemeToggle}
                        style={{ ...styles.themeBtn, color: colors.btnText, backgroundColor: colors.btnBg, border: colors.btnBorder }}
                    >
                        <svg
                            style={styles.themeIcon}
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <circle cx="12" cy="12" r="4" />
                            <path d="M12 2v2" />
                            <path d="M12 20v2" />
                            <path d="m4.93 4.93 1.41 1.41" />
                            <path d="m17.66 17.66 1.41 1.41" />
                            <path d="M2 12h2" />
                            <path d="M20 12h2" />
                            <path d="m6.34 17.66-1.41 1.41" />
                            <path d="m19.07 4.93-1.41 1.41" />
                        </svg>
                        {storedValue?.theme === "dark" ? "Dark" : "Light"}
                    </button>
                </div>

                <div style={styles.row}>
                    <label htmlFor="counter" style={{ ...styles.rowLabel, color: colors.text }}>Counter</label>
                    <div style={styles.counterControls} id="counter">
                        <button
                            onClick={() => handleCounter("dec")}
                            style={{ ...styles.stepBtn, color: colors.btnText, backgroundColor: colors.btnBg, border: colors.btnBorder }}
                        >
                            -
                        </button>
                        <div style={{ ...styles.counterValue, color: colors.text }}>{storedValue && storedValue.counter}</div>
                        <button
                            onClick={() => handleCounter("inc")}
                            style={{ ...styles.stepBtn, color: colors.btnText, backgroundColor: colors.btnBg, border: colors.btnBorder }}
                        >
                            +
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default LocalStorage