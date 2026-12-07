import styled, { css } from "styled-components";
import { Link } from "react-router-dom";
import { ArrowRightIcon } from "@heroicons/react/24/outline";

/* ============================================
   PAGE
============================================ */

export const DashboardPage = styled.div.attrs({
    className: "dashboard-page",
})`
    width: 100%;
    max-width: 1400px;
    margin: 0 auto;
    padding-bottom: 50px;
    padding-top: 50px;
    padding-left: 20px;
    padding-right: 20px;

    @media (max-width: 650px) {
        padding-bottom: 30px;
        padding-right: 30px;
    }

`;

/* ============================================
   HEADER
============================================ */

export const DashboardHeader = styled.div.attrs({
    className: "dashboard-header",
})`
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 30px;

    margin-bottom: 32px;

    & h1 {
        margin: 0;

        color: #08060d;

        font-size: 34px;
        line-height: 1.15;
        letter-spacing: -1px;
        font-weight: 700;
    }

    & p {
        margin-top: 8px;

        color: #77707f;

        font-size: 14px;
    }

    @media (max-width: 650px) {
        align-items: flex-start;
        flex-direction: column;

        & h1 {
            font-size: 27px;
        }
    }


`;

export const DashboardEyebrow = styled.div.attrs({
    className: "dashboard-eyebrow",
})`
    display: flex;
    align-items: center;
    gap: 8px;

    margin-bottom: 8px;

    color: #8b8394;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;

    & span {
        width: 7px;
        height: 7px;

        border-radius: 50%;

        background: #aa3bff;
    }


`;

export const DashboardAddButton = styled(Link).attrs({
    className: "dashboard-add-button",
})`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;

    padding: 11px 17px;

    border-radius: 9px;

    background: #08060d;
    color: white;

    font-size: 13px;
    font-weight: 600;

    text-decoration: none;

    transition:
        transform 0.2s ease,
        background 0.2s ease;

    &:hover {
        background: #28242d;
        transform: translateY(-1px);
    }

    & svg {
        width: 17px;
        height: 17px;
    }

    @media (max-width: 650px) {
        width: 100%;
    }




`;

/* ============================================
   STATS
============================================ */

export const DashboardStats = styled.section.attrs({
    className: "dashboard-stats",
})`
    display: grid;
    grid-template-columns:
        repeat(4, minmax(0, 1fr));

    gap: 14px;

    margin-bottom: 22px;

    @media (max-width: 1100px) {
        grid-template-columns:
            repeat(2, minmax(0, 1fr));
    }

    @media (max-width: 650px) {
        grid-template-columns: 1fr 1fr;
        gap: 10px;
    }
`;

export const StatCard = styled.div.attrs({
    className: "stat-card",
})`
    min-height: 145px;

    padding: 19px;

    box-sizing: border-box;

    border: 1px solid #e8e5ea;
    border-radius: 14px;

    background: #ffffff;

    transition:
        transform 0.2s ease,
        box-shadow 0.2s ease;

    &:hover {
        transform: translateY(-2px);

        box-shadow:
            0 10px 25px rgba(20, 15, 25, 0.06);
    }

    @media (max-width: 650px) {
        min-height: 130px;
        padding: 14px;
    }


    ${(props) =>
        props.$wide &&
        css`
            grid-column: span 2;

            @media (max-width: 1100px) {
                grid-column: span 2;
            }

            @media (max-width: 650px) {
                grid-column: span 2;
            }
        `}
`;

export const StatCardTop = styled.div.attrs({
    className: "stat-card-top",
})`
    display: flex;
    align-items: center;
    justify-content: space-between;
`;

export const StatIcon = styled.div.attrs({
    className: "stat-icon",
})`
    width: 36px;
    height: 36px;

    display: flex;
    align-items: center;
    justify-content: center;

    border-radius: 9px;

    background: #f5f3f7;

    & svg {
        width: 18px;
        height: 18px;

        color: #5d5664;
    }

    ${(props) =>
        props.$accent &&
        css`
            background: rgba(170, 59, 255, 0.1);

            & svg {
                color: #aa3bff;
            }
        `}
`;

export const StatBadge = styled.span.attrs({
    className: "stat-badge",
})`
    padding: 4px 8px;

    border-radius: 999px;

    background: rgba(170, 59, 255, 0.1);

    color: #922ee0;

    font-size: 10px;
    font-weight: 700;
`;

export const StatValue = styled.div.attrs({
    className: "stat-value",
})`
    margin-top: 16px;

    color: #08060d;

    font-size: 25px;
    line-height: 1;
    font-weight: 700;
    letter-spacing: -0.5px;

    @media (max-width: 650px) {
        font-size: 21px;
    }

`;

export const StatLabel = styled.div.attrs({
    className: "stat-label",
})`
    margin-top: 7px;

    color: #38323e;

    font-size: 13px;
    font-weight: 600;

`;

export const StatDescription = styled.div.attrs({
    className: "stat-description",
})`
    margin-top: 3px;

    color: #98919f;

    font-size: 11px;
`;

