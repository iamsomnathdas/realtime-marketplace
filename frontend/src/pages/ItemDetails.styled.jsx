import styled, { css } from "styled-components";
import { Link } from "react-router-dom";

export const ItemDetailsPage = styled.div.attrs({
    className: "item-details-page",
})`
    width: 100%;
    max-width: 1150px;

    margin: 0 auto;

    padding: 32px 24px 70px;

    box-sizing: border-box;

    @media (max-width: 800px) {
        padding: 24px 16px 50px;
    }
`;

export const DetailsBack = styled(Link).attrs({
    className: "details-back",
})`
    display: inline-flex;

    align-items: center;

    gap: 7px;

    margin-bottom: 24px;

    color: #6b7280;

    font-size: 14px;
    font-weight: 600;

    text-decoration: none;

    &:hover {
        color: #111827;
    }

    & svg {
        width: 17px;
        height: 17px;
    }
`;

export const ItemDetailsLayout = styled.div.attrs({
    className: "item-details-layout",
})`
    display: grid;

    grid-template-columns:
        minmax(0, 1.05fr)
        minmax(0, 0.95fr);

    gap: 48px;

    align-items: start;

    @media (max-width: 800px) {
        grid-template-columns: 1fr;

        gap: 28px;
    }
`;

export const ItemDetailsImageCard = styled.div.attrs({
    className: "item-details-image-card",
})`
    position: relative;

    overflow: hidden;

    min-height: 500px;

    display: flex;

    align-items: center;
    justify-content: center;

    border: 1px solid #e5e7eb;

    border-radius: 20px;

    background: #f9fafb;

    @media (max-width: 800px) {
        min-height: 350px;
    }
`;

export const ItemDetailsImage = styled.img.attrs({
    className: "item-details-image",
})`
    display: block;

    width: 100%;
    height: 500px;

    object-fit: contain;

    @media (max-width: 800px) {
        height: 350px;
    }
`;

export const ItemDetailsNoImage = styled.div.attrs({
    className: "item-details-no-image",
})`
    display: flex;

    align-items: center;
    justify-content: center;

    width: 100%;
    height: 500px;

    color: #9ca3af;

    font-size: 14px;
`;

export const SoldBadge = styled.div.attrs({
    className: "sold-badge",
})`
    position: absolute;

    top: 18px;
    left: 18px;

    padding: 7px 13px;

    border-radius: 999px;

    background: #111827;

    color: #ffffff;

    font-size: 12px;
    font-weight: 700;
`;

export const ItemDetailsContent = styled.div.attrs({
    className: "item-details-content",
})`
    padding-top: 8px;
`;

export const ItemCategory = styled.div.attrs({
    className: "item-category",
})`
    display: inline-flex;

    padding: 6px 10px;

    margin-bottom: 14px;

    border-radius: 999px;

    background: #f3e8ff;

    color: #7c3aed;

    font-size: 12px;

    font-weight: 700;
`;

export const ItemDetailsTitle = styled.h1.attrs({
    className: "item-details-title",
})`
    margin: 0;

    color: #111827;

    font-size: 38px;
    line-height: 1.15;

    font-weight: 750;

    letter-spacing: -0.8px;

    @media (max-width: 800px) {
        font-size: 30px;
    }
`;

export const LiveViewersPill = styled.div.attrs({
    className: "live-viewers-pill",
})`
    display: inline-flex;
    align-items: center;
    gap: 8px;

    margin-top: 12px;
    padding: 6px 14px;

    font-size: 13px;
    font-weight: 600;

    color: #047857;
    background: rgba(16, 185, 129, 0.12);
    border: 1px solid rgba(16, 185, 129, 0.35);
    border-radius: 999px;

    animation: live-pill-in 0.25s ease-out;

    & svg {
        width: 16px;
        height: 16px;
    }

    @keyframes live-pill-in {
        from {
            opacity: 0;
            transform: translateY(-4px);
        }

        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;

export const ItemDetailsPrice = styled.div.attrs({
    className: "item-details-price",
})`
    margin-top: 16px;

    color: #111827;

    font-size: 30px;

    font-weight: 750;
`;

export const ItemDescriptionSection = styled.div.attrs({
    className: "item-description-section",
})`
    margin-top: 32px;

    padding-top: 28px;

    border-top: 1px solid #e5e7eb;

    & h2 {
        margin: 0 0 10px;

        color: #111827;

        font-size: 17px;

        font-weight: 700;
    }

    & p {
        margin: 0;

        color: #6b7280;

        font-size: 15px;

        line-height: 1.7;

        white-space: pre-line;
    }
`;

export const SellerCard = styled.div.attrs({
    className: "seller-card",
})`
    display: flex;

    align-items: center;

    gap: 13px;

    margin-top: 28px;

    padding: 16px;

    border: 1px solid #e5e7eb;

    border-radius: 14px;

    background: #ffffff;
`;

export const SellerAvatar = styled.div.attrs({
    className: "seller-avatar",
})`
    width: 42px;
    height: 42px;

    display: flex;

    align-items: center;
    justify-content: center;

    border-radius: 50%;

    background: #f3f4f6;

    & svg {
        width: 24px;
        height: 24px;

        color: #6b7280;
    }
`;

export const SellerInfo = styled.div.attrs({
    className: "seller-info",
})`
    display: flex;

    flex-direction: column;

    gap: 2px;

    & strong {
        color: #111827;

        font-size: 14px;
    }
