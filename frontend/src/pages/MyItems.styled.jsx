import styled from "styled-components";
import { Link } from "react-router-dom";

// Styling converted from styles/my-items.css (also used by Watchlist.jsx).
// Every component keeps its original class name via .attrs so the
// global stylesheet rules keep targeting them.

export const MyItemsPage = styled.div.attrs({
    className: "my-items-page",
})`
    width: 100%;
    padding: 8px;
`;

export const MyItemsHeader = styled.div.attrs({
    className: "my-items-header",
})`
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 30px;
    margin-bottom: 32px;

    & h1 {
        margin: 0;
        color: #111827;

        font-size: 32px;
        line-height: 1.2;
        font-weight: 700;

        & svg {
            width: 28px;
            height: 28px;

            vertical-align: -4px;
            margin-right: 8px;
        }
    }

    & p {
        margin-top: 8px;

        color: #6b7280;
        font-size: 15px;
    }

    @media (max-width: 700px) {
        align-items: flex-start;
        flex-direction: column;
    }
`;

export const MyItemsEyebrow = styled.span.attrs({
    className: "my-items-eyebrow",
})`
    display: block;
    margin-bottom: 7px;

    color: #6366f1;

    font-size: 13px;
    font-weight: 700;

    text-transform: uppercase;
    letter-spacing: 0.08em;
`;

export const MyItemsCreateButton = styled(Link).attrs({
    className: "my-items-create-button",
})`
    display: inline-flex;
    align-items: center;
    gap: 8px;

    padding: 11px 18px;

    border-radius: 10px;

    background: #111827;
    color: white;

    font-size: 14px;
    font-weight: 600;

    text-decoration: none;

    transition: 0.2s ease;

    &:hover {
        background: #374151;
        transform: translateY(-1px);
    }

    & svg {
        width: 18px;
        height: 18px;
    }

    @media (max-width: 700px) {
        width: 100%;
    }
`;

export const MyItemsStats = styled.div.attrs({
    className: "my-items-stats",
})`
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 16px;

    margin-bottom: 28px;

    @media (max-width: 1100px) {
        grid-template-columns: repeat(2, 1fr);
    }

    @media (max-width: 700px) {
        grid-template-columns: 1fr;
    }
`;

export const MyItemsStatCard = styled.div.attrs({
    className: "my-items-stat-card",
})`
    display: flex;
    align-items: center;
    gap: 14px;

    padding: 20px;

    background: white;

    border: 1px solid #e5e7eb;
    border-radius: 14px;

    box-shadow:
        0 1px 2px rgba(0, 0, 0, 0.03);

    & span {
        display: block;

        margin-bottom: 3px;

        color: #6b7280;

        font-size: 13px;
    }

    & strong {
        display: block;

        color: #111827;

        font-size: 23px;
        line-height: 1.2;
    }
`;

export const MyItemsStatIcon = styled.div.attrs({
    className: "my-items-stat-icon",
})`
    display: flex;
    align-items: center;
    justify-content: center;

    width: 44px;
    height: 44px;

    flex-shrink: 0;

    border-radius: 10px;

    background: #f3f4f6;

    & svg {
        width: 21px;
        height: 21px;

        color: #4f46e5;
    }
`;

export const MyItemsToolbar = styled.div.attrs({
    className: "my-items-toolbar",
})`
    display: flex;
    align-items: center;
    justify-content: space-between;

    gap: 16px;

    margin-bottom: 12px;

    @media (max-width: 700px) {
        align-items: stretch;
        flex-direction: column;
    }
`;

export const MyItemsSearch = styled.div.attrs({
    className: "my-items-search",
})`
    position: relative;

    width: 100%;
    max-width: 420px;

    & svg {
        position: absolute;

        left: 13px;
        top: 50%;

        width: 19px;
        height: 19px;

        color: #9ca3af;

        transform: translateY(-50%);
    }

    & input {
        width: 100%;
        height: 44px;

        box-sizing: border-box;

        padding: 0 15px 0 42px;

        border: 1px solid #e5e7eb;
        border-radius: 10px;

        outline: none;

        background: white;

        color: #111827;
        font-size: 14px;

        transition: 0.2s ease;
    }

    & input:focus {
        border-color: #6366f1;

        box-shadow:
            0 0 0 3px rgba(99, 102, 241, 0.1);
    }

    @media (max-width: 700px) {
        max-width: none;
    }
`;