/* ============================================
   CONTENT
============================================ */

export const DashboardContent = styled.div.attrs({
    className: "dashboard-content",
})`
    display: grid;
    grid-template-columns:
        minmax(0, 1.15fr)
        minmax(0, 0.85fr);

    gap: 18px;

    margin-bottom: 18px;
    padding: 32px;
    box-sizing: border-box;

    @media (max-width: 1100px) {
        grid-template-columns: 1fr;
    }
`;

export const DashboardBottom = styled.div.attrs({
    className: "dashboard-bottom",
})`
    display: grid;
    grid-template-columns:
        minmax(0, 0.85fr)
        minmax(0, 1.15fr);

    gap: 18px;

    @media (max-width: 1100px) {
        grid-template-columns: 1fr;
    }
`;

/* ============================================
   PANEL
============================================ */

export const DashboardPanel = styled.section.attrs({
    className: "dashboard-panel",
})`
    min-width: 0;

    overflow: hidden;

    border: 1px solid #e8e5ea;
    border-radius: 14px;

    background: #ffffff;

`;

export const PanelHeader = styled.div.attrs({
    className: "panel-header",
})`
    display: flex;
    align-items: center;
    justify-content: space-between;

    padding: 20px 21px;

    border-bottom: 1px solid #eeecef;

    & h2 {
        margin: 0;

        color: #08060d;

        font-size: 17px;
        font-weight: 700;
    }

    @media (max-width: 650px) {
        padding: 17px;
    }


`;

export const PanelLabel = styled.span.attrs({
    className: "panel-label",
})`
    display: block;

    margin-bottom: 4px;

    color: #a09aa7;

    font-size: 10px;
    font-weight: 700;

    letter-spacing: 0.08em;
    text-transform: uppercase;

`;

export const PanelLink = styled(Link).attrs({
    className: "panel-link",
})`
    display: flex;
    align-items: center;
    gap: 5px;

    color: #807789;

    font-size: 12px;
    font-weight: 600;

    text-decoration: none;

    &:hover {
        color: #aa3bff;
    }

    & svg {
        width: 14px;
        height: 14px;
    }

`;

/* ============================================
   CONVERSATIONS
============================================ */

export const ConversationList = styled.div.attrs({
    className: "conversation-list",
})`
    display: flex;
    flex-direction: column;
`;

export const ConversationRow = styled(Link).attrs({
    className: "conversation-row",
})`
    display: flex;
    align-items: center;
    gap: 12px;

    padding: 15px 21px;

    border-bottom: 1px solid #f0eef1;

    color: inherit;

    text-decoration: none;

    transition: background 0.15s ease;

    &:last-child {
        border-bottom: 0;
    }

    &:hover {
        background: #faf9fb;
    }

    @media (max-width: 650px) {
        padding-left: 17px;
        padding-right: 17px;
    }


`;

export const ConversationAvatar = styled.div.attrs({
    className: "conversation-avatar",
})`
    width: 38px;
    height: 38px;

    display: flex;
    align-items: center;
    justify-content: center;

    flex-shrink: 0;

    border-radius: 50%;

    background: #f1eef4;

    color: #5e5665;

    font-size: 13px;
    font-weight: 700;

`;

export const ConversationInfo = styled.div.attrs({
    className: "conversation-info",
})`
    min-width: 0;
    flex: 1;

    & p {
        overflow: hidden;

        margin-top: 3px;

        color: #8e8794;

        font-size: 11px;

        text-overflow: ellipsis;
        white-space: nowrap;
    }
`;

export const ConversationTop = styled.div.attrs({
    className: "conversation-top",
})`
    display: flex;
    align-items: center;
    gap: 7px;

    & strong {
        overflow: hidden;

        color: #27222c;

        font-size: 13px;

        text-overflow: ellipsis;
        white-space: nowrap;
    }
`;

export const UnreadBadge = styled.span.attrs({
    className: "unread-badge",
})`
    min-width: 17px;
    height: 17px;

    display: flex;
    align-items: center;
    justify-content: center;

    padding: 0 5px;

    border-radius: 999px;

    background: #aa3bff;

    color: white;

    font-size: 9px;
    font-weight: 700;
`;

export const ConversationArrow = styled(ArrowRightIcon).attrs({
    className: "conversation-arrow",
})`
    width: 15px;
    height: 15px;

    flex-shrink: 0;

    color: #b1abb5;
`;

/* ============================================
   RECENT ITEMS
============================================ */

export const RecentItems = styled.div.attrs({
    className: "recent-items",
})`
    display: flex;
    flex-direction: column;
`;

export const RecentItem = styled(Link).attrs({
    className: "recent-item",
})`
    display: flex;
    align-items: center;
    gap: 12px;

    padding: 14px 21px;

    border-bottom: 1px solid #f0eef1;

    text-decoration: none;

    transition: background 0.15s ease;

    &:last-child {
        border-bottom: 0;
    }

    &:hover {
        background: #faf9fb;
    }

    @media (max-width: 650px) {
        padding-left: 17px;
        padding-right: 17px;
    }


`;

