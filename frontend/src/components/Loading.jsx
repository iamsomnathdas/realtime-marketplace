import {
    LoadingContainer,
    LoadingSpinner,
    LoadingText,
} from "./Loading.styled";

const Loading = ({ message = "Loading..." }) => {
    return (
        <LoadingContainer>
            <LoadingSpinner />

            <LoadingText>
                {message}
            </LoadingText>
        </LoadingContainer>
    );
};

export default Loading;
