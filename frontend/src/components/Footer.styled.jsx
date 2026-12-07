import styled from "styled-components";

export const Footer = styled.footer.attrs({ className: "footer" })`
    margin-top: auto;

    background: #111827;
    color: #d1d5db;
`;

export const FooterInner = styled.div.attrs({ className: "container footer-inner" })`
    padding: 48px 0 28px;

    display: grid;
    grid-template-columns: 2fr 1fr 1fr;
    gap: 50px;

    @media (max-width: 700px) {
        grid-template-columns: 1fr;
        gap: 30px;
    }
`;

export const FooterBrand = styled.div.attrs({ className: "footer-brand" })`
    color: white;
    font-size: 20px;
    font-weight: 750;
`;

export const FooterDescription = styled.p.attrs({ className: "footer-description" })`
    max-width: 380px;
    margin-top: 12px;

    color: #9ca3af;

    font-size: 14px;
    line-height: 1.7;
`;

export const FooterTitle = styled.div.attrs({ className: "footer-title" })`
    margin-bottom: 14px;

    color: white;

    font-size: 14px;
    font-weight: 700;
`;

export const FooterLinks = styled.div.attrs({ className: "footer-links" })`
    display: flex;
    flex-direction: column;
    gap: 9px;

    & a {
        color: #9ca3af;
        font-size: 14px;
    }

    & a:hover {
        color: white;
    }
`;

export const FooterBottom = styled.div.attrs({ className: "container footer-bottom" })`
    padding: 20px 0;

    border-top: 1px solid #1f2937;

    color: #6b7280;
    font-size: 13px;
`;