export const MyItemsFilter = styled.div.attrs({
    className: "my-items-filter",
})`
    position: relative;

    display: flex;
    align-items: center;

    & svg {
        position: absolute;

        left: 12px;

        width: 17px;
        height: 17px;

        color: #6b7280;

        pointer-events: none;
    }

    & select {
        height: 44px;

        padding: 0 36px 0 37px;

        border: 1px solid #e5e7eb;
        border-radius: 10px;

        background: white;

        color: #374151;

        font-size: 14px;

        outline: none;

        cursor: pointer;
    }

    @media (max-width: 700px) {
        & select {
            width: 100%;
        }
    }
`;

export const MyItemsResultCount = styled.div.attrs({
    className: "my-items-result-count",
})`
    margin-bottom: 16px;

    color: #6b7280;

    font-size: 13px;
`;

export const MyItemCard = styled.article.attrs({
    className: "my-item-card",
})`
    overflow: hidden;

    background: white;

    border: 1px solid #e5e7eb;
    border-radius: 14px;

    box-shadow:
        0 1px 2px rgba(0, 0, 0, 0.03);

    transition:
        transform 0.2s ease,
        box-shadow 0.2s ease;

    &:hover {
        transform: translateY(-2px);

        box-shadow:
            0 10px 25px rgba(0, 0, 0, 0.06);
    }
`;

export const MyItemImage = styled.div.attrs({
    className: "my-item-image",
})`
    position: relative;

    display: flex;
    align-items: center;
    justify-content: center;

    height: 190px;

    overflow: hidden;

    background: #f3f4f6;

    & img {
        width: 100%;
        height: 100%;

        object-fit: cover;

        display: block;
    }

    & > svg {
        width: 42px;
        height: 42px;

        color: #9ca3af;
    }
`;

const STATUS_COLORS = {
    active: "#047857",
    sold: "#dc2626",
    pending: "#b45309",
};

export const ItemStatus = styled.span.attrs((p) => ({
    className: `item-status item-status-${p.$status}`,
}))`
    position: absolute;

    top: 12px;
    right: 12px;

    padding: 5px 9px;

    border-radius: 999px;

    background: white;

    font-size: 11px;
    font-weight: 700;

    text-transform: capitalize;

    box-shadow:
        0 2px 6px rgba(0, 0, 0, 0.08);

    color: ${(p) => STATUS_COLORS[p.$status]};
`;

export const MyItemContent = styled.div.attrs({
    className: "my-item-content",
})`
    padding: 17px;

    & h2 {
        margin: 0;

        overflow: hidden;

        color: #111827;

        font-size: 17px;
        line-height: 1.3;
        font-weight: 650;

        white-space: nowrap;
        text-overflow: ellipsis;
    }
`;

export const MyItemDescription = styled.p.attrs({
    className: "my-item-description",
})`
    height: 40px;

    margin-top: 7px;

    overflow: hidden;

    color: #6b7280;

    font-size: 13px;
    line-height: 20px;
`;

export const MyItemPrice = styled.div.attrs({
    className: "my-item-price",
})`
    margin-top: 13px;

    color: #111827;

    font-size: 19px;
    font-weight: 700;
`;

export const MyItemCategory = styled.span.attrs({
    className: "my-item-category",
})`
    display: inline-block;

    margin-top: 9px;

    padding: 4px 8px;

    border-radius: 6px;

    background: #f3f4f6;

    color: #6b7280;

    font-size: 11px;
`;

export const MyItemActions = styled.div.attrs({
    className: "my-item-actions",
})`
    display: flex;

    align-items: center;

    gap: 7px;

    padding: 13px 15px;

    border-top: 1px solid #f0f0f0;

    & a,
    & button {
        display: inline-flex;
        align-items: center;
        justify-content: center;

        gap: 5px;

        min-height: 34px;

        padding: 6px 9px;

        border: none;
        border-radius: 7px;

        font-family: inherit;

        font-size: 12px;
        font-weight: 600;

        text-decoration: none;

        cursor: pointer;

        transition: 0.2s ease;
    }

    & svg {
        width: 15px;
        height: 15px;
    }

    @media (max-width: 700px) {
        flex-wrap: wrap;
    }
`;

export const ItemActionView = styled(Link).attrs({
    className: "item-action-view",
})`
    background: #f3f4f6;
    color: #374151;

    &:hover {
        background: #e5e7eb;
    }
`;

