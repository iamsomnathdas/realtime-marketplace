import styled from "styled-components";

/*
 * Styled components for CreateItem.jsx, converted 1:1 from
 * src/styles/create-item.css. Every component keeps its original class
 * global stylesheet rules keep targeting them.
 */

export const CreateItemPage = styled.div.attrs({
  className: "create-item-page",
})`
    width: 100%;
    max-width: 1000px;
    margin: 0 auto;
    padding: 32px 24px 60px;

    @media (max-width: 700px) {
        padding: 24px 16px 40px;
    }
`;

export const CreateItemHeader = styled.div.attrs({
  className: "create-item-header",
})`
    margin-bottom: 28px;

    & h1 {
        margin: 0;

        font-size: 36px;
        line-height: 1.15;
        font-weight: 700;

        color: #111827;

        @media (max-width: 700px) {
            font-size: 28px;
        }
    }

    & p {
        margin-top: 10px;

        color: #6b7280;
    }
`;

export const PageLabel = styled.div.attrs({ className: "page-label" })`
    margin-bottom: 8px;

    font-size: 12px;
    font-weight: 700;
    letter-spacing: 1.5px;

    color: #7c3aed;
`;

export const CreateItemForm = styled.form.attrs({
  className: "create-item-form",
})`
    display: flex;
    flex-direction: column;
    gap: 22px;
`;

export const FormCard = styled.section.attrs({ className: "form-card" })`
    padding: 32px;

    background: #ffffff;

    border: 1px solid #e5e7eb;
    border-radius: 18px;

    box-shadow:
        0 8px 25px rgba(0, 0, 0, 0.04);

    @media (max-width: 700px) {
        padding: 22px;
    }
`;

export const FormCardHeader = styled.div.attrs({
  className: "form-card-header",
})`
    margin-bottom: 24px;

    & h2 {
        margin: 0;

        font-size: 21px;
        font-weight: 700;

        color: #111827;
    }

    & p {
        margin-top: 6px;

        font-size: 14px;

        color: #6b7280;
    }
`;

export const FormGroup = styled.div.attrs({ className: "form-group" })`
    display: flex;
    flex-direction: column;

    gap: 8px;

    margin-bottom: 20px;

    &:last-child {
        margin-bottom: 0;
    }

    & label {
        font-size: 14px;
        font-weight: 600;

        color: #111827;
    }

    & input,
    & textarea,
    & select {
        width: 100%;

        box-sizing: border-box;

        padding: 13px 14px;

        border: 1px solid #dfe3e8;
        border-radius: 10px;

        background: #ffffff;

        font-family: inherit;
        font-size: 14px;

        color: #111827;

        outline: none;

        transition:
            border-color 0.2s ease,
            box-shadow 0.2s ease;
    }

    & textarea {
        resize: vertical;
        min-height: 130px;
    }

    & input:focus,
    & textarea:focus,
    & select:focus {
        border-color: #7c3aed;

        box-shadow:
            0 0 0 3px rgba(124, 58, 237, 0.1);
    }
`;

export const FormGrid = styled.div.attrs({ className: "form-grid" })`
    display: grid;

    grid-template-columns:
        repeat(2, minmax(0, 1fr));

    gap: 22px;

    @media (max-width: 700px) {
        grid-template-columns: 1fr;
        gap: 0;
    }
`;

export const PriceInput = styled.div.attrs({ className: "price-input" })`
    position: relative;

    & span {
        position: absolute;

        left: 14px;
        top: 50%;

        transform: translateY(-50%);

        font-size: 16px;
        font-weight: 600;

        color: #374151;

        pointer-events: none;
    }

    & input {
        padding-left: 40px;
    }
`;

export const ImageUpload = styled.label.attrs({ className: "image-upload" })`
    min-height: 250px;

    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;

    gap: 8px;

    border: 2px dashed #dfe3e8;
    border-radius: 16px;

    background: #fafafa;

    cursor: pointer;

    transition:
        border-color 0.2s ease,
        background 0.2s ease;

    &:hover {
        border-color: #7c3aed;
        background: #faf5ff;
    }

    & svg {
        width: 38px;
        height: 38px;

        margin-bottom: 8px;

        color: #7c3aed;
    }

    & strong {
        font-size: 15px;
        color: #111827;
    }

    & span {
        font-size: 13px;
        color: #6b7280;
    }
`;

export const ImagePreview = styled.div.attrs({ className: "image-preview" })`
    position: relative;

    overflow: hidden;

    border-radius: 14px;

    border: 1px solid #e5e7eb;

    & img {
        display: block;

        width: 100%;
        max-height: 420px;

        object-fit: contain;

        background: #f9fafb;
    }
`;

export const RemoveImage = styled.button.attrs({ className: "remove-image" })`
    position: absolute;

    right: 14px;
    bottom: 14px;

    display: flex;
    align-items: center;
    gap: 6px;

    padding: 9px 13px;

    border: none;
    border-radius: 8px;

    background: rgba(17, 24, 39, 0.9);
    color: #ffffff;

    font-family: inherit;
    font-size: 13px;
    font-weight: 600;

    cursor: pointer;

    & svg {
        width: 16px;
        height: 16px;
    }
`;

export const FormMessage = styled.div.attrs({ className: "form-message" })`
    margin-bottom: 20px;

    padding: 13px 16px;

    border-radius: 10px;

    font-size: 14px;

    white-space: pre-line;
`;

export const ErrorMessage = styled(FormMessage).attrs({
  className: "error-message",
})`
    border: 1px solid #fecaca;

    background: #fef2f2;

    color: #b91c1c;
`;

export const SuccessMessage = styled(FormMessage).attrs({
  className: "success-message",
})`
    border: 1px solid #bbf7d0;

    background: #f0fdf4;

    color: #15803d;
`;

export const CreateItemActions = styled.div.attrs({
  className: "create-item-actions",
})`
    display: flex;
    justify-content: flex-end;
    align-items: center;

    gap: 12px;

    padding-top: 4px;

    @media (max-width: 700px) {
        flex-direction: column-reverse;
    }
`;

export const CancelButton = styled.button.attrs({
  className: "cancel-button",
})`
    min-height: 46px;

    padding: 0 20px;

    border-radius: 10px;

    font-family: inherit;

    font-size: 14px;
    font-weight: 600;

    cursor: pointer;

    border: 1px solid #dfe3e8;

    background: #ffffff;

    color: #111827;

    &:hover {
        background: #f9fafb;
    }

    @media (max-width: 700px) {
        width: 100%;
    }
`;

export const CreateButton = styled.button.attrs({
  className: "create-button",
})`
    min-height: 46px;

    padding: 0 20px;

    border-radius: 10px;

    font-family: inherit;

    font-size: 14px;
    font-weight: 600;

    cursor: pointer;

    display: inline-flex;

    align-items: center;
    justify-content: center;

    gap: 8px;

    min-width: 145px;

    border: none;

    background: #111827;

    color: #ffffff;

    transition:
        transform 0.2s ease,
        background 0.2s ease;

    &:hover {
        background: #1f2937;

        transform: translateY(-1px);
    }

    &:disabled {
        background: #9ca3af;

        cursor: not-allowed;

        transform: none;
    }

    & svg {
        width: 18px;
        height: 18px;
    }

    @media (max-width: 700px) {
        width: 100%;
    }
`;
