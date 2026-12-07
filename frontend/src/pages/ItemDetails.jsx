import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
    ArrowLeftIcon,
    ChatBubbleLeftRightIcon,
    HeartIcon,
    ShieldCheckIcon,
    UserCircleIcon,
    PencilSquareIcon,
    TrashIcon,
    EyeIcon,
} from "@heroicons/react/24/outline";

import { getItem, deleteItem, toggleWatchlist } from "../api/items";
import useAuth from "../hooks/useAuth";
import useItemViewers from "../hooks/useItemViewers";

import {
    ItemDetailsPage,
    DetailsBack,
    ItemDetailsLayout,
    ItemDetailsImageCard,
    ItemDetailsImage,
    ItemDetailsNoImage,
    SoldBadge,
    ItemDetailsContent,
    ItemCategory,
    ItemDetailsTitle,
    LiveViewersPill,
    ItemDetailsPrice,
    ItemDescriptionSection,
    SellerCard,
    SellerAvatar,
    SellerInfo,
    SellerLabel,
    ItemDetailsActions,
    ContactSellerButton,
    FavoriteButton,
    EditItemButton,
    DeleteItemButton,
    SafetyCard,
    ItemMeta,
    ItemDetailsState,
    ItemDetailsSpinner,
    DetailsBackButton,
} from "./ItemDetails.styled";



