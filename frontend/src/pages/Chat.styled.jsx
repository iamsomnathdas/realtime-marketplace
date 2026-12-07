import styled, { css } from "styled-components";
import { Link } from "react-router-dom";

/* =========================================================
   STYLES FOR Chat.jsx
   Converted from src/styles/chat.css.
   Every component keeps its original class name via .attrs
   so GlobalStyle.jsx theme rules and descendant selectors
   continue to target the original class names.
========================================================= */

/* =========================================
   CHAT PAGE
========================================= */

export const ChatPage = styled.div.attrs({ className: "chat-page" })`
    min-height: 100vh;
    display: flex;
    flex-direction: column;

    background: #f8fafc;
    color: #0f172a;
`;

/* =========================================
   HEADER
========================================= */

export const ChatHeader = styled.header.attrs({ className: "chat-header" })`
    position: sticky;
    top: 0;
    z-index: 20;

    display: flex;
    align-items: center;

    min-height: 72px;
    padding: 12px 24px;

    background: #ffffff;
    border-bottom: 1px solid #e2e8f0;

    box-shadow: 0 1px 3px rgba(15, 23, 42, 0.05);

    @media (max-width: 768px) {
        min-height: 64px;
        padding: 10px 14px;
    }

    @media (max-width: 480px) {
        padding: 8px 10px;
    }
`;

/* Back button */

export const ChatBack = styled(Link).attrs({ className: "chat-back" })`
    width: 42px;
    height: 42px;

    display: flex;
    align-items: center;
    justify-content: center;

    margin-right: 12px;

    color: #475569;
    border-radius: 10px;

    transition:
        background 0.2s ease,
        color 0.2s ease;

    &:hover {
        background: #f1f5f9;
        color: #0f172a;
    }

    & svg {
        width: 22px;
        height: 22px;
    }

    @media (max-width: 480px) {
        width: 38px;
        height: 38px;
    }
`;

/* User avatar */

export const ChatAvatarWrapper = styled.div.attrs({
    className: "chat-avatar-wrapper",
})`
    position: relative;
    display: inline-flex;
    margin-right: 12px;

    & .chat-user-avatar {
        margin-right: 0;
    }
`;

export const ChatUserAvatar = styled.div.attrs({ className: "chat-user-avatar" })`
    width: 44px;
    height: 44px;

    display: flex;
    align-items: center;
    justify-content: center;

    margin-right: 12px;

    border-radius: 50%;
    overflow: hidden;

    background: #f1f5f9;
    color: #64748b;

    & svg {
        width: 30px;
        height: 30px;
    }

    @media (max-width: 768px) {
        width: 40px;
        height: 40px;
    }

    @media (max-width: 480px) {
        width: 38px;
        height: 38px;
        margin-right: 8px;

        & svg {
            width: 26px;
            height: 26px;
        }
    }
`;

export const ChatStatusDotAvatar = styled.span.attrs({
    className: "chat-status-dot-avatar",
})`
    position: absolute;
    bottom: 2px;
    right: 2px;
    width: 12px;
    height: 12px;
    border-radius: 50%;
    border: 2px solid #ffffff;
    transition: background-color 0.2s ease;

    ${({ $status }) =>
        $status === "connected" &&
        css`
            background-color: #22c55e;
            box-shadow: 0 0 0 2px rgba(34, 197, 94, 0.2);
        `}

    ${({ $status }) =>
        $status === "connecting" &&
        css`
            background-color: #f59e0b;
        `}

    ${({ $status }) =>
        $status === "disconnected" &&
        css`
            background-color: #94a3b8;
        `}
`;

/* User information */

export const ChatUserInfo = styled.div.attrs({ className: "chat-user-info" })`
    min-width: 0;

    display: flex;
    flex-direction: column;

    & h1 {
        margin: 0;

        font-size: 16px;
        font-weight: 700;

        color: #0f172a;

        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }

    @media (max-width: 768px) {
        & h1 {
            font-size: 15px;
        }
    }
`;

