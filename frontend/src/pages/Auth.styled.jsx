import styled from "styled-components";

// Shared styled-components module for Login.jsx and Signup.jsx.
//
// CONVENTION: every component keeps its original class name via .attrs
// global stylesheet rules keep targeting them.

export const AuthPage = styled.div.attrs({
    className: "auth-page",
})`
    min-height: calc(100vh - 80px);
    display: flex;
    align-items: center;
    padding: 60px 24px;
    background: var(--bg);

    min-height: calc(100vh - 80px);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 60px 24px;
    background: #fafafa;

    @media (max-width: 500px) {
        padding: 30px 16px;
    }

    @media (max-width: 600px) {
        padding: 35px 16px;
    }
`;

export const AuthContainer = styled.div.attrs({ className: "auth-container" })`
    width: 100%;
    max-width: 1050px;
    margin: 0 auto;

    display: grid;
    grid-template-columns: 1fr 430px;
    gap: 80px;

    align-items: center;

    width: 100%;
    max-width: 1100px;

    display: grid;
    grid-template-columns: 1fr 440px;
    gap: 80px;
    align-items: center;

    @media (max-width: 850px) {
        grid-template-columns: 1fr;

        max-width: 500px;

        gap: 40px;
    }

    @media (max-width: 900px) {
        grid-template-columns: 1fr;
        max-width: 520px;
        gap: 35px;
    }
`;

/* =========================
   Branding (Login)
========================= */

export const AuthBrand = styled.div.attrs({ className: "auth-brand" })`
    max-width: 520px;

    & h1 {
        margin: 0;

        font-size: 64px;
        line-height: 1.02;
        letter-spacing: -2.5px;

        color: var(--text-h);
    }

    & h1 span {
        color: var(--accent);
    }

    & > p {
        max-width: 500px;

        margin-top: 24px;

        font-size: 17px;
        line-height: 1.7;

        color: var(--text);
    }

    @media (max-width: 850px) {
        text-align: center;
        max-width: none;

        & h1 {
            font-size: 48px;
        }

        & > p {
            margin-left: auto;
            margin-right: auto;
        }
    }

    @media (max-width: 500px) {
        & h1 {
            font-size: 42px;
        }

        & > p {
            font-size: 15px;
        }
    }
`;

export const AuthBrandBadge = styled.div.attrs({
    className: "auth-brand-badge",
})`
    display: inline-flex;
    align-items: center;

    padding: 7px 12px;

    border: 1px solid var(--accent-border);
    border-radius: 999px;

    color: var(--accent);
    background: var(--accent-bg);

    font-size: 13px;
    font-weight: 600;

    margin-bottom: 24px;
`;

export const AuthBrandFeatures = styled.div.attrs({
    className: "auth-brand-features",
})`
    display: flex;
    flex-direction: column;

    gap: 13px;

    margin-top: 32px;

    @media (max-width: 850px) {
        align-items: center;
    }
`;

export const AuthBrandFeature = styled.div.attrs({
    className: "auth-brand-feature",
})`
    display: flex;
    align-items: center;

    gap: 10px;

    color: var(--text-h);

    font-size: 14px;
`;

export const AuthFeatureDot = styled.span.attrs({
    className: "auth-feature-dot",
})`
    width: 8px;
    height: 8px;

    flex-shrink: 0;

    border-radius: 50%;

    background: var(--accent);
`;

/* =========================
   Card (shared)
========================= */

export const AuthCard = styled.div.attrs({ className: "auth-card" })`
    padding: 36px;

    border: 1px solid var(--border);
    border-radius: 20px;

    background: var(--bg);

    box-shadow: var(--shadow);

    padding: 34px;

    background: #ffffff;

    border: 1px solid #e5e4e7;
    border-radius: 18px;

    box-shadow:
        rgba(0, 0, 0, 0.08) 0 12px 30px -12px;

    @media (max-width: 500px) {
        padding: 24px 20px;
        border-radius: 16px;
    }

    @media (max-width: 600px) {
        padding: 24px 20px;
        border-radius: 14px;
    }
`;

export const AuthCardHeader = styled.div.attrs({
    className: "auth-card-header",
})`
    margin-bottom: 28px;

    & h2 {
        margin: 0 0 7px;

        font-size: 30px;
        font-weight: 600;

        color: var(--text-h);
    }

    & p {
        color: var(--text);

        font-size: 14px;
    }

    margin-bottom: 26px;

    & h2 {
        margin: 0;

        font-size: 28px;
        line-height: 1.2;

        color: #08060d;
        font-weight: 700;
    }

    & p {
        margin-top: 7px;

        color: #7b7287;
        font-size: 14px;
    }
`;

