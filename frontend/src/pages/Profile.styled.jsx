import styled from "styled-components";

/*
 * Class names are preserved via .attrs because the global stylesheet
 * targets them.
 */

export const ProfilePage = styled.div.attrs({
    className: "profile-page",
})`
    width: 100%;
    max-width: 1100px;
    margin: 0 auto;
`;

export const ProfileLoading = styled.div.attrs({ className: "profile-loading" })`
    display: flex;
    align-items: center;
    justify-content: center;

    min-height: 400px;

    color: var(--text);
`;

export const ProfileError = styled.div.attrs({ className: "profile-error" })`
    display: flex;
    align-items: center;
    justify-content: center;

    min-height: 400px;

    color: var(--text);
`;

/* =========================
   Header
========================= */

export const ProfilePageHeader = styled.div.attrs({
    className: "profile-page-header",
})`
    /* A second .profile-page-header rule later in profile.css overrides the
       first block; the effective (final) values are used here. */
    display: flex;
    align-items: flex-start;
    justify-content: space-between;

    gap: 30px;
    margin-bottom: 32px;

    @media (max-width: 650px) {
        align-items: flex-start;

        flex-direction: column;
    }
`;

export const ProfileEyebrow = styled.span.attrs({ className: "profile-eyebrow" })`
    display: block;

    margin-bottom: 6px;

    color: var(--accent);

    font-size: 13px;
    font-weight: 700;

    text-transform: uppercase;
    letter-spacing: 0.08em;
`;

export const ProfilePageTitle = styled.h1.attrs({
    className: "profile-page-title",
})`
    margin: 0;

    color: var(--text-h);

    font-size: 32px;
    line-height: 1.15;

    font-weight: 700;

    @media (max-width: 650px) {
        font-size: 27px;
    }
`;

export const ProfilePageDescription = styled.p.attrs({
    className: "profile-page-description",
})`
    margin-top: 8px;

    color: var(--text);

    font-size: 15px;
`;

/* =========================
   Buttons
========================= */

export const ProfileEditButton = styled.button.attrs({
    className: "profile-edit-button",
})`
    /* A second .profile-edit-button rule later in profile.css overrides the
       shared base block; font-family from the base is kept since it is never
       overridden. */
    display: inline-flex;
    align-items: center;
    justify-content: center;

    gap: 8px;

    padding: 11px 18px;

    border: none;
    border-radius: 10px;

    background: #111827;
    color: white;

    font-family: inherit;
    font-size: 14px;
    font-weight: 600;

    cursor: pointer;

    white-space: nowrap;

    transition:
        background 0.2s ease,
        transform 0.2s ease;

    &:hover {
        background: #1f2937;
        transform: translateY(-1px);
        opacity: 0.92;
    }

    &:active {
        transform: translateY(0);
    }

    & svg {
        width: 20px;
        height: 20px;
    }
`;

export const ProfileSaveButton = styled.button.attrs({
    className: "profile-save-button",
})`
    display: inline-flex;
    align-items: center;
    justify-content: center;

    gap: 8px;

    border: 1px solid transparent;

    border-radius: 9px;

    padding: 10px 16px;

    font-family: inherit;
    font-size: 14px;
    font-weight: 600;

    cursor: pointer;

    transition:
        background 0.2s ease,
        border-color 0.2s ease,
        transform 0.2s ease;

    background: var(--accent);
    color: white;

    & svg {
        width: 18px;
        height: 18px;
    }

    @media (max-width: 650px) {
        width: 100%;
    }
`;

export const ProfileCancelButton = styled.button.attrs({
    className: "profile-cancel-button",
})`
    display: inline-flex;
    align-items: center;
    justify-content: center;

    gap: 8px;

    border: 1px solid transparent;

    border-radius: 9px;

    padding: 10px 16px;

    font-family: inherit;
    font-size: 14px;
    font-weight: 600;

    cursor: pointer;

    transition:
        background 0.2s ease,
        border-color 0.2s ease,
        transform 0.2s ease;

    background: transparent;

    border-color: var(--border);

    color: var(--text-h);

    &:hover {
        background: var(--social-bg);
    }

    & svg {
        width: 18px;
        height: 18px;
    }

    @media (max-width: 650px) {
        width: 100%;
    }
`;

/* =========================
   Alerts
========================= */

export const ProfileSuccess = styled.div.attrs({ className: "profile-success" })`
    display: inline-flex;
    align-items: center;

    gap: 8px;

    margin-bottom: 20px;

    padding: 10px 14px;

    border-radius: 9px;

    font-size: 14px;
    font-weight: 500;

    background: #f0fdf4;
    color: #15803d;
    border: 1px solid #bbf7d0;

    & svg {
        width: 16px;
        height: 16px;
        flex-shrink: 0;
    }
`;

export const ProfileErrorMessage = styled.div.attrs({
    className: "profile-error-message",
})`
    display: inline-flex;
    align-items: center;

    gap: 8px;

    margin-bottom: 20px;

    padding: 10px 14px;

    border-radius: 9px;

    font-size: 14px;
    font-weight: 500;

    background: #fef2f2;
    color: #b91c1c;
    border: 1px solid #fecaca;

    & svg {
        width: 16px;
        height: 16px;
        flex-shrink: 0;
    }
`;

