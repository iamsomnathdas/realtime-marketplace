import styled from "styled-components";

// Styling converted 1:1 from styles/home.css.
// Every component keeps its original class name via .attrs so the
// global stylesheet rules and descendant selectors keep targeting them.
// [data-theme="dark"] rules from home.css are converted to
// `[data-theme="dark"] &` blocks inside the matching component.

export const Home = styled.div.attrs({
    className: "home",
})`
    overflow: hidden;
`;

export const Hero = styled.section.attrs({
    className: "hero",
})`
    padding: 90px 0 80px;

    background:
        radial-gradient(
            circle at 80% 20%,
            rgba(79, 70, 229, 0.12),
            transparent 35%
        ),
        #f8fafc;

    @media (max-width: 600px) {
        padding: 60px 0;
    }

    [data-theme="dark"] & {
        background:
            radial-gradient(
                circle at 80% 20%,
                rgba(129, 140, 248, 0.25),
                transparent 50%
            ),
            #0f172a !important;
    }
`;

export const HeroGrid = styled.div.attrs({
    className: "container hero-grid",
})`
    display: grid;
    grid-template-columns: 1.1fr 0.9fr;
    align-items: center;
    gap: 70px;

    @media (max-width: 850px) {
        grid-template-columns: 1fr;
    }
`;

export const HeroBadge = styled.div.attrs({
    className: "hero-badge",
})`
    display: inline-flex;
    align-items: center;
    gap: 7px;

    padding: 7px 12px;

    color: var(--primary);
    background: var(--primary-light);

    border-radius: 999px;

    font-size: 13px;
    font-weight: 650;

    [data-theme="dark"] & {
        background: rgba(129, 140, 248, 0.2) !important;
        color: #818cf8 !important;
        border: 1px solid rgba(129, 140, 248, 0.4) !important;
    }
`;

export const HeroBadgeDot = styled.span.attrs({
    className: "hero-badge-dot",
})`
    width: 7px;
    height: 7px;

    border-radius: 50%;

    background: var(--primary);

    [data-theme="dark"] & {
        background-color: #818cf8 !important;
        box-shadow: 0 0 8px #818cf8 !important;
    }
`;

export const HeroTitle = styled.h1.attrs({
    className: "hero-title",
})`
    max-width: 650px;

    margin: 20px 0 0;

    font-size: clamp(42px, 5vw, 64px);
    line-height: 1.04;

    letter-spacing: -2.5px;
    font-weight: 800;

    & span {
        color: var(--primary);
    }

    @media (max-width: 600px) {
        letter-spacing: -1.5px;
    }

    [data-theme="dark"] & {
        color: #ffffff !important;
    }

    [data-theme="dark"] & span {
        color: #818cf8 !important;
    }
`;

export const HeroDescription = styled.p.attrs({
    className: "hero-description",
})`
    max-width: 570px;

    margin-top: 22px;

    color: var(--text-secondary);

    font-size: 17px;
    line-height: 1.7;

    [data-theme="dark"] & {
        color: #94a3b8 !important;
    }
`;

export const HeroActions = styled.div.attrs({
    className: "hero-actions",
})`
    display: flex;
    flex-wrap: wrap;
    gap: 12px;

    margin-top: 30px;
`;

export const HeroVisual = styled.div.attrs({
    className: "hero-visual",
})`
    position: relative;

    @media (max-width: 850px) {
        max-width: 600px;
    }
`;

export const HeroCard = styled.div.attrs({
    className: "hero-card",
})`
    padding: 28px;

    background: white;

    border: 1px solid var(--border);
    border-radius: 24px;

    box-shadow: var(--shadow-lg);

    [data-theme="dark"] & {
        background: #1e293b !important;
        border-color: #334155 !important;
        color: #ffffff !important;
    }
`;

export const HeroCardHeader = styled.div.attrs({
    className: "hero-card-header",
})`
    display: flex;
    justify-content: space-between;
    align-items: center;

    margin-bottom: 22px;
`;