/* =========================
   Error (shared)
========================= */

export const AuthError = styled.div.attrs({ className: "auth-error" })`
    padding: 12px 14px;

    margin-bottom: 20px;

    border: 1px solid #fecaca;
    border-radius: 9px;

    background: #fef2f2;

    color: #b91c1c;

    font-size: 13px;
    line-height: 1.5;

    margin-bottom: 18px;
    padding: 11px 13px;

    border: 1px solid #fecaca;
    border-radius: 9px;

    background: #fef2f2;

    color: #dc2626;

    font-size: 13px;
`;

/* =========================
   Form (shared + Login)
========================= */

export const AuthForm = styled.form.attrs({ className: "auth-form" })`
    display: flex;
    flex-direction: column;

    gap: 20px;

    display: flex;
    flex-direction: column;
    gap: 18px;
`;

export const FormGroup = styled.div.attrs({ className: "form-group" })`
    display: flex;
    flex-direction: column;

    gap: 8px;

    & label {
        color: var(--text-h);

        font-size: 13px;
        font-weight: 600;
    }
`;

export const FormLabelRow = styled.div.attrs({ className: "form-label-row" })`
    display: flex;
    align-items: center;
    justify-content: space-between;
`;

/* =========================
   Inputs (Login)
========================= */

export const InputWrapper = styled.div.attrs({ className: "input-wrapper" })`
    position: relative;

    & input {
        width: 100%;

        box-sizing: border-box;

        height: 48px;

        padding: 0 14px 0 44px;

        border: 1px solid var(--border);
        border-radius: 10px;

        outline: none;

        background: var(--bg);

        color: var(--text-h);

        font-family: inherit;
        font-size: 14px;

        transition:
            border-color 0.2s ease,
            box-shadow 0.2s ease;
    }

    & input::placeholder {
        color: #9ca3af;
    }

    & input:focus {
        border-color: var(--accent);

        box-shadow:
            0 0 0 3px var(--accent-bg);
    }

    & input:disabled {
        opacity: 0.6;
        cursor: not-allowed;
    }
`;

// Applied to heroicon components via `as` (e.g. <InputIcon as={UserIcon} />),
// so the original .input-icon class still lands on the rendered <svg>.
export const InputIcon = styled.svg.attrs({ className: "input-icon" })`
    position: absolute;

    left: 14px;
    top: 50%;

    width: 18px;
    height: 18px;

    transform: translateY(-50%);

    color: #9ca3af;

    pointer-events: none;
`;

/* =========================
   Submit (shared)
========================= */

export const AuthSubmit = styled.button.attrs({ className: "auth-submit" })`
    width: 100%;

    height: 48px;

    display: flex;
    align-items: center;
    justify-content: center;

    gap: 9px;

    margin-top: 4px;

    border: none;
    border-radius: 10px;

    background: var(--accent);

    color: white;

    font-family: inherit;
    font-size: 14px;
    font-weight: 600;

    cursor: pointer;

    transition:
        transform 0.15s ease,
        opacity 0.2s ease;

    height: 46px;

    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;

    margin-top: 4px;

    border: 0;
    border-radius: 9px;

    background: #08060d;
    color: #ffffff;

    font-family: inherit;
    font-size: 14px;
    font-weight: 600;

    cursor: pointer;

    transition:
        transform 0.2s ease,
        background 0.2s ease;

    &:hover {
        background: #242029;
        transform: translateY(-1px);
    }

    &:active {
        transform: translateY(0);
    }

    &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
        transform: none;
    }

    & svg {
        width: 18px;
        height: 18px;
    }
`;

/* =========================
   Spinner (Login)
========================= */

export const AuthSpinner = styled.span.attrs({ className: "auth-spinner" })`
    width: 16px;
    height: 16px;

    border: 2px solid rgba(255, 255, 255, 0.4);
    border-top-color: white;

    border-radius: 50%;

    animation: auth-spin 0.7s linear infinite;

    @keyframes auth-spin {
        to {
            transform: rotate(360deg);
        }
    }
`;

/* =========================
   Footer (shared)
========================= */

