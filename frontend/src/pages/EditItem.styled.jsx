import styled from "styled-components";

// =====================================================================
// EditItem styled components
// =====================================================================
// Each styled component keeps its original class name via `.attrs`
// because the global stylesheet (GlobalStyle.jsx) contains
// global stylesheet rules keep targeting them.

export const EditItemPage = styled.div.attrs({
    className: "edit-item-page",
})`
    width: 100%;
    max-width: 1000px;
    margin: 0 auto;
    padding: 32px 24px 70px;
    box-sizing: border-box;

    @media (max-width: 700px) {
        padding: 24px 16px 50px;
    }
`;

export const EditItemHeader = styled.div.attrs({
    className: "edit-item-header",
})`
    margin-bottom: 28px;

    & h1 {
        margin: 0;

        color: #111827;

        font-size: 36px;
        line-height: 1.15;
        font-weight: 750;
    }

    & p {
        margin-top: 10px;

        color: #6b7280;

        font-size: 15px;
    }

    @media (max-width: 700px) {
        & h1 {
            font-size: 29px;
        }
    }
`;

export const EditBackButton = styled.button.attrs({
    className: "edit-back-button",
})`
    display: inline-flex;
    align-items: center;
    gap: 7px;

    margin-bottom: 24px;

    padding: 0;

    border: none;
    background: transparent;

    color: #6b7280;

    font-family: inherit;
    font-size: 14px;
    font-weight: 600;

    cursor: pointer;

    &:hover {
        color: #111827;
    }

    & svg {
        width: 17px;
        height: 17px;
    }
`;

export const EditItemLabel = styled.div.attrs({
    className: "edit-item-label",
})`
    margin-bottom: 8px;

    color: #7c3aed;

    font-size: 12px;
    font-weight: 700;

    letter-spacing: 1.5px;
`;

export const EditItemForm = styled.form.attrs({
    className: "edit-item-form",
})`
    display: flex;
    flex-direction: column;
    gap: 22px;
`;

export const EditFormCard = styled.section.attrs({
    className: "edit-form-card",
})`
    padding: 32px;

    border: 1px solid #e5e7eb;
    border-radius: 18px;

    background: #ffffff;

    box-shadow:
        0 8px 25px rgba(0, 0, 0, 0.04);

    @media (max-width: 700px) {
        padding: 22px;
    }
`;

export const EditCardHeader = styled.div.attrs({
    className: "edit-card-header",
})`
    margin-bottom: 24px;

    & h2 {
        margin: 0;

        color: #111827;

        font-size: 21px;
        font-weight: 700;
    }

    & p {
        margin-top: 6px;

        color: #6b7280;

        font-size: 14px;
    }
`;

export const EditFormGroup = styled.div.attrs({
    className: "edit-form-group",
})`
    display: flex;
    flex-direction: column;

    gap: 8px;

    margin-bottom: 20px;

    &:last-child {
        margin-bottom: 0;
    }

    & label {
        color: #111827;

        font-size: 14px;
        font-weight: 600;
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

        color: #111827;

        font-family: inherit;
        font-size: 14px;

        outline: none;

        transition:
            border-color 0.2s ease,
            box-shadow 0.2s ease;
    }

    & textarea {
        resize: vertical;
        min-height: 140px;
    }

    & input:focus,
    & textarea:focus,
    & select:focus {
        border-color: #7c3aed;

        box-shadow:
            0 0 0 3px rgba(124, 58, 237, 0.1);
    }
`;

export const EditFormGrid = styled.div.attrs({
    className: "edit-form-grid",
})`
    display: grid;

    grid-template-columns:
        repeat(2, minmax(0, 1fr));

    gap: 22px;

    @media (max-width: 700px) {
        grid-template-columns: 1fr;
        gap: 0;
    }
`;

export const EditPriceInput = styled.div.attrs({
    className: "edit-price-input",
})`
    position: relative;

    & span {
        position: absolute;

        left: 14px;
        top: 50%;

        transform: translateY(-50%);

        color: #374151;

        font-weight: 600;

        pointer-events: none;
    }

    & input {
        padding-left: 40px;
    }
`;

