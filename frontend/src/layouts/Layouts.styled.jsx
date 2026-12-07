import styled from "styled-components";

export const DashboardShell = styled.div.attrs({ className: "dashboard-layout" })`
    min-height: 100vh;
    background: var(--bg);
`;

export const DashboardBody = styled.div.attrs({ className: "dashboard-layout-body" })`
    display: flex;
    min-height: calc(100vh - 64px);

    @media (max-width: 768px) {
        display: block;
    }
`;

export const DashboardMain = styled.main.attrs({ className: "dashboard-main" })`
    flex: 1;
    min-width: 0;

    padding: 32px 40px;

    box-sizing: border-box;
    overflow-x: hidden;

    @media (max-width: 1024px) {
        padding: 24px;
    }

    @media (max-width: 768px) {
        padding: 20px 16px;
    }
`;
