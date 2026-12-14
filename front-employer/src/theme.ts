import type { ThemeConfig } from "antd"

const FONT_FAMILY = '"Be Vietnam Pro", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'

export const BRAND = {
    primary: "#059669",
    primaryHover: "#047857",
    primarySoft: "#ecfdf5",
    accent: "#0891b2",
}

export const antdTheme: ThemeConfig = {
    token: {
        colorPrimary: BRAND.primary,
        colorInfo: BRAND.accent,
        colorLink: BRAND.primary,
        colorLinkHover: BRAND.primaryHover,
        colorSuccess: "#10b981",
        colorWarning: "#f59e0b",
        colorError: "#ef4444",
        colorText: "#1e293b",
        colorTextSecondary: "#64748b",
        colorTextPlaceholder: "#94a3b8",
        colorBorder: "#e2e8f0",
        colorBorderSecondary: "#eef0f5",
        colorBgLayout: "#f4f6f9",
        fontFamily: FONT_FAMILY,
        fontSize: 14,
        borderRadius: 10,
        borderRadiusLG: 16,
        borderRadiusSM: 6,
        controlHeight: 40,
        boxShadowSecondary: "0 20px 48px -12px rgba(15, 23, 42, 0.18), 0 4px 12px -4px rgba(15, 23, 42, 0.08)",
    },
    components: {
        Button: {
            fontWeight: 600,
            primaryShadow: "0 8px 20px -8px rgba(5, 150, 105, 0.6)",
        },
        Input: {
            activeShadow: "0 0 0 4px rgba(5, 150, 105, 0.12)",
            paddingInline: 14,
        },
        InputNumber: {
            activeShadow: "0 0 0 4px rgba(5, 150, 105, 0.12)",
        },
        Select: {
            optionSelectedBg: BRAND.primarySoft,
            optionSelectedColor: BRAND.primaryHover,
            optionActiveBg: "#f3fdf8",
        },
        DatePicker: {
            activeShadow: "0 0 0 4px rgba(5, 150, 105, 0.12)",
        },
        Modal: {
            borderRadiusLG: 20,
            titleFontSize: 18,
        },
        Menu: {
            itemBorderRadius: 10,
            itemSelectedBg: BRAND.primarySoft,
            itemSelectedColor: BRAND.primaryHover,
            itemHoverBg: "#f3fdf8",
        },
        Tabs: {
            itemSelectedColor: BRAND.primary,
            inkBarColor: BRAND.primary,
        },
        Card: {
            borderRadiusLG: 16,
        },
        Table: {
            headerBg: "#f8fafc",
            headerColor: "#475569",
            rowHoverBg: "#f8fffb",
        },
        Divider: {
            colorSplit: "#eef0f5",
        },
    },
}