export const HeroCardTitle = styled.div.attrs({
    className: "hero-card-title",
})`
    font-size: 16px;
    font-weight: 700;

    [data-theme="dark"] & {
        color: #ffffff !important;
    }
`;

export const HeroCardStatus = styled.div.attrs({
    className: "hero-card-status",
})`
    display: inline-flex;
    align-items: center;
    gap: 6px;

    padding: 5px 11px;

    color: #15803d !important;
    background: #f0fdf4 !important;

    border: 1px solid #bbf7d0 !important;
    border-radius: 999px;

    font-size: 12px;
    font-weight: 700;

    & span {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background-color: #22c55e !important;
        box-shadow: 0 0 6px rgba(34, 197, 94, 0.8) !important;
        animation: status-pulse 2s infinite;
    }

    [data-theme="dark"] & {
        background: rgba(34, 197, 94, 0.18) !important;
        color: #22c55e !important;
        border-color: rgba(34, 197, 94, 0.4) !important;
    }

    [data-theme="dark"] & span {
        background-color: #22c55e !important;
        box-shadow: 0 0 10px #22c55e !important;
    }

    /* Later override in home.css (kept in source order) */
    & span {
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: #22c55e;
    }
`;

export const HeroProduct = styled.div.attrs({
    className: "hero-product",
})`
    display: flex;
    align-items: center;
    gap: 14px;

    padding: 14px 0;

    border-bottom: 1px solid var(--border-light);

    &:last-child {
        border-bottom: 0;
    }

    [data-theme="dark"] & {
        border-bottom-color: #334155 !important;
    }
`;

export const HeroProductImage = styled.div.attrs({
    className: "hero-product-image",
})`
    width: 58px;
    height: 58px;

    display: flex;
    align-items: center;
    justify-content: center;

    overflow: hidden;

    background: #f3f4f6;

    border-radius: 12px;

    & svg {
        width: 24px;
        height: 24px;

        color: #9ca3af;
    }

    /* Later override in home.css (kept in source order) */
    & svg {
        width: 22px;
        height: 22px;
    }

    [data-theme="dark"] & {
        background: #0f172a !important;
    }

    [data-theme="dark"] & svg {
        color: #818cf8 !important;
    }
`;

export const HeroProductInfo = styled.div.attrs({
    className: "hero-product-info",
})`
    flex: 1;
`;

export const HeroProductName = styled.div.attrs({
    className: "hero-product-name",
})`
    font-size: 14px;
    font-weight: 650;

    [data-theme="dark"] & {
        color: #ffffff !important;
    }
`;

export const HeroProductMeta = styled.div.attrs({
    className: "hero-product-meta",
})`
    margin-top: 3px;

    color: var(--text-muted);

    font-size: 12px;

    [data-theme="dark"] & {
        color: #94a3b8 !important;
    }
`;

export const HeroProductPrice = styled.div.attrs({
    className: "hero-product-price",
})`
    font-size: 14px;
    font-weight: 750;

    [data-theme="dark"] & {
        color: #ffffff !important;
    }
`;

export const Features = styled.section.attrs({
    className: "features",
})`
    padding: 80px 0;

    background: white;

    @media (max-width: 600px) {
        padding: 55px 0;
    }

    [data-theme="dark"] & {
        background: #1e293b !important;
        border-color: #334155 !important;
        color: #ffffff !important;
    }
`;

export const SectionHeading = styled.div.attrs({
    className: "section-heading",
})`
    max-width: 620px;

    margin-bottom: 42px;
`;

export const SectionLabel = styled.div.attrs({
    className: "section-label",
})`
    color: var(--primary);

    font-size: 13px;
    font-weight: 750;

    text-transform: uppercase;
    letter-spacing: 0.8px;
`;

export const SectionTitle = styled.h2.attrs({
    className: "section-title",
})`
    margin: 8px 0 0;

    font-size: 34px;
    line-height: 1.2;

    letter-spacing: -0.8px;
    font-weight: 800;

    [data-theme="dark"] & {
        color: #ffffff !important;
    }
`;

