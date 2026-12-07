import styled, { css } from "styled-components";
import { Link, NavLink } from "react-router-dom";

// Styling converted from styles/navbar.css.
// Every component keeps its original class name via .attrs so the
// global stylesheet and dark-theme rules keep targeting them.

const navbarLinkBase = css`
    padding: 9px 12px;

    color: var(--text-secondary);

    border-radius: 8px;

    font-size: 14px;
    font-weight: 550;

    transition:
        background 0.2s ease,
        color 0.2s ease;

    &:hover {
        color: var(--text-primary);
        background: #f3f4f6;
    }

    &.active,
    &[aria-current="page"] {
        color: var(--primary);
        background: var(--primary-light);
    }
`;

export const NavbarHeader = styled.header.attrs({
    className: "navbar",
})`
    position: sticky;
    top: 0;
    z-index: 100;

    height: 70px;

    background: rgba(255, 255, 255, 0.94);
    border-bottom: 1px solid var(--border);

    backdrop-filter: blur(12px);

    @media (max-width: 480px) {
        height: 62px;
    }
`;

export const NavbarInner = styled.div.attrs({
    className: "container navbar-inner",
})`
    height: 70px;

    display: flex;
    align-items: center;
    justify-content: space-between;

    @media (max-width: 480px) {
        height: 62px;
    }
`;

export const NavbarBrand = styled(Link).attrs({
    className: "navbar-brand",
})`
    display: flex;
    align-items: center;
    gap: 10px;

    font-size: 20px;
    font-weight: 800;
    letter-spacing: -0.4px;

    @media (max-width: 480px) {
        & span {
            display: none;
        }
    }
`;

export const NavbarLogo = styled.span.attrs({
    className: "navbar-logo",
})`
    width: 36px;
    height: 36px;

    display: flex;
    align-items: center;
    justify-content: center;

    color: white;
    background: var(--primary);

    border-radius: 10px;

    & svg {
        width: 19px;
        height: 19px;
    }
`;

export const NavbarLinks = styled.nav.attrs({
    className: "navbar-links",
})`
    display: flex;
    align-items: center;
    gap: 6px;

    @media (max-width: 850px) {
        display: none;
    }
`;

export const NavbarNavLink = styled(NavLink).attrs({
    className: "navbar-link",
})`
    ${navbarLinkBase}
`;

export const NavbarIconLink = styled(Link).attrs({
    className: "navbar-link",
})`
    ${navbarLinkBase}
`;

export const NavbarActions = styled.div.attrs({
    className: "navbar-actions",
})`
    display: flex;
    align-items: center;
    gap: 10px;
`;

