import styled from "styled-components";
import { Link } from "react-router-dom";

const ItemCardRoot = styled.article.attrs({ className: "item-card" })`
    overflow: hidden;

    background: white;

    border: 1px solid var(--border);
    border-radius: var(--radius-lg);

    transition:
        transform 0.2s ease,
        box-shadow 0.2s ease,
        border-color 0.2s ease;

    &:hover {
        transform: translateY(-4px);

        border-color: #d9dbe1;

        box-shadow: var(--shadow-lg);
    }

    &:hover .item-card-image img {
        transform: scale(1.04);
    }
`;

const ItemCardImageLink = styled(Link).attrs({
    className: "item-card-image-link",
})``;

const ItemCardImage = styled.div.attrs({ className: "item-card-image" })`
    position: relative;

    height: 220px;

    overflow: hidden;

    background: #f1f5f9;

    img {
        width: 100%;
        height: 100%;

        object-fit: cover;

        transition: transform 0.35s ease;
    }

    @media (max-width: 500px) {
        height: 210px;
    }
`;

const ItemCardPlaceholder = styled.div.attrs({
    className: "item-card-placeholder",
})`
    width: 100%;
    height: 100%;

    display: flex;
    align-items: center;
    justify-content: center;

    color: #94a3b8;

    svg {
        width: 34px;
        height: 34px;
    }
`;

const ItemCardStatus = styled.span.attrs({ className: "item-card-status" })`
    position: absolute;
    top: 12px;
    left: 12px;

    padding: 5px 9px;

    color: var(--success);
    background: #f0fdf4;

    border-radius: 999px;

    font-size: 11px;
    font-weight: 700;
`;

const ItemCardStatusSold = styled.span.attrs({
    className: "item-card-status sold",
})`
    position: absolute;
    top: 12px;
    left: 12px;

    padding: 5px 9px;

    color: var(--success);
    background: #f0fdf4;

    border-radius: 999px;

    font-size: 11px;
    font-weight: 700;
`;

const ItemCardBody = styled.div.attrs({ className: "item-card-body" })`
    padding: 18px;
`;

const ItemCardCategory = styled.div.attrs({ className: "item-card-category" })`
    margin-bottom: 6px;

    color: var(--primary);

    font-size: 11px;
    font-weight: 750;

    text-transform: uppercase;
    letter-spacing: 0.6px;
`;

const ItemCardTitle = styled.h3.attrs({ className: "item-card-title" })`
    margin: 0;

    font-size: 17px;
    font-weight: 700;

    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
`;

const ItemCardDescription = styled.p.attrs({
    className: "item-card-description",
})`
    margin-top: 7px;

    color: var(--text-secondary);

    font-size: 13px;
    line-height: 1.5;

    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;

    overflow: hidden;
`;

const ItemCardFooter = styled.div.attrs({ className: "item-card-footer" })`
    display: flex;
    align-items: center;
    justify-content: space-between;

    margin-top: 18px;
`;

const ItemCardPrice = styled.span.attrs({ className: "item-card-price" })`
    font-size: 19px;
    font-weight: 800;
`;


export const ItemCardWatchers = styled.span.attrs({
    className: "item-card-watchers",
})`
    position: absolute;
    top: 12px;
    right: 12px;

    padding: 5px 9px;

    color: #047857;
    background: rgba(240, 253, 244, 0.92);

    border-radius: 999px;

    font-size: 11px;
    font-weight: 700;
`;

export {
    ItemCardRoot,
    ItemCardImageLink,
    ItemCardImage,
    ItemCardPlaceholder,
    ItemCardStatus,
    ItemCardStatusSold,
    ItemCardBody,
    ItemCardCategory,
    ItemCardTitle,
    ItemCardDescription,
    ItemCardFooter,
    ItemCardPrice,
};