export const ItemActionEdit = styled(Link).attrs({
    className: "item-action-edit",
})`
    background: #eef2ff;
    color: #4f46e5;

    &:hover {
        background: #e0e7ff;
    }
`;

export const ItemActionDelete = styled.button.attrs({
    className: "item-action-delete",
})`
    margin-left: auto;

    background: #fef2f2;
    color: #dc2626;

    &:hover {
        background: #fee2e2;
    }

    &:disabled {
        opacity: 0.5;
        cursor: not-allowed;
    }
`;

export const MyItemsEmpty = styled.div.attrs({
    className: "my-items-empty",
})`
    display: flex;
    flex-direction: column;

    align-items: center;
    justify-content: center;

    min-height: 330px;

    padding: 40px;

    background: white;

    border: 1px dashed #d1d5db;
    border-radius: 14px;

    text-align: center;

    & h2 {
        margin: 0;

        color: #111827;

        font-size: 20px;
    }

    & p {
        margin-top: 7px;

        color: #6b7280;

        font-size: 14px;
    }
`;

export const EmptyIcon = styled.div.attrs({
    className: "empty-icon",
})`
    display: flex;
    align-items: center;
    justify-content: center;

    width: 58px;
    height: 58px;

    margin-bottom: 16px;

    border-radius: 14px;

    background: #f3f4f6;

    & svg {
        width: 28px;
        height: 28px;

        color: #9ca3af;
    }
`;

export const MyItemsEmptyButton = styled(Link).attrs({
    className: "my-items-empty-button",
})`
    display: inline-flex;
    align-items: center;

    gap: 7px;

    margin-top: 20px;

    padding: 10px 15px;

    border-radius: 9px;

    background: #111827;
    color: white;

    font-size: 13px;
    font-weight: 600;

    text-decoration: none;

    & svg {
        width: 17px;
        height: 17px;
    }
`;

export const MyItemsLoading = styled.div.attrs({
    className: "my-items-loading",
})`
    display: flex;
    flex-direction: column;

    align-items: center;
    justify-content: center;

    min-height: 400px;

    color: #6b7280;
`;

export const MyItemsSpinner = styled.div.attrs({
    className: "loading-spinner",
})`
    width: 30px;
    height: 30px;

    margin-bottom: 14px;

    border: 3px solid #e5e7eb;
    border-top-color: #111827;

    border-radius: 50%;

    animation: my-items-spin 0.8s linear infinite;

    @keyframes my-items-spin {
        to {
            transform: rotate(360deg);
        }
    }
`;

export const MyItemsError = styled.div.attrs({
    className: "my-items-error",
})`
    display: flex;
    align-items: center;
    justify-content: space-between;

    gap: 15px;

    margin-bottom: 20px;

    padding: 13px 15px;

    border: 1px solid #fecaca;
    border-radius: 10px;

    background: #fef2f2;

    color: #991b1b;

    font-size: 14px;

    & button {
        padding: 7px 11px;

        border: 1px solid #fecaca;
        border-radius: 7px;

        background: white;

        color: #991b1b;

        cursor: pointer;
    }
`;

/* Watchlist extras */

export const WatchlistCardWrapper = styled.div.attrs({
    className: "watchlist-card-wrapper",
})`
    display: flex;
    flex-direction: column;
`;

export const WatchlistRemoveButton = styled.button.attrs({
    className: "watchlist-remove-button",
})`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;

    margin-top: 12px;
    padding: 10px 16px;

    font-size: 14px;
    font-weight: 600;

    color: #b91c1c;
    background: rgba(239, 68, 68, 0.08);
    border: 1px solid rgba(239, 68, 68, 0.3);
    border-radius: 10px;

    cursor: pointer;
    transition: background 0.15s ease;

    &:hover {
        background: rgba(239, 68, 68, 0.16);
    }

    & svg {
        width: 16px;
        height: 16px;
    }
`;

export const WatchlistBrowseLink = styled(Link).attrs({
    className: "watchlist-browse-link",
})`
    display: inline-flex;
    align-items: center;
    gap: 8px;

    padding: 10px 16px;

    font-size: 14px;
    font-weight: 600;

    color: #111827;
    background: #f3f4f6;
    border-radius: 10px;

    & svg {
        width: 16px;
        height: 16px;
    }
`;