export const ChatItemLink = styled(Link).attrs({ className: "chat-item-link" })`
    margin-top: 2px;

    font-size: 13px;
    color: #64748b;

    text-decoration: none;

    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;

    &:hover {
        color: #2563eb;
    }

    @media (max-width: 768px) {
        font-size: 12px;
    }
`;

/* More button */

export const ChatMoreButton = styled.button.attrs({
    className: "chat-more-button",
})`
    width: 42px;
    height: 42px;

    display: flex;
    align-items: center;
    justify-content: center;

    margin-left: auto;

    border: none;
    border-radius: 10px;

    background: transparent;
    color: #64748b;

    cursor: pointer;

    transition:
        background 0.2s ease,
        color 0.2s ease;

    &:hover {
        background: #f1f5f9;
        color: #0f172a;
    }

    & svg {
        width: 22px;
        height: 22px;
    }

    @media (max-width: 480px) {
        width: 38px;
        height: 38px;
    }
`;

/* =========================================
   ERROR
========================================= */

export const ChatError = styled.div.attrs({ className: "chat-error" })`
    width: min(1200px, calc(100% - 48px));

    margin: 12px auto 0;
    padding: 12px 16px;

    border: 1px solid #fecaca;
    border-radius: 10px;

    background: #fef2f2;
    color: #b91c1c;

    font-size: 14px;
`;

/* =========================================
   ITEM BANNER
========================================= */

export const ChatItemBanner = styled(Link).attrs({ className: "chat-item-banner" })`
    width: min(1200px, calc(100% - 48px));

    display: flex;
    align-items: center;

    margin: 16px auto 0;
    padding: 12px;

    background: #ffffff;

    border: 1px solid #e2e8f0;
    border-radius: 14px;

    text-decoration: none;

    box-shadow: 0 1px 3px rgba(15, 23, 42, 0.04);

    transition:
        border-color 0.2s ease,
        box-shadow 0.2s ease;

    &:hover {
        border-color: #cbd5e1;

        box-shadow:
            0 4px 12px rgba(15, 23, 42, 0.08);
    }

    @media (max-width: 768px) {
        width: calc(100% - 20px);
        margin-top: 10px;
    }

    @media (max-width: 480px) {
        padding: 9px;
    }
`;

/* Item image */

export const ChatItemImage = styled.div.attrs({ className: "chat-item-image" })`
    width: 64px;
    height: 64px;

    flex-shrink: 0;

    display: flex;
    align-items: center;
    justify-content: center;

    overflow: hidden;

    border-radius: 10px;

    background: #f1f5f9;
    color: #94a3b8;

    & img {
        width: 100%;
        height: 100%;

        display: block;

        object-fit: cover;
    }

    & > div {
        font-size: 11px;
        color: #94a3b8;
    }

    @media (max-width: 768px) {
        width: 56px;
        height: 56px;
    }

    @media (max-width: 480px) {
        width: 52px;
        height: 52px;
    }
`;

/* Item details */

export const ChatItemDetails = styled.div.attrs({ className: "chat-item-details" })`
    min-width: 0;

    display: flex;
    flex-direction: column;

    margin-left: 14px;

    & span {
        margin-bottom: 3px;

        font-size: 11px;
        font-weight: 600;

        text-transform: uppercase;
        letter-spacing: 0.08em;

        color: #94a3b8;
    }

    & strong {
        font-size: 14px;
        font-weight: 700;

        color: #0f172a;

        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }

    & b {
        margin-top: 4px;

        font-size: 13px;
        font-weight: 700;

        color: #2563eb;
    }

    @media (max-width: 480px) {
        margin-left: 10px;

        & strong {
            font-size: 13px;
        }
    }
`;

/* =========================================
   MESSAGES
========================================= */