export const SectionDescription = styled.p.attrs({
    className: "section-description",
})`
    margin-top: 12px;

    color: var(--text-secondary);

    line-height: 1.7;

    [data-theme="dark"] & {
        color: #94a3b8 !important;
    }
`;

export const FeatureGrid = styled.div.attrs({
    className: "feature-grid",
})`
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;

    @media (max-width: 850px) {
        grid-template-columns: 1fr;
    }
`;

export const FeatureCard = styled.article.attrs({
    className: "feature-card",
})`
    padding: 26px;

    border: 1px solid var(--border);
    border-radius: var(--radius-lg);

    background: white;

    transition:
        transform 0.2s ease,
        box-shadow 0.2s ease;

    &:hover {
        transform: translateY(-4px);
        box-shadow: var(--shadow);
    }

    & h3 {
        margin: 18px 0 7px;

        font-size: 17px;
    }

    & p {
        color: var(--text-secondary);

        font-size: 14px;
        line-height: 1.65;
    }

    /* Later overrides in home.css (kept in source order) */
    padding: 28px;
    border: 1px solid var(--border);
    border-radius: 16px;
    background: var(--bg);

    & h3 {
        margin: 0 0 8px;
    }

    & p {
        color: var(--text);
        font-size: 15px;
    }

    [data-theme="dark"] & {
        background: #1e293b !important;
        border-color: #334155 !important;
        color: #ffffff !important;
    }

    [data-theme="dark"] & h3 {
        color: #ffffff !important;
    }

    [data-theme="dark"] & p {
        color: #94a3b8 !important;
    }
`;

export const FeatureIcon = styled.div.attrs({
    className: "feature-icon",
})`
    width: 44px;
    height: 44px;

    display: flex;
    align-items: center;
    justify-content: center;

    color: var(--primary);
    background: var(--primary-light);

    border-radius: 12px;

    & svg {
        width: 21px;
        height: 21px;
    }

    /* Later overrides in home.css (kept in source order) */
    width: 48px;
    height: 48px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 18px;
    border-radius: 12px;
    color: var(--accent);
    background: var(--accent-bg);

    & svg {
        width: 24px;
        height: 24px;
    }

    [data-theme="dark"] & {
        background: rgba(129, 140, 248, 0.2) !important;
        color: #818cf8 !important;
    }
`;

export const HomeCta = styled.section.attrs({
    className: "home-cta",
})`
    padding: 80px 0;

    @media (max-width: 600px) {
        padding: 55px 0;
    }
`;

export const CtaBox = styled.div.attrs({
    className: "cta-box",
})`
    padding: 55px;

    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 30px;

    background: #111827;
    color: white;

    border-radius: 24px;

    & .btn-primary {
        flex-shrink: 0;
    }

    @media (max-width: 850px) {
        flex-direction: column;
        align-items: flex-start;
    }

    @media (max-width: 600px) {
        padding: 32px;
    }

    [data-theme="dark"] & {
        background: linear-gradient(135deg, #1e1b4b 0%, #0f172a 100%);
        border: 1px solid #334155;
    }

    [data-theme="dark"] & {
        background: linear-gradient(135deg, rgba(129, 140, 248, 0.2) 0%, #1e293b 100%) !important;
        border: 1px solid rgba(129, 140, 248, 0.4) !important;
    }
`;

export const CtaTitle = styled.h2.attrs({
    className: "cta-title",
})`
    margin: 0;

    font-size: 30px;
    letter-spacing: -0.7px;
`;

export const CtaDescription = styled.p.attrs({
    className: "cta-description",
})`
    max-width: 520px;

    margin-top: 9px;

    color: #9ca3af;

    line-height: 1.6;

    [data-theme="dark"] & {
        color: #cbd5e1;
    }

    [data-theme="dark"] & {
        color: #cbd5e1 !important;
    }
`;