export const RecentItemImage = styled.div.attrs({
    className: "recent-item-image",
})`
    width: 48px;
    height: 48px;

    display: flex;
    align-items: center;
    justify-content: center;

    flex-shrink: 0;

    overflow: hidden;

    border-radius: 9px;

    background: #f4f2f5;

    & img {
        width: 100%;
        height: 100%;

        object-fit: cover;
    }

    & svg {
        width: 20px;
        height: 20px;

        color: #a29ba8;
    }
`;

export const RecentItemInfo = styled.div.attrs({
    className: "recent-item-info",
})`
    min-width: 0;
    flex: 1;

    & h3 {
        overflow: hidden;

        margin: 0;

        color: #28232d;

        font-size: 13px;
        font-weight: 600;

        text-overflow: ellipsis;
        white-space: nowrap;
    }

    & span {
        display: block;

        margin-top: 3px;

        color: #99929f;

        font-size: 11px;
    }
`;

export const RecentItemPrice = styled.div.attrs({
    className: "recent-item-price",
})`
    color: #28232d;

    font-size: 13px;
    font-weight: 700;

    white-space: nowrap;
`;

/* ============================================
   PROFILE
============================================ */

export const ProfileSummary = styled.div.attrs({
    className: "profile-summary",
})`
    display: flex;
    align-items: center;
    gap: 14px;

    padding: 23px 21px;

    @media (max-width: 650px) {
        padding-left: 17px;
        padding-right: 17px;
    }

`;

export const ProfileAvatar = styled.div.attrs({
    className: "profile-avatar",
})`
    width: 55px;
    height: 55px;

    display: flex;
    align-items: center;
    justify-content: center;

    flex-shrink: 0;

    border-radius: 50%;

    background: #f0e8f5;

    color: #922ee0;

    font-size: 20px;
    font-weight: 700;

    & svg {
        width: 27px;
        height: 27px;
    }
`;

export const ProfileDetails = styled.div.attrs({
    className: "profile-details",
})`
    min-width: 0;

    & h3 {
        overflow: hidden;

        margin: 0;

        color: #25202b;

        font-size: 15px;
        font-weight: 700;

        text-overflow: ellipsis;
        white-space: nowrap;
    }

    & p {
        overflow: hidden;

        margin-top: 4px;

        color: #908996;

        font-size: 12px;

        text-overflow: ellipsis;
        white-space: nowrap;
    }
`;

export const ProfileActions = styled.div.attrs({
    className: "profile-actions",
})`
    display: grid;
    grid-template-columns: 1fr 1fr;

    border-top: 1px solid #eeecef;

    & a {
        padding: 13px;

        color: #665e6d;

        font-size: 12px;
        font-weight: 600;

        text-align: center;
        text-decoration: none;
    }

    & a + a {
        border-left: 1px solid #eeecef;
    }

    & a:hover {
        color: #aa3bff;
        background: #faf9fb;
    }
`;

/* ============================================
   EMPTY STATE
============================================ */

export const DashboardEmpty = styled.div.attrs({
    className: "dashboard-empty",
})`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;

    min-height: 190px;

    padding: 25px;

    text-align: center;

    & h3 {
        margin: 0;

        color: #37313c;

        font-size: 13px;
    }

    & p {
        max-width: 280px;

        margin-top: 4px;

        color: #99929f;

        font-size: 11px;
        line-height: 1.5;
    }
`;

export const EmptyIcon = styled.div.attrs({
    className: "empty-icon",
})`
    width: 42px;
    height: 42px;

    display: flex;
    align-items: center;
    justify-content: center;

    margin-bottom: 10px;

    border-radius: 11px;

    background: #f5f3f7;

    & svg {
        width: 20px;
        height: 20px;

        color: #918a98;
    }
`;

export const EmptyAction = styled.div.attrs({
    className: "empty-action",
})`
    margin-top: 12px;

    & a {
        color: #aa3bff;

        font-size: 12px;
        font-weight: 600;

        text-decoration: none;
    }
`;

/* ============================================
   ERROR
============================================ */

export const DashboardError = styled.div.attrs({
    className: "dashboard-error",
})`
    display: flex;
    flex-direction: column;
    align-items: center;

    padding: 80px 20px;

    text-align: center;

    & h2 {
        margin: 15px 0 5px;

        color: #29232d;

        font-size: 20px;
    }

    & p {
        color: #8d8692;

        font-size: 13px;
    }
`;

export const DashboardErrorIcon = styled.div.attrs({
    className: "dashboard-error-icon",
})`
    width: 45px;
    height: 45px;

    display: flex;
    align-items: center;
    justify-content: center;

    border-radius: 50%;

    background: #fef2f2;

    color: #dc2626;

    font-size: 20px;
    font-weight: 700;
`;

export const DashboardRetry = styled.button.attrs({
    className: "dashboard-retry",
})`
    margin-top: 18px;

    padding: 9px 16px;

    border: 0;
    border-radius: 8px;

    background: #08060d;
    color: white;

    cursor: pointer;
`;