const ItemDetails = () => {

    const { id } = useParams();
    const navigate = useNavigate();

    const { user, authenticated } = useAuth();

    const [item, setItem] = useState(null);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [deleting, setDeleting] = useState(false);
    const [watching, setWatching] = useState(false);
    const [watchingBusy, setWatchingBusy] = useState(false);

    const { viewers } = useItemViewers(id);


    // --------------------------------
    // Load item
    // --------------------------------

    useEffect(() => {

        const loadItem = async () => {

            try {

                setLoading(true);
                setError("");

                const response = await getItem(id);

                setItem(response.data);
                setWatching(Boolean(response.data.is_watching));

            } catch (err) {

                console.error(
                    "ITEM DETAILS ERROR:",
                    err.response?.data || err
                );

                setError(
                    "Unable to load this item."
                );

            } finally {

                setLoading(false);

            }
        };

        loadItem();

    }, [id]);


    // --------------------------------
    // Delete item
    // --------------------------------

    const handleDelete = async () => {

        const confirmed = window.confirm(
            "Are you sure you want to delete this item?"
        );

        if (!confirmed) {
            return;
        }

        try {

            setDeleting(true);

            await deleteItem(id);

            navigate("/dashboard/items");

        } catch (err) {

            console.error(
                "DELETE ITEM ERROR:",
                err.response?.data || err
            );

            alert(
                "Unable to delete this item."
            );

        } finally {

            setDeleting(false);

        }

    };


    const handleToggleWatch = async () => {
        if (!authenticated) {
            navigate("/login");
            return;
        }

        try {
            setWatchingBusy(true);
            const response = await toggleWatchlist(id);
            setWatching(Boolean(response.data.watching));
        } catch (err) {
            console.error(
                "WATCHLIST ERROR:",
                err.response?.data || err
            );
        } finally {
            setWatchingBusy(false);
        }
    };


    // --------------------------------
    // Loading
    // --------------------------------

    if (loading) {

        return (
            <ItemDetailsState>

                <ItemDetailsSpinner />

                <p>
                    Loading item...
                </p>

            </ItemDetailsState>
        );

    }


    // --------------------------------
    // Error
    // --------------------------------

    if (error || !item) {

        return (
            <ItemDetailsState>

                <h2>
                    Item not found
                </h2>

                <p>
                    {error ||
                        "This item may have been removed."}
                </p>

                <DetailsBackButton
                    to="/items"
                >
                    <ArrowLeftIcon />
                    Back to items
                </DetailsBackButton>

            </ItemDetailsState>
        );

    }


    // --------------------------------
    // Ownership
    // --------------------------------

    const isOwner =
        authenticated &&
        user &&
        item.created_by &&
        (
            item.created_by === user.id ||
            item.created_by?.id === user.id
        );


    const getImageUrl = (rawImage) => {
        if (!rawImage) return null;
        if (typeof rawImage !== "string") return null;
        if (
            rawImage.startsWith("http://") ||
            rawImage.startsWith("https://") ||
            rawImage.startsWith("data:")
        ) {
            return rawImage;
        }
        const backendHost = "http://localhost:8000";
        const path = rawImage.startsWith("/") ? rawImage : `/${rawImage}`;
        return `${backendHost}${path}`;
    };

    const imageUrl = getImageUrl(item.image);


    return (
        <ItemDetailsPage>

            {/* Back */}

            <DetailsBack
                to="/items"
            >
                <ArrowLeftIcon />
                Back to marketplace
            </DetailsBack>


            <ItemDetailsLayout>

                {/* --------------------------------
                    IMAGE
                -------------------------------- */}

                <ItemDetailsImageCard>

                    {imageUrl ? (

                        <ItemDetailsImage
                            src={imageUrl}
                            alt={item.name}
                        />

                    ) : (

                        <ItemDetailsNoImage>

                            <span>
                                No image available
                            </span>

                        </ItemDetailsNoImage>

                    )}

                    {item.is_sold && (
                        <SoldBadge>
                            Sold
                        </SoldBadge>
                    )}

                </ItemDetailsImageCard>


                {/* --------------------------------
                    DETAILS
                -------------------------------- */}

                <ItemDetailsContent>

                    {/* Category */}

                    {item.category && (
                        <ItemCategory>
                            {typeof item.category === "object"
                                ? item.category.name
                                : "Marketplace item"}
                        </ItemCategory>
                    )}


                    {/* Title */}

                    <ItemDetailsTitle>
                        {item.name}
                    </ItemDetailsTitle>


                    {/* Live viewers */}

                    {viewers !== null && (
                        <LiveViewersPill>
                            <EyeIcon />
                            {viewers}{" "}
                            {viewers === 1
                                ? "person viewing"
                                : "people viewing"}{" "}
                            now
                        </LiveViewersPill>
                    )}


                    {/* Price */}

                    <ItemDetailsPrice>
                        ₹{Number(item.price).toLocaleString("en-IN")}
                    </ItemDetailsPrice>


                    {/* Description */}

                    <ItemDescriptionSection>

                        <h2>
                            Description
                        </h2>

                        <p>
                            {item.description ||
                                "No description provided by the seller."}
                        </p>

                    </ItemDescriptionSection>


                    {/* Seller */}

                    <SellerCard>

                        <SellerAvatar>

                            <UserCircleIcon />

                        </SellerAvatar>

                        <SellerInfo>

                            <SellerLabel>
                                Listed by
                            </SellerLabel>

                            <strong>
                                {item.created_by_username ||
                                    item.created_by?.username ||
                                    "Seller"}
                            </strong>

                        </SellerInfo>

                    </SellerCard>


                    {/* Actions */}

                    <ItemDetailsActions>

                        {!isOwner && !item.is_sold && (

                            <>

                                <ContactSellerButton
                                    onClick={() =>
                                        navigate(
                                            `/conversations?item=${item.id}`
                                        )
                                    }
                                >

                                    <ChatBubbleLeftRightIcon />

                                    Contact seller

                                </ContactSellerButton>


                                <FavoriteButton
                                    $liked={watching}
                                    onClick={handleToggleWatch}
                                    disabled={watchingBusy}
                                    title={
                                        watching
                                            ? "Remove from watchlist"
                                            : "Add to watchlist"
                                    }
                                >

                                    <HeartIcon />

                                </FavoriteButton>

                            </>

                        )}


                        {isOwner && (

                            <>

                                <EditItemButton
                                    onClick={() =>
                                        navigate(
                                            `/dashboard/items/${item.id}/edit`
                                        )
                                    }
                                >

                                    <PencilSquareIcon />

                                    Edit item

                                </EditItemButton>


                                <DeleteItemButton
                                    onClick={handleDelete}
                                    disabled={deleting}
                                >

                                    <TrashIcon />

                                    {deleting
                                        ? "Deleting..."
                                        : "Delete"}

                                </DeleteItemButton>

                            </>

                        )}

                    </ItemDetailsActions>


                    {/* Safety */}

                    <SafetyCard>

                        <ShieldCheckIcon />

                        <div>

                            <strong>
                                Stay safe
                            </strong>

                            <p>
                                Meet in a public place and
                                never share sensitive
                                account information.
                            </p>

                        </div>

                    </SafetyCard>

                </ItemDetailsContent>

            </ItemDetailsLayout>


            {/* Item metadata */}

            <ItemMeta>

                <div>

                    <span>
                        Listed
                    </span>

                    <strong>
                        {new Date(
                            item.created_at
                        ).toLocaleDateString(
                            "en-IN",
                            {
                                day: "numeric",
                                month: "short",
                                year: "numeric",
                            }
                        )}
                    </strong>

                </div>

                <div>

                    <span>
                        Status
                    </span>

                    <strong>
                        {item.is_sold
                            ? "Sold"
                            : "Available"}
                    </strong>

                </div>

                <div>

                    <span>
                        Watching
                    </span>

                    <strong>
                        {item.watcher_count ?? 0}
                    </strong>

                </div>

            </ItemMeta>

        </ItemDetailsPage>
    );
};

export default ItemDetails;
