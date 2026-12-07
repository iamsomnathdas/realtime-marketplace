import styled from "styled-components";
import { Link } from "react-router-dom";
import { ArrowRightIcon } from "@heroicons/react/24/outline";

/* =========================================
   CONVERSATIONS PAGE
========================================= */

export const ConversationsPage = styled.div.attrs({
    className: "conversations-page",
})`
    max-width: 1100px;
    margin: 0 auto;
    padding: 40px 24px 60px;

    @media (max-width: 768px) {
        padding: 28px 16px 45px;
    }

    @media (max-width: 480px) {
        padding: 24px 12px 35px;
    }
`;

/* =========================================
   HEADER
========================================= */

export const ConversationsHeader = styled.div.attrs({
    className: "conversations-header",
})`
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    margin-bottom: 30px;

    & h1 {
        margin: 0;

        font-size: 34px;
        line-height: 1.2;
        font-weight: 700;
        color: #111827;
    }

    & p {
        margin: 10px 0 0;

        font-size: 15px;
        line-height: 1.6;
        color: #6b7280;
    }

    @media (max-width: 480px) {
        margin-bottom: 22px;

        & h1 {
            font-size: 25px;
        }

        & p {
            font-size: 13px;
        }
    }

    @media (max-width: 768px) {
        & h1 {
            font-size: 28px;
        }
    }
`;

export const ConversationsEyebrow = styled.span.attrs({
    className: "conversations-eyebrow",
})`
    display: inline-block;
    margin-bottom: 8px;

    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.12em;
    color: #6366f1;
`;

/* =========================================
   TOOLBAR
========================================= */

export const ConversationsToolbar = styled.div.attrs({
    className: "conversations-toolbar",
})`
    display: flex;
    align-items: center;
    justify-content: space-between;

    margin-bottom: 16px;
`;

export const ConversationSearch = styled.div.attrs({
    className: "conversation-search",
})`
    width: 100%;
    max-width: 500px;

    display: flex;
    align-items: center;
    gap: 10px;

    padding: 12px 15px;

    background: #ffffff;
    border: 1px solid #e5e7eb;
    border-radius: 10px;

    transition:
        border-color 0.2s ease,
        box-shadow 0.2s ease;

    &:focus-within {
        border-color: #6366f1;

        box-shadow:
            0 0 0 3px rgba(99, 102, 241, 0.1);
    }

    & svg {
        width: 20px;
        height: 20px;

        flex-shrink: 0;

        color: #9ca3af;
    }

    & input {
        width: 100%;

        border: none;
        outline: none;

        background: transparent;

        font-size: 14px;
        color: #111827;
    }

    & input::placeholder {
        color: #9ca3af;
    }

    @media (max-width: 480px) {
        max-width: none;
    }
`;

/* =========================================
   COUNT
========================================= */

export const ConversationCount = styled.div.attrs({
    className: "conversation-count",
})`
    margin-bottom: 14px;

    font-size: 13px;
    font-weight: 600;
    color: #6b7280;
`;

/* =========================================
   CONVERSATION LIST
========================================= */

export const ConversationList = styled.div.attrs({
    className: "conversation-list",
})`
    display: flex;
    flex-direction: column;

    gap: 10px;
`;

/* =========================================
   CONVERSATION CARD
========================================= */

export const ConversationCard = styled(Link).attrs({
    className: "conversation-card",
})`
    display: flex;
    align-items: center;

    gap: 16px;

    padding: 18px 20px;

    text-decoration: none;

    background: #ffffff;

    border: 1px solid #e5e7eb;
    border-radius: 12px;

    transition:
        transform 0.2s ease,
        border-color 0.2s ease,
        box-shadow 0.2s ease;

    &:hover {
        transform: translateY(-1px);

        border-color: #d1d5db;

        box-shadow:
            0 8px 24px rgba(17, 24, 39, 0.06);
    }

    &:hover .conversation-card-arrow {
        color: #6366f1;
        transform: translateX(3px);
    }

    @media (max-width: 768px) {
        padding: 14px;
        gap: 12px;
    }

    @media (max-width: 480px) {
        padding: 13px;
    }
`;

export const ConversationCardAvatar = styled.div.attrs({
    className: "conversation-card-avatar",
})`
    width: 52px;
    height: 52px;

    flex-shrink: 0;

    display: flex;
    align-items: center;
    justify-content: center;

    overflow: hidden;

    border-radius: 12px;

    background: #f3f4f6;

    color: #9ca3af;

    & img {
        width: 100%;
        height: 100%;

        object-fit: cover;
    }

    & svg {
        width: 30px;
        height: 30px;
    }

    @media (max-width: 768px) {
        width: 46px;
        height: 46px;
        border-radius: 10px;

        & svg {
            width: 26px;
            height: 26px;
        }
    }
`;