export const ChatMessages = styled.main.attrs({ className: "chat-messages" })`
    width: min(1200px, calc(100% - 48px));

    flex: 1;

    display: flex;
    flex-direction: column;

    margin: 16px auto;

    padding: 12px 4px;

    overflow-y: auto;

    scroll-behavior: smooth;

    &::-webkit-scrollbar {
        width: 6px;
    }

    &::-webkit-scrollbar-track {
        background: transparent;
    }

    &::-webkit-scrollbar-thumb {
        background: #cbd5e1;
        border-radius: 999px;
    }

    @media (max-width: 768px) {
        width: calc(100% - 20px);

        margin-top: 10px;
        margin-bottom: 10px;
    }
`;

/* =========================================
   MESSAGE
========================================= */

export const ChatMessage = styled.div.attrs(({ $mine }) => ({
    className: `chat-message ${$mine ? "chat-message-mine" : "chat-message-theirs"}`,
}))`
    display: flex;

    width: 100%;

    margin-bottom: 10px;

    ${({ $mine }) =>
        $mine
            ? css`
                  justify-content: flex-end;

                  & .chat-bubble {
                      background: #818cf8 !important;
                      color: #0f172a !important;
                      font-weight: 600;

                      border-bottom-right-radius: 5px;
                  }

                  & .chat-bubble p {
                      color: #0f172a !important;
                  }

                  & .chat-bubble span {
                      color: rgba(15, 23, 42, 0.85) !important;
                  }

                  & .chat-bubble-wrapper {
                      align-items: flex-end;
                  }

                  & .chat-bubble-row {
                      flex-direction: row-reverse;
                  }

                  & .chat-reaction-picker {
                      right: 0;
                  }
              `
            : css`
                  justify-content: flex-start;

                  & .chat-bubble {
                      background: #ffffff;
                      color: #0f172a;

                      border: 1px solid #e2e8f0;

                      border-bottom-left-radius: 5px;
                  }

                  & .chat-bubble span {
                      color: #64748b;
                  }

                  & .chat-bubble-wrapper {
                      align-items: flex-start;
                  }

                  & .chat-reaction-picker {
                      left: 0;
                  }
              `}
`;

export const ChatBubbleWrapper = styled.div.attrs({
    className: "chat-bubble-wrapper",
})`
    position: relative;
    display: flex;
    flex-direction: column;
    max-width: min(68%, 720px);
`;

export const ChatBubbleRow = styled.div.attrs({ className: "chat-bubble-row" })`
    position: relative;
    display: flex;
    align-items: center;
    gap: 6px;
    width: 100%;

    &:hover .chat-reaction-trigger {
        opacity: 1;
    }
`;

export const ChatBubble = styled.div.attrs({ className: "chat-bubble" })`
    max-width: 100%;

    padding: 10px 14px;

    border-radius: 16px;

    box-shadow: 0 1px 2px rgba(15, 23, 42, 0.06);

    & p {
        margin: 0;

        font-size: 14px;
        line-height: 1.5;

        white-space: pre-wrap;
        overflow-wrap: anywhere;
    }

    & span {
        display: block;

        margin-top: 4px;

        font-size: 10px;
        line-height: 1;

        opacity: 0.7;

        text-align: right;
    }

    @media (max-width: 768px) {
        max-width: 82%;
    }

    @media (max-width: 480px) {
        max-width: 88%;
        padding: 9px 12px;

        & p {
            font-size: 13px;
        }
    }
`;

/* =========================================
   EMPTY STATE
========================================= */

export const ChatEmpty = styled.div.attrs({ className: "chat-empty" })`
    flex: 1;

    min-height: 300px;

    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;

    padding: 40px 20px;

    text-align: center;

    & h2 {
        margin: 0 0 8px;

        font-size: 20px;
        font-weight: 700;

        color: #0f172a;
    }

    & p {
        max-width: 400px;

        margin: 0;

        font-size: 14px;
        line-height: 1.6;

        color: #64748b;
    }
`;