`;

export const SellerLabel = styled.span.attrs({
    className: "seller-label",
})`
    color: #9ca3af;

    font-size: 12px;
`;

export const ItemDetailsActions = styled.div.attrs({
    className: "item-details-actions",
})`
    display: flex;

    align-items: center;

    gap: 10px;

    margin-top: 22px;

    @media (max-width: 500px) {
        flex-wrap: wrap;
    }
`;

export const ContactSellerButton = styled.button.attrs({
    className: "contact-seller-button",
})`
    height: 46px;

    display: inline-flex;

    align-items: center;
    justify-content: center;

    gap: 8px;

    border-radius: 10px;

    font-family: inherit;

    font-size: 14px;

    font-weight: 600;

    cursor: pointer;

    flex: 1;

    border: none;

    background: #111827;

    color: #ffffff;

    &:hover {
        background: #1f2937;
    }

    & svg {
        width: 18px;
        height: 18px;
    }

    @media (max-width: 500px) {
        width: 100%;
        flex-basis: 100%;
    }
`;

export const FavoriteButton = styled.button.attrs({
    className: "favorite-button",
})`
    height: 46px;

    display: inline-flex;

    align-items: center;
    justify-content: center;

    gap: 8px;

    border-radius: 10px;

    font-family: inherit;

    font-size: 14px;

    font-weight: 600;

    cursor: pointer;

    width: 46px;

    flex-shrink: 0;

    border: 1px solid #e5e7eb;

    background: #ffffff;

    color: #6b7280;

    &:hover {
        border-color: #fca5a5;

        background: #fef2f2;

        color: #ef4444;
    }

    ${(p) =>
        p.$liked &&
        css`
            border-color: #fca5a5;

            background: #fef2f2;

            color: #ef4444;
        `}

    & svg {
        width: 18px;
        height: 18px;
    }
`;

export const EditItemButton = styled.button.attrs({
    className: "edit-item-button",
})`
    height: 46px;

    display: inline-flex;

    align-items: center;
    justify-content: center;

    gap: 8px;

    border-radius: 10px;

    font-family: inherit;

    font-size: 14px;

    font-weight: 600;

    cursor: pointer;

    flex: 1;

    border: none;

    background: #111827;

    color: #ffffff;

    & svg {
        width: 18px;
        height: 18px;
    }

    @media (max-width: 500px) {
        width: 100%;
        flex-basis: 100%;
    }
`;

export const DeleteItemButton = styled.button.attrs({
    className: "delete-item-button",
})`
    height: 46px;

    display: inline-flex;

    align-items: center;
    justify-content: center;

    gap: 8px;

    border-radius: 10px;

    font-family: inherit;

    font-size: 14px;

    font-weight: 600;

    cursor: pointer;

    padding: 0 16px;

    border: 1px solid #fecaca;

    background: #fef2f2;

    color: #dc2626;

    &:hover {
        background: #fee2e2;
    }

    & svg {
        width: 18px;
        height: 18px;
    }
`;

export const SafetyCard = styled.div.attrs({
    className: "safety-card",
})`
    display: flex;

    gap: 12px;

    margin-top: 20px;

    padding: 16px;

    border-radius: 12px;

    background: #f9fafb;

    & > svg {
        width: 21px;
        height: 21px;

        flex-shrink: 0;

        color: #16a34a;
    }

    & strong {
        display: block;

        margin-bottom: 3px;

        color: #111827;

        font-size: 13px;
    }

    & p {
        margin: 0;

        color: #6b7280;

        font-size: 12px;

        line-height: 1.5;
    }
`;

export const ItemMeta = styled.div.attrs({
    className: "item-meta",
})`
    display: flex;

    gap: 60px;

    margin-top: 35px;

    padding-top: 22px;

    border-top: 1px solid #e5e7eb;

    & div {
        display: flex;

        flex-direction: column;

        gap: 4px;
    }

    & span {
        color: #9ca3af;

        font-size: 12px;
    }

    & strong {
        color: #374151;

        font-size: 14px;
    }

    @media (max-width: 500px) {
        gap: 30px;
    }
`;

export const ItemDetailsState = styled.div.attrs({
    className: "item-details-state",
})`
    min-height: 500px;

    display: flex;

    flex-direction: column;

    align-items: center;
    justify-content: center;

    gap: 12px;

    text-align: center;

    & h2 {
        margin: 0;

        color: #111827;
    }

    & p {
        margin: 0;

        color: #6b7280;
    }
`;

export const ItemDetailsSpinner = styled.div.attrs({
    className: "item-details-spinner",
})`
    width: 28px;
    height: 28px;

    border: 3px solid #e5e7eb;

    border-top-color: #7c3aed;

    border-radius: 50%;

    animation: item-spin 0.8s linear infinite;

    @keyframes item-spin {
        to {
            transform: rotate(360deg);
        }
    }
`;

export const DetailsBackButton = styled(Link).attrs({
    className: "details-back-button",
})`
    display: inline-flex;

    align-items: center;

    gap: 7px;

    margin-top: 8px;

    padding: 10px 15px;

    border-radius: 9px;

    background: #111827;

    color: #ffffff;

    text-decoration: none;

    font-size: 14px;
    font-weight: 600;

    & svg {
        width: 17px;
        height: 17px;
    }
`;
