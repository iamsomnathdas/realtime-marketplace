import styled, { css } from "styled-components";
import { NavLink } from "react-router-dom";

export const Sidebar = styled.aside.attrs({ className: "sidebar" })`
    width: 240px;
    min-height: calc(100vh - 64px);

    flex-shrink: 0;

    background: var(--bg);

    border-right: 1px solid var(--border);

    padding: 24px 16px;

    box-sizing: border-box;

    @media (max-width: 768px) {
        width: 100%;

        min-height: auto;

        padding: 12px;

        border-right: none;

        border-bottom: 1px solid var(--border);
    }
`;

export const SidebarHeader = styled.div.attrs({ className: "sidebar-header" })`
    padding: 0 12px 24px;

    @media (max-width: 768px) {
        display: none;
    }
`;

export const SidebarTitle = styled.h2.attrs({ className: "sidebar-title" })`
    margin: 0;

    font-size: 18px;
    font-weight: 700;

    color: var(--text-h);
`;

export const SidebarSubtitle = styled.p.attrs({ className: "sidebar-subtitle" })`
    margin-top: 4px;

    font-size: 13px;

    color: var(--text);
`;

export const SidebarNav = styled.nav.attrs({ className: "sidebar-nav" })`
    display: flex;
    flex-direction: column;
    gap: 6px;

    @media (max-width: 768px) {
        flex-direction: row;

        overflow-x: auto;

        gap: 6px;

        padding-bottom: 2px;
    }
`;

export const SidebarLink = styled(NavLink).attrs({ className: "sidebar-link" })`
    display: flex;
    align-items: center;

    gap: 12px;

    width: 100%;

    padding: 11px 12px;

    border-radius: 10px;

    box-sizing: border-box;

    text-decoration: none;

    color: var(--text);

    font-size: 15px;
    font-weight: 500;

    transition:
        background 0.2s ease,
        color 0.2s ease,
        transform 0.2s ease;

    &:hover {
        background: var(--accent-bg);

        color: var(--text-h);

        transform: translateX(2px);
    }

    ${(p) =>
        p.$active &&
        css`
            background: var(--accent-bg);

            color: var(--accent);

            font-weight: 600;
        `}

    &[aria-current="page"] {
        background: var(--accent-bg);

        color: var(--accent);

        font-weight: 600;
    }

    @media (max-width: 768px) {
        width: auto;

        flex-shrink: 0;

        padding: 10px 14px;
    }
`;

export const SidebarIcon = styled.svg.attrs({ className: "sidebar-icon" })`
    width: 20px;
    height: 20px;

    flex-shrink: 0;
`;

export const SidebarLinkText = styled.span.attrs({ className: "sidebar-link-text" })`
    white-space: nowrap;
`;