/* =========================
   Grid
========================= */

export const ProfileGrid = styled.div.attrs({ className: "profile-grid" })`
    display: grid;

    grid-template-columns: 280px minmax(0, 1fr);

    gap: 24px;

    align-items: start;

    @media (max-width: 900px) {
        grid-template-columns: 1fr;
    }
`;

/* =========================
   Cards
========================= */

export const ProfileCard = styled.div.attrs({ className: "profile-card" })`
    background: var(--bg);

    border: 1px solid var(--border);

    border-radius: 16px;

    box-shadow: var(--shadow);
    padding: 20px;
`;

export const ProfileUserCard = styled.div.attrs({
    className: "profile-card profile-user-card",
})`
    background: var(--bg);

    border: 1px solid var(--border);

    border-radius: 16px;

    box-shadow: var(--shadow);
    padding: 28px 22px;

    text-align: center;

    @media (max-width: 900px) {
        text-align: left;

        display: grid;

        grid-template-columns: auto 1fr;

        column-gap: 18px;
    }
`;

/* =========================
   User Card
========================= */

export const ProfileAvatar = styled.div.attrs({ className: "profile-avatar" })`
    display: flex;
    align-items: center;
    justify-content: center;

    width: 82px;
    height: 82px;

    margin: 0 auto 16px;

    border-radius: 50%;

    background: var(--accent-bg);

    color: var(--accent);

    font-size: 25px;
    font-weight: 700;

    & svg {
        width: 44px;
        height: 44px;
    }

    @media (max-width: 900px) {
        grid-row: span 3;

        margin: 0;
    }
`;

export const ProfileEditAvatarBtn = styled.button.attrs({
    className: "profile-edit-avatar-btn",
})`
    display: inline-flex;
    align-items: center;
    justify-content: center;

    gap: 6px;

    margin-top: 16px;
    width: 100%;

    padding: 9px 14px;

    border: 1px solid var(--border);
    border-radius: 9px;

    background: var(--bg);
    color: var(--text-h);

    font-size: 13px;
    font-weight: 600;

    cursor: pointer;

    transition: all 0.2s ease;

    &:hover {
        background: var(--social-bg);
        border-color: var(--accent);
        color: var(--accent);
    }

    & svg {
        width: 16px;
        height: 16px;
    }
`;

/* =========================
   Information
========================= */

export const ProfileCardHeader = styled.div.attrs({
    className: "profile-card-header",
})`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;

    margin-bottom: 24px;

    padding-bottom: 18px;

    border-bottom: 1px solid var(--border);

    & h2 {
        margin: 0;

        color: var(--text-h);

        font-size: 20px;
        font-weight: 700;
    }

    & p {
        margin-top: 5px;

        color: var(--text);

        font-size: 13px;
    }
`;

export const ProfileEditingBadge = styled.span.attrs({
    className: "profile-editing-badge",
})`
    display: inline-flex;
    align-items: center;
    gap: 6px;

    padding: 6px 12px;

    border-radius: 999px;

    background: #eff6ff;
    color: #1d4ed8;

    font-size: 13px;
    font-weight: 600;
`;

/* =========================
   Form
========================= */

export const ProfileFormGrid = styled.div.attrs({
    className: "profile-form-grid",
})`
    display: grid;

    grid-template-columns: 1fr 1fr;

    gap: 20px;

    @media (max-width: 650px) {
        grid-template-columns: 1fr;
    }
`;

export const ProfileField = styled.div.attrs({ className: "profile-field" })`
    min-width: 0;

    & label {
        display: block;

        margin-bottom: 7px;

        color: var(--text-h);

        font-size: 13px;
        font-weight: 600;
    }

    & input {
        width: 100%;

        box-sizing: border-box;

        padding: 11px 12px;

        border: 1px solid var(--border);

        border-radius: 9px;

        outline: none;

        background: var(--bg);

        color: var(--text-h);

        font-family: inherit;
        font-size: 14px;

        transition:
            border-color 0.2s ease,
            box-shadow 0.2s ease;
    }

    & input:focus {
        border-color: var(--accent);

        box-shadow:
            0 0 0 3px var(--accent-bg);
    }

    & input:disabled {
        background: var(--social-bg);

        color: var(--text);

        cursor: not-allowed;
    }
`;

export const ProfileInputWrapper = styled.div.attrs({
    className: "profile-input-wrapper",
})`
    position: relative;

    & svg {
        position: absolute;

        left: 12px;
        top: 50%;

        width: 18px;
        height: 18px;

        transform: translateY(-50%);

        color: var(--text);

        pointer-events: none;
    }

    & input {
        padding-left: 40px;
    }
`;

/* =========================
   Form Actions
========================= */

export const ProfileFormActions = styled.div.attrs({
    className: "profile-form-actions",
})`
    display: flex;
    justify-content: flex-end;

    gap: 10px;

    margin-top: 28px;

    padding-top: 20px;

    border-top: 1px solid var(--border);

    @media (max-width: 650px) {
        flex-direction: column-reverse;
    }
`;