export const ChatEmptyIcon = styled.div.attrs({ className: "chat-empty-icon" })`
    width: 64px;
    height: 64px;

    display: flex;
    align-items: center;
    justify-content: center;

    margin-bottom: 16px;

    border-radius: 50%;

    background: #eff6ff;
    color: #2563eb;

    & svg {
        width: 30px;
        height: 30px;
    }
`;

/* =========================================
   COMPOSER
========================================= */

export const ChatComposer = styled.form.attrs({ className: "chat-composer" })`
    position: sticky;
    bottom: 0;
    z-index: 20;

    width: min(1200px, calc(100% - 48px));

    display: flex;
    align-items: center;

    margin: auto auto 16px;
    padding: 8px;

    background: #ffffff;

    border: 1px solid #e2e8f0;
    border-radius: 16px;

    box-shadow:
        0 8px 30px rgba(15, 23, 42, 0.08);

    & input {
        flex: 1;

        min-width: 0;

        height: 44px;

        padding: 0 14px;

        border: none;
        outline: none;

        background: transparent;

        color: #0f172a;

        font-family: inherit;
        font-size: 14px;
    }

    & input::placeholder {
        color: #94a3b8;
    }

    & input:disabled {
        cursor: not-allowed;
        opacity: 0.6;
    }

    & button {
        width: 44px;
        height: 44px;

        flex-shrink: 0;

        display: flex;
        align-items: center;
        justify-content: center;

        border: none;
        border-radius: 12px;

        background: #2563eb;
        color: #ffffff;

        cursor: pointer;

        transition:
            background 0.2s ease,
            transform 0.15s ease,
            opacity 0.2s ease;
    }

    & button:hover:not(:disabled) {
        background: #1d4ed8;
    }

    & button:active:not(:disabled) {
        transform: scale(0.96);
    }

    & button:disabled {
        opacity: 0.45;
        cursor: not-allowed;
    }

    & button svg {
        width: 20px;
        height: 20px;
    }

    @media (max-width: 768px) {
        width: calc(100% - 20px);

        margin-bottom: 10px;

        border-radius: 14px;
    }

    @media (max-width: 480px) {
        padding: 6px;

        & input {
            height: 42px;
            font-size: 13px;
        }

        & button {
            width: 42px;
            height: 42px;
        }
    }
`;

/* =========================================
   LOADING / ERROR STATE
========================================= */

export const ChatState = styled.div.attrs({ className: "chat-state" })`
    min-height: 100vh;

    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;

    padding: 24px;

    background: #f8fafc;

    text-align: center;

    & h2 {
        margin: 16px 0 8px;

        font-size: 20px;
        font-weight: 700;

        color: #0f172a;
    }

    & p {
        margin: 0;

        color: #64748b;

        font-size: 14px;
    }
`;

/* Spinner */

export const ChatSpinner = styled.div.attrs({ className: "chat-spinner" })`
    width: 36px;
    height: 36px;

    border: 3px solid #e2e8f0;
    border-top-color: #2563eb;

    border-radius: 50%;

    animation: chat-spin 0.8s linear infinite;

    @keyframes chat-spin {
        to {
            transform: rotate(360deg);
        }
    }
`;

/* Back button */

export const ChatBackButton = styled(Link).attrs({ className: "chat-back-button" })`
    display: inline-flex;
    align-items: center;
    gap: 8px;

    margin-top: 20px;
    padding: 10px 16px;

    border-radius: 10px;

    background: #2563eb;
    color: #ffffff;

    text-decoration: none;

    font-size: 14px;
    font-weight: 600;

    transition:
        background 0.2s ease;

    &:hover {
        background: #1d4ed8;
    }

    & svg {
        width: 18px;
        height: 18px;
    }
`;

/* =========================================
   REACTIONS & PICKER
========================================= */