export const ConversationCardContent = styled.div.attrs({
    className: "conversation-card-content",
})`
    min-width: 0;
    flex: 1;

    & p {
        margin: 0;

        overflow: hidden;

        font-size: 13px;
        line-height: 1.5;

        color: #6b7280;

        white-space: nowrap;
        text-overflow: ellipsis;
    }

    @media (max-width: 480px) {
        & p {
            max-width: 180px;
        }
    }
`;

export const ConversationCardTop = styled.div.attrs({
    className: "conversation-card-top",
})`
    display: flex;
    align-items: center;
    gap: 10px;

    margin-bottom: 3px;

    & h2 {
        margin: 0;

        overflow: hidden;

        font-size: 15px;
        font-weight: 700;

        color: #111827;

        white-space: nowrap;
        text-overflow: ellipsis;
    }
`;

export const ConversationItemName = styled.span.attrs({
    className: "conversation-item-name",
})`
    display: block;

    margin-bottom: 5px;

    font-size: 12px;
    font-weight: 600;

    color: #6366f1;

    @media (max-width: 480px) {
        max-width: 180px;

        overflow: hidden;

        white-space: nowrap;
        text-overflow: ellipsis;
    }
`;

export const ConversationUnread = styled.span.attrs({
    className: "conversation-unread",
})`
    min-width: 21px;
    height: 21px;

    display: inline-flex;
    align-items: center;
    justify-content: center;

    padding: 0 6px;

    border-radius: 999px;

    background: #6366f1;

    color: #ffffff;

    font-size: 11px;
    font-weight: 700;
`;

export const ConversationCardArrow = styled(
    ArrowRightIcon
).attrs({
    className: "conversation-card-arrow",
})`
    width: 19px;
    height: 19px;

    flex-shrink: 0;

    color: #9ca3af;

    transition:
        transform 0.2s ease,
        color 0.2s ease;

    @media (max-width: 768px) {
        width: 17px;
        height: 17px;
    }
`;

/* =========================================
   EMPTY STATE
========================================= */

export const ConversationsEmpty = styled.div.attrs({
    className: "conversations-empty",
})`
    padding: 70px 24px;

    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;

    text-align: center;

    background: #ffffff;

    border: 1px solid #e5e7eb;
    border-radius: 14px;

    & h2 {
        margin: 0 0 8px;

        font-size: 20px;
        font-weight: 700;

        color: #111827;
    }

    & p {
        max-width: 470px;

        margin: 0;

        font-size: 14px;
        line-height: 1.6;

        color: #6b7280;
    }

    @media (max-width: 480px) {
        padding: 55px 18px;
    }
`;

export const ConversationsEmptyIcon = styled.div.attrs({
    className: "conversations-empty-icon",
})`
    width: 64px;
    height: 64px;

    display: flex;
    align-items: center;
    justify-content: center;

    margin-bottom: 18px;

    border-radius: 16px;

    background: #f3f4f6;
    color: #6366f1;

    & svg {
        width: 31px;
        height: 31px;
    }
`;

export const BrowseItemsButton = styled(Link).attrs({
    className: "browse-items-button",
})`
    display: inline-flex;
    align-items: center;
    justify-content: center;

    margin-top: 22px;
    padding: 10px 18px;

    border-radius: 8px;

    background: #111827;
    color: #ffffff;

    font-size: 14px;
    font-weight: 600;

    text-decoration: none;

    transition:
        background 0.2s ease,
        transform 0.2s ease;

    &:hover {
        background: #1f2937;
        transform: translateY(-1px);
    }
`;

/* =========================================
   LOADING STATE
========================================= */

export const ConversationsState = styled.div.attrs({
    className: "conversations-state",
})`
    min-height: 450px;

    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;

    text-align: center;

    & h2 {
        margin: 0 0 7px;

        font-size: 18px;
        color: #111827;
    }

    & p {
        margin: 0;

        font-size: 14px;
        color: #6b7280;
    }
`;

export const ConversationsSpinner = styled.div.attrs({
    className: "conversations-spinner",
})`
    width: 34px;
    height: 34px;

    margin-bottom: 18px;

    border: 3px solid #e5e7eb;
    border-top-color: #6366f1;

    border-radius: 50%;

    animation: conversation-spin 0.8s linear infinite;

    @keyframes conversation-spin {
        to {
            transform: rotate(360deg);
        }
    }
`;

/* =========================================
   ERROR
========================================= */

export const ConversationsError = styled.div.attrs({
    className: "conversations-error",
})`
    padding: 20px;

    margin-bottom: 20px;

    border: 1px solid #fecaca;
    border-radius: 10px;

    background: #fef2f2;

    & strong {
        display: block;

        margin-bottom: 5px;

        font-size: 15px;
        color: #991b1b;
    }

    & p {
        margin: 0;

        font-size: 14px;
        color: #b91c1c;
    }

    & button {
        margin-top: 14px;

        padding: 8px 14px;

        border: none;
        border-radius: 7px;

        background: #991b1b;
        color: #ffffff;

        font-size: 13px;
        font-weight: 600;

        cursor: pointer;
    }

    & button:hover {
        background: #7f1d1d;
    }
`;
