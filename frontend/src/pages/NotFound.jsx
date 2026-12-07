import {
    NotFoundPage,
    NotFoundContent,
    NotFoundCode,
    NotFoundActions,
    NotFoundPrimary,
    NotFoundSecondary,
} from "./NotFound.styled";

const NotFound = () => {
    return (
        <NotFoundPage>

            <NotFoundContent>

                <NotFoundCode>
                    404
                </NotFoundCode>

                <h1>
                    Page not found
                </h1>

                <p>
                    Sorry, the page you're looking for doesn't exist
                    or may have been moved.
                </p>

                <NotFoundActions>

                    <NotFoundPrimary
                        to="/"
                    >
                        Go Home
                    </NotFoundPrimary>

                    <NotFoundSecondary
                        to="/items"
                    >
                        Browse Items
                    </NotFoundSecondary>

                </NotFoundActions>

            </NotFoundContent>

        </NotFoundPage>
    );
};

export default NotFound;
