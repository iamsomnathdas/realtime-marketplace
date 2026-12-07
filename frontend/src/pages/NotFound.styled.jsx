import styled from "styled-components";
import { Link } from "react-router-dom";

export const NotFoundPage = styled.div.attrs({
    className: "not-found-page",
})`
    min-height: 70vh;

    display: flex;
    align-items: center;
    justify-content: center;

    padding: 40px 20px;
`;

export const NotFoundContent = styled.div.attrs({
    className: "not-found-content",
})`
    width: 100%;
    max-width: 600px;

    text-align: center;

    & h1 {
        margin: 0 0 12px;

        font-size: 32px;
        font-weight: 700;

        color: var(--text-h);
    }

    & p {
        max-width: 480px;

        margin: 0 auto;

        color: var(--text);

        font-size: 16px;
        line-height: 1.6;
    }

    @media (max-width: 600px) {
        & h1 {
            font-size: 26px;
        }
    }
`;

export const NotFoundCode = styled.div.attrs({
    className: "not-found-code",
})`
    margin-bottom: 10px;

    font-size: 96px;
    line-height: 1;

    font-weight: 800;

    color: #aa3bff;

    letter-spacing: -4px;

    @media (max-width: 600px) {
        font-size: 72px;
    }
`;

export const NotFoundActions = styled.div.attrs({
    className: "not-found-actions",
})`
    display: flex;

    justify-content: center;

    gap: 12px;

    margin-top: 28px;

    @media (max-width: 600px) {
        flex-direction: column;

        max-width: 240px;

        margin-left: auto;
        margin-right: auto;
    }
`;

export const NotFoundPrimary = styled(Link).attrs({
    className: "not-found-primary",
})`
    display: inline-flex;

    align-items: center;
    justify-content: center;

    min-height: 44px;

    padding: 0 20px;

    border-radius: 8px;

    text-decoration: none;

    font-size: 14px;
    font-weight: 600;

    transition:
        transform 0.2s ease,
        background 0.2s ease;

    background: #aa3bff;
    color: white;

    &:hover {
        background: #962ce8;
        transform: translateY(-1px);
    }
`;

export const NotFoundSecondary = styled(Link).attrs({
    className: "not-found-secondary",
})`
    display: inline-flex;

    align-items: center;
    justify-content: center;

    min-height: 44px;

    padding: 0 20px;

    border-radius: 8px;

    text-decoration: none;

    font-size: 14px;
    font-weight: 600;

    transition:
        transform 0.2s ease,
        background 0.2s ease;

    border: 1px solid var(--border);

    background: var(--bg);

    color: var(--text-h);

    &:hover {
        background: var(--code-bg);
        transform: translateY(-1px);
    }
`;