export const ChatReactionTrigger = styled.button.attrs({
    className: "chat-reaction-trigger",
})`
    opacity: 0;
    width: 28px;
    height: 28px;
    display: flex;
    align-items: center;
    justify-content: center;
    border: none;
    border-radius: 50%;
    background: #f1f5f9;
    color: #64748b;
    cursor: pointer;
    transition: opacity 0.2s ease, background 0.2s ease;

    ${({ $active }) =>
        $active &&
        css`
            opacity: 1;
        `}

    &:hover {
        background: #e2e8f0;
        color: #0f172a;
    }

    & svg {
        width: 16px;
        height: 16px;
    }
`;

export const ChatReactionPicker = styled.div.attrs({
    className: "chat-reaction-picker",
})`
    position: absolute;
    bottom: calc(100% + 6px);
    z-index: 30;
    display: flex;
    gap: 4px;
    padding: 4px 8px;
    background: #ffffff;
    border: 1px solid #e2e8f0;
    border-radius: 999px;
    box-shadow: 0 4px 16px rgba(15, 23, 42, 0.12);
    animation: chat-pop-in 0.15s ease-out;

    @keyframes chat-pop-in {
        from {
            opacity: 0;
            transform: scale(0.9) translateY(4px);
        }
        to {
            opacity: 1;
            transform: scale(1) translateY(0);
        }
    }
`;

export const ChatReactionBtn = styled.button.attrs({ className: "chat-reaction-btn" })`
    width: 32px;
    height: 32px;
    display: flex;
    align-items: center;
    justify-content: center;
    border: none;
    background: transparent;
    font-size: 18px;
    border-radius: 50%;
    cursor: pointer;
    transition: transform 0.15s ease, background 0.15s ease;

    &:hover {
        transform: scale(1.25);
        background: #f1f5f9;
    }
`;

export const ChatReactionPills = styled.div.attrs({ className: "chat-reaction-pills" })`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    margin-top: 4px;
`;

export const ChatReactionPill = styled.button.attrs({
    className: "chat-reaction-pill",
})`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 2px 8px;
    border: 1px solid #e2e8f0;
    border-radius: 999px;
    background: #ffffff;
    font-size: 12px;
    cursor: pointer;
    transition: all 0.15s ease;

    ${({ $active }) =>
        $active &&
        css`
            background: #eff6ff;
            border-color: #93c5fd;
            color: #1d4ed8;
            font-weight: 600;

            & .count {
                color: #1d4ed8;
            }
        `}

    &:hover {
        border-color: #cbd5e1;
        transform: translateY(-1px);
    }

    & .count {
        font-size: 11px;
        font-weight: 600;
        color: #475569;
    }
`;

export const Count = styled.span.attrs({ className: "count" })`
    /* Styled via .chat-reaction-pill & .count descendant rules */
`;

/* =========================================
   STATUS BADGE & DOT INDICATOR
========================================= */

export const ChatStatusIconDot = styled.span.attrs({
    className: "chat-status-icon-dot",
})`
    width: 8px;
    height: 8px;
    border-radius: 50%;
    display: inline-block;
`;

export const ChatConnectionStatus = styled.div.attrs({
    className: "chat-connection-status",
})`
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 4px 12px;
    border-radius: 999px;
    font-size: 12px;
    font-weight: 600;
    margin-left: auto;
    margin-right: 12px;
    transition: all 0.2s ease;

    ${({ $status }) =>
        $status === "connected" &&
        css`
            background: #f0fdf4;
            color: #15803d;
            border: 1px solid #bbf7d0;

            & .chat-status-icon-dot {
                background: #22c55e;
            }
        `}

    ${({ $status }) =>
        $status === "connecting" &&
        css`
            background: #fffbeb;
            color: #b45309;
            border: 1px solid #fef3c7;

            & .chat-status-icon-dot {
                background: #f59e0b;
            }
        `}

    ${({ $status }) =>
        $status === "disconnected" &&
        css`
            background: #f1f5f9;
            color: #64748b;
            border: 1px solid #e2e8f0;

            & .chat-status-icon-dot {
                background: #94a3b8;
            }
        `}

`;