export const AuthFooter = styled.div.attrs({ className: "auth-footer" })`
    display: flex;
    align-items: center;
    justify-content: center;

    gap: 5px;

    margin-top: 26px;

    font-size: 13px;

    color: var(--text);

    display: flex;
    justify-content: center;
    gap: 5px;

    margin-top: 25px;

    font-size: 13px;
    color: #7b7287;

    & a {
        color: #aa3bff;

        font-weight: 600;

        text-decoration: none;
    }

    & a:hover {
        text-decoration: underline;
    }
`;

/* =========================
   Left Information (Signup)
========================= */

export const AuthInfo = styled.div.attrs({ className: "auth-info" })`
    max-width: 560px;

    & h1 {
        margin: 24px 0 18px;

        font-size: 52px;
        line-height: 1.05;
        letter-spacing: -2px;

        color: #08060d;
        font-weight: 700;
    }

    & h1 span {
        color: #aa3bff;
    }

    & > p {
        max-width: 500px;

        font-size: 17px;
        line-height: 1.7;

        color: #6b6375;
    }

    @media (max-width: 900px) {
        text-align: center;
        max-width: none;

        & h1 {
            font-size: 42px;
        }

        & > p {
            margin: 0 auto;
        }
    }

    @media (max-width: 600px) {
        & h1 {
            font-size: 36px;
            letter-spacing: -1.3px;
        }

        & > p {
            font-size: 15px;
        }
    }
`;

export const AuthInfoBadge = styled.div.attrs({ className: "auth-info-badge" })`
    display: inline-flex;
    align-items: center;
    gap: 8px;

    padding: 8px 13px;

    border: 1px solid #e5e4e7;
    border-radius: 999px;

    background: #ffffff;

    color: #7b7287;
    font-size: 13px;
    font-weight: 600;

    & svg {
        width: 16px;
        height: 16px;
        color: #aa3bff;
    }

    @media (max-width: 900px) {
        margin: 0 auto;
    }
`;

/* =========================
   Benefits (Signup)
========================= */

export const AuthBenefits = styled.div.attrs({ className: "auth-benefits" })`
    display: flex;
    flex-direction: column;
    gap: 22px;

    margin-top: 40px;

    @media (max-width: 900px) {
        text-align: left;
    }
`;

export const AuthBenefit = styled.div.attrs({ className: "auth-benefit" })`
    display: flex;
    align-items: center;
    gap: 14px;

    & div:last-child {
        display: flex;
        flex-direction: column;
        gap: 3px;
    }

    & strong {
        color: #08060d;
        font-size: 14px;
    }

    & span {
        color: #7b7287;
        font-size: 13px;
    }
`;

export const AuthBenefitIcon = styled.div.attrs({
    className: "auth-benefit-icon",
})`
    width: 42px;
    height: 42px;

    display: flex;
    align-items: center;
    justify-content: center;

    flex-shrink: 0;

    border-radius: 11px;

    background: rgba(170, 59, 255, 0.1);

    & svg {
        width: 21px;
        height: 21px;

        color: #aa3bff;
    }
`;

/* =========================
   Form (Signup)
========================= */

export const AuthField = styled.div.attrs({ className: "auth-field" })`
    display: flex;
    flex-direction: column;
    gap: 7px;

    & label {
        color: #242029;

        font-size: 13px;
        font-weight: 600;
    }
`;

export const AuthInputWrapper = styled.div.attrs({
    className: "auth-input-wrapper",
})`
    position: relative;

    & input {
        width: 100%;
        height: 46px;

        box-sizing: border-box;

        padding: 0 13px 0 42px;

        border: 1px solid #dedbe2;
        border-radius: 9px;

        background: #ffffff;

        color: #08060d;

        font-family: inherit;
        font-size: 14px;

        outline: none;

        transition:
            border-color 0.2s ease,
            box-shadow 0.2s ease;
    }

    & input::placeholder {
        color: #aaa4b1;
    }

    & input:focus {
        border-color: #aa3bff;

        box-shadow:
            0 0 0 3px rgba(170, 59, 255, 0.1);
    }
`;

// Applied to heroicon components via `as` (e.g. <AuthInputIcon as={UserIcon} />),
// so the original .auth-input-icon class still lands on the rendered <svg>.
export const AuthInputIcon = styled.svg.attrs({
    className: "auth-input-icon",
})`
    position: absolute;

    left: 13px;
    top: 50%;

    width: 18px;
    height: 18px;

    transform: translateY(-50%);

    color: #9b94a5;

    pointer-events: none;
`;