export const EditImagePreview = styled.div.attrs({
    className: "edit-image-preview",
})`
    position: relative;

    overflow: hidden;

    border: 1px solid #e5e7eb;
    border-radius: 16px;

    background: #f9fafb;

    & img {
        display: block;

        width: 100%;
        height: 360px;

        object-fit: contain;
    }
`;

export const EditCurrentImage = styled.div.attrs({
    className: "edit-current-image",
})`
    position: relative;

    overflow: hidden;

    border: 1px solid #e5e7eb;
    border-radius: 16px;

    background: #f9fafb;

    & img {
        display: block;

        width: 100%;
        height: 360px;

        object-fit: contain;
    }
`;

export const ReplaceImageButton = styled.label.attrs({
    className: "replace-image-button",
})`
    position: absolute;

    right: 15px;
    bottom: 15px;

    padding: 10px 15px;

    border-radius: 9px;

    background: #111827;

    color: #ffffff;

    font-size: 13px;
    font-weight: 600;

    cursor: pointer;
`;

export const EditRemoveImage = styled.button.attrs({
    className: "edit-remove-image",
})`
    position: absolute;

    right: 15px;
    bottom: 15px;

    display: inline-flex;
    align-items: center;
    gap: 6px;

    padding: 10px 15px;

    border: none;
    border-radius: 9px;

    background: rgba(17, 24, 39, 0.92);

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

export const EditImageUpload = styled.label.attrs({
    className: "edit-image-upload",
})`
    min-height: 230px;

    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;

    gap: 8px;

    border: 2px dashed #dfe3e8;
    border-radius: 16px;

    background: #fafafa;

    cursor: pointer;

    &:hover {
        border-color: #7c3aed;
        background: #faf5ff;
    }

    & svg {
        width: 38px;
        height: 38px;

        color: #7c3aed;

        margin-bottom: 8px;
    }

    & strong {
        color: #111827;

        font-size: 15px;
    }

    & span {
        color: #6b7280;

        font-size: 13px;
    }
`;

export const EditMessageError = styled.div.attrs({
    className: "edit-message edit-error",
})`
    margin-bottom: 20px;

    padding: 13px 16px;

    border-radius: 10px;

    font-size: 14px;

    white-space: pre-line;

    border: 1px solid #fecaca;

    background: #fef2f2;

    color: #b91c1c;
`;

export const EditMessageSuccess = styled.div.attrs({
    className: "edit-message edit-success",
})`
    margin-bottom: 20px;

    padding: 13px 16px;

    border-radius: 10px;

    font-size: 14px;

    white-space: pre-line;

    border: 1px solid #bbf7d0;

    background: #f0fdf4;

    color: #15803d;
`;

export const EditItemActions = styled.div.attrs({
    className: "edit-item-actions",
})`
    display: flex;

    align-items: center;
    justify-content: flex-end;

    gap: 12px;

    @media (max-width: 700px) {
        flex-direction: column-reverse;
    }
`;

export const EditCancelButton = styled.button.attrs({
    className: "edit-cancel-button",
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

export const SaveItemButton = styled.button.attrs({
    className: "save-item-button",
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

    &:hover {
        background: #1f2937;
    }

    &:disabled {
        background: #9ca3af;

        cursor: not-allowed;
    }

    & svg {
        width: 18px;
        height: 18px;
    }

    @media (max-width: 700px) {
        width: 100%;
    }
`;

export const EditItemState = styled.div.attrs({
    className: "edit-item-state",
})`
    min-height: 500px;

    display: flex;
    flex-direction: column;

    align-items: center;
    justify-content: center;

    gap: 12px;

    color: #6b7280;
`;

export const EditItemSpinner = styled.div.attrs({
    className: "edit-item-spinner",
})`
    width: 28px;
    height: 28px;

    border: 3px solid #e5e7eb;
    border-top-color: #7c3aed;

    border-radius: 50%;

    animation: edit-spin 0.8s linear infinite;

    @keyframes edit-spin {
        to {
            transform: rotate(360deg);
        }
    }
`;
