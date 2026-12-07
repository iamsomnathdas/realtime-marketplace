import styled from "styled-components";

// One styled component per CSS class in styles/search.css used by Search.jsx.
// Every component keeps its original class name via .attrs because the global
// theme rules in styles/GlobalStyle.jsx and descendant selectors target them.

export const SearchPage = styled.div.attrs({
    className: "search-page",
})`
    width: 100%;
    max-width: 1126px;
    margin: 0 auto;
    padding: 48px 32px 80px;
    box-sizing: border-box;

    @media (max-width: 640px) {
        padding: 32px 18px 60px;
    }
`;

export const SearchState = styled.div.attrs({
    className: "search-state",
})`
    max-width: 600px;
    margin: 80px auto;
    padding: 40px;
    text-align: center;

    & h2 {
        margin-bottom: 8px;
        color: #111827;
    }

    & p {
        color: #6b7280;
    }
`;

export const SearchHeader = styled.section.attrs({
    className: "search-header",
})`
    margin-bottom: 32px;

    & h1 {
        margin: 0;
        font-size: 42px;
        line-height: 1.1;
        color: #111827;
    }

    & p {
        margin-top: 10px;
        color: #6b7280;
        font-size: 16px;
    }

    @media (max-width: 640px) {
        & h1 {
            font-size: 32px;
        }
    }
`;

export const SearchEyebrow = styled.span.attrs({
    className: "search-eyebrow",
})`
    display: inline-block;
    margin-bottom: 10px;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 1.5px;
    color: #7c3aed;
`;

export const SearchControls = styled.section.attrs({
    className: "search-controls",
})`
    margin-bottom: 20px;
`;

export const SearchInputWrapper = styled.div.attrs({
    className: "search-input-wrapper",
})`
    position: relative;
    width: 100%;

    & > svg {
        position: absolute;
        left: 16px;
        top: 50%;
        transform: translateY(-50%);
        width: 21px;
        height: 21px;
        color: #9ca3af;
        pointer-events: none;
    }

    & input {
        width: 100%;
        height: 54px;
        box-sizing: border-box;
        padding: 0 48px;
        border: 1px solid #e5e7eb;
        border-radius: 12px;
        background: #fff;
        color: #111827;
        font-size: 15px;
        outline: none;
        transition: border-color 0.2s, box-shadow 0.2s;
    }

    & input:focus {
        border-color: #8b5cf6;
        box-shadow: 0 0 0 3px rgba(139, 92, 246, 0.1);
    }
`;

export const SearchClear = styled.button.attrs({
    className: "search-clear",
})`
    position: absolute;
    right: 12px;
    top: 50%;
    transform: translateY(-50%);
    width: 32px;
    height: 32px;
    border: 0;
    background: transparent;
    cursor: pointer;

    & svg {
        width: 18px;
        height: 18px;
        color: #6b7280;
    }
`;

export const FilterBar = styled.section.attrs({
    className: "filter-bar",
})`
    display: flex;
    align-items: end;
    flex-wrap: wrap;
    gap: 16px;
    padding: 18px;
    margin-bottom: 28px;
    border: 1px solid #e5e7eb;
    border-radius: 14px;
    background: #fafafa;

    @media (max-width: 640px) {
        align-items: stretch;
        flex-direction: column;
    }
`;

export const FilterTitle = styled.div.attrs({
    className: "filter-title",
})`
    display: flex;
    align-items: center;
    gap: 7px;
    height: 40px;
    margin-right: 4px;
    font-size: 14px;
    font-weight: 600;
    color: #374151;

    & svg {
        width: 18px;
        height: 18px;
    }

    @media (max-width: 640px) {
        height: auto;
        margin-bottom: 2px;
    }
`;

export const FilterField = styled.div.attrs({
    className: "filter-field",
})`
    display: flex;
    flex-direction: column;
    gap: 6px;

    & label {
        font-size: 12px;
        font-weight: 600;
        color: #6b7280;
    }

    & input,
    & select {
        height: 40px;
        min-width: 150px;
        box-sizing: border-box;
        padding: 0 12px;
        border: 1px solid #dfe1e6;
        border-radius: 8px;
        background: #fff;
        color: #374151;
        outline: none;
        font-size: 13px;
    }

    & input:focus,
    & select:focus {
        border-color: #8b5cf6;
    }

    @media (max-width: 640px) {
        & input,
        & select {
            width: 100%;
        }
    }
`;

export const ClearFilters = styled.button.attrs({
    className: "clear-filters",
})`
    display: flex;
    align-items: center;
    gap: 5px;
    height: 40px;
    padding: 0 12px;
    border: 0;
    border-radius: 8px;
    background: #f3f4f6;
    color: #4b5563;
    cursor: pointer;
    font-size: 13px;

    & svg {
        width: 16px;
        height: 16px;
    }

    @media (max-width: 640px) {
        justify-content: center;
    }
`;

export const ResultsHeader = styled.div.attrs({
    className: "results-header",
})`
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 18px;
    color: #6b7280;
    font-size: 14px;

    & strong {
        color: #111827;
    }
`;

export const SearchResults = styled.div.attrs({
    className: "search-results",
})`
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 24px;

    @media (max-width: 900px) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    @media (max-width: 640px) {
        grid-template-columns: 1fr;
    }
`;

export const SearchEmpty = styled.div.attrs({
    className: "search-empty",
})`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-height: 320px;
    padding: 40px;
    text-align: center;
    border: 1px dashed #d1d5db;
    border-radius: 16px;

    & h2 {
        margin: 0;
        font-size: 20px;
        color: #111827;
    }

    & p {
        margin: 8px 0 20px;
        color: #6b7280;
    }
`;

export const SearchEmptyIcon = styled.div.attrs({
    className: "search-empty-icon",
})`
    display: flex;
    align-items: center;
    justify-content: center;
    width: 56px;
    height: 56px;
    margin-bottom: 16px;
    border-radius: 50%;
    background: #f3f4f6;

    & svg {
        width: 26px;
        height: 26px;
        color: #9ca3af;
    }
`;

export const ClearEmptyButton = styled.button.attrs({
    className: "clear-empty-button",
})`
    padding: 10px 16px;
    border: 0;
    border-radius: 8px;
    background: #111827;
    color: #fff;
    cursor: pointer;
`;
