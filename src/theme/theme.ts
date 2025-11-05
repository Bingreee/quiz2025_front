'use client';
import { createTheme } from "@mui/material/styles";

const theme = createTheme({
    palette: {
        primary: {
            main: "#3b82f6", // Tailwind blue-500
            light: "#60a5fa",
            dark: "#1e3a8a",
            contrastText: "#ffffff",
        },
        secondary: {
            main: "#9333ea", // 보라색
        },
        background: {
            default: "#f9fafb",
            paper: "#ffffff",
        },
        text: {
            primary: "#111827",
            secondary: "#6b7280",
        },
    },
    typography: {
        fontFamily: "var(--font-geist-sans), Arial, sans-serif",
        button: {
            textTransform: "none", // 대문자 변환 방지
        },
    },
    shape: {
        borderRadius: 8,
    },
});

export default theme;
