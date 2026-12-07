import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

import {
    PlusIcon,
    MagnifyingGlassIcon,
    PencilSquareIcon,
    TrashIcon,
    EyeIcon,
    CubeIcon,
    CheckCircleIcon,
    ClockIcon,
    XCircleIcon,
    FunnelIcon,
} from "@heroicons/react/24/outline";

import { getMyItems, deleteItem } from "../api/dashboard";

import {
    MyItemsPage,
    MyItemsHeader,
    MyItemsEyebrow,
    MyItemsCreateButton,
    MyItemsStats,
    MyItemsStatCard,
    MyItemsStatIcon,
    MyItemsToolbar,
    MyItemsSearch,
    MyItemsFilter,
    MyItemsResultCount,
    MyItemCard,
    MyItemImage,
    ItemStatus,
    MyItemContent,
    MyItemDescription,
    MyItemPrice,
    MyItemCategory,
    MyItemActions,
    ItemActionView,
    ItemActionEdit,
    ItemActionDelete,
    MyItemsEmpty,
    EmptyIcon,
    MyItemsEmptyButton,
    MyItemsLoading,
    MyItemsSpinner,
    MyItemsError,
} from "./MyItems.styled";


const MyItems = () => {
    const [items, setItems] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("all");

    const [deletingId, setDeletingId] = useState(null);

    // --------------------------------
    // Load items
    // --------------------------------

    const loadItems = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await getMyItems();

            /*
             * Depending on your Django API,
             * response.data may be:
             *
             * [
             *   {...},
             *   {...}
             * ]
             *
             * OR:
             *
             * {
             *   results: [...]
             * }
             */

            const data = response.data;

            if (Array.isArray(data)) {
                setItems(data);
            } else if (Array.isArray(data.results)) {
                setItems(data.results);
            } else {
                setItems([]);
            }

        } catch (err) {
            console.error("Failed to load items:", err);

            setError(
                err?.response?.data?.detail ||
                "Unable to load your items."
            );

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadItems();
    }, []);

    // --------------------------------
    // Delete item
    // --------------------------------

    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this item?"
        );

        if (!confirmed) return;

        try {
            setDeletingId(id);

            await deleteItem(id);

            setItems((previous) =>
                previous.filter((item) => item.id !== id)
            );

        } catch (err) {
            console.error("Delete error:", err);

            alert(
                err?.response?.data?.detail ||
                "Unable to delete this item."
            );

        } finally {
            setDeletingId(null);
        }
    };

    // --------------------------------
    // Filter items
    // --------------------------------

    const filteredItems = useMemo(() => {
        return items.filter((item) => {

            const title =
                item.title ||
                item.name ||
                "";

            const matchesSearch =
                title
                    .toLowerCase()
                    .includes(search.toLowerCase());

            if (status === "all") {
                return matchesSearch;
            }

            const itemStatus =
                item.status ||
                "active";

            return (
                matchesSearch &&
                itemStatus.toLowerCase() ===
                    status.toLowerCase()
            );
        });
    }, [items, search, status]);

    // --------------------------------
    // Statistics
    // --------------------------------

    const totalItems = items.length;

    const activeItems = items.filter(
        (item) =>
            !item.status ||
            item.status === "active"
    ).length;

    const soldItems = items.filter(
        (item) =>
            item.status === "sold"
    ).length;

    const pendingItems = items.filter(
        (item) =>
            item.status === "pending"
    ).length;

    // --------------------------------
    // Loading
    // --------------------------------

    if (loading) {
        return (
            <MyItemsPage>

                <MyItemsLoading>

                    <MyItemsSpinner />

                    <p>
                        Loading your items...
                    </p>

                </MyItemsLoading>

            </MyItemsPage>
        );
    }

    return (
        <MyItemsPage>

            {/* =========================
                HEADER
            ========================= */}

            <MyItemsHeader>

                <div>

                    <MyItemsEyebrow>
                        Marketplace
                    </MyItemsEyebrow>

                    <h1>
                        My Items
                    </h1>

                    <p>
                        Manage the products you've listed
                        on the marketplace.
                    </p>

                </div>

                <MyItemsCreateButton
                    to="/dashboard/items/create"
                >
                    <PlusIcon />

                    Add Item
                </MyItemsCreateButton>

            </MyItemsHeader>

            {/* =========================
                ERROR
            ========================= */}

            {error && (
                <MyItemsError>
                    {error}

                    <button onClick={loadItems}>
                        Try again
                    </button>
                </MyItemsError>
            )}

            {/* =========================
                STATISTICS
            ========================= */}

            <MyItemsStats>

                <StatCard
                    icon={<CubeIcon />}
                    label="Total Items"
                    value={totalItems}
                />

                <StatCard
                    icon={<CheckCircleIcon />}
                    label="Active"
                    value={activeItems}
                />

                <StatCard
                    icon={<ClockIcon />}
                    label="Pending"
                    value={pendingItems}
                />

                <StatCard
                    icon={<XCircleIcon />}
                    label="Sold"
                    value={soldItems}
                />

            </MyItemsStats>

            {/* =========================
                TOOLBAR
            ========================= */}

            <MyItemsToolbar>

                <MyItemsSearch>

                    <MagnifyingGlassIcon />

                    <input
                        type="text"
                        placeholder="Search your items..."
                        value={search}
                        onChange={(e) =>
                            setSearch(e.target.value)
                        }
                    />

                </MyItemsSearch>

                <MyItemsFilter>

                    <FunnelIcon />

                    <select
                        value={status}
                        onChange={(e) =>
                            setStatus(e.target.value)
                        }
                    >
                        <option value="all">
                            All Items
                        </option>

                        <option value="active">
                            Active
                        </option>

                        <option value="pending">
                            Pending
                        </option>

                        <option value="sold">
                            Sold
                        </option>

                    </select>

                </MyItemsFilter>

            </MyItemsToolbar>

            {/* =========================
                RESULT COUNT
            ========================= */}

            <MyItemsResultCount>

                {filteredItems.length}{" "}
                {filteredItems.length === 1
                    ? "item"
                    : "items"}

            </MyItemsResultCount>

            {/* =========================
                ITEMS
            ========================= */}

            {filteredItems.length === 0 ? (

                <MyItemsEmpty>

                    <EmptyIcon>
                        <CubeIcon />
                    </EmptyIcon>

                    <h2>
                        No items found
                    </h2>

                    <p>
                        {search
                            ? "Try changing your search."
                            : "You haven't listed any items yet."}
                    </p>

                    {!search && (
                        <MyItemsEmptyButton
                            to="/dashboard/items/create"
                        >
                            <PlusIcon />
                            Create your first item
                        </MyItemsEmptyButton>
                    )}

                </MyItemsEmpty>

            ) : (

                <div className="items-grid">

                    {filteredItems.map((item) => (
                        <ItemCard
                            key={item.id}
                            item={item}
                            onDelete={handleDelete}
                            deletingId={deletingId}
                        />
                    ))}

                </div>

            )}

        </MyItemsPage>
    );
};


// =====================================
// STAT CARD
// =====================================

const StatCard = ({
    icon,
    label,
    value,
}) => {
    return (
        <MyItemsStatCard>

            <MyItemsStatIcon>
                {icon}
            </MyItemsStatIcon>

            <div>
                <span>
                    {label}
                </span>

                <strong>
                    {value}
                </strong>
            </div>

        </MyItemsStatCard>
    );
};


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

// =====================================
// ITEM CARD
// =====================================

const ItemCard = ({
    item,
    onDelete,
    deletingId,
}) => {

    const title =
        item.name ||
        item.title ||
        "Untitled Item";

    const description =
        item.description ||
        "No description available.";

    const price =
        item.price !== undefined &&
        item.price !== null
            ? `₹${Number(item.price).toLocaleString("en-IN")}`
            : "Price unavailable";

    const rawImage =
        item.image ||
        item.image_url ||
        item.thumbnail ||
        null;

    const image = getImageUrl(rawImage);

    // Your Django model uses is_sold, not status
    const itemStatus = item.is_sold
        ? "sold"
        : "active";

    // Category can be category_name or an object
    const category =
        item.category_name ||
        (
            typeof item.category === "object"
                ? item.category?.name
                : item.category
        ) ||
        "Uncategorized";

    return (
        <MyItemCard>

            {/* =========================
                IMAGE
            ========================= */}

            <Link
                to={`/items/${item.id}`}
                className="my-item-image-link"
            >

                <MyItemImage>

                    {image ? (
                        <img
                            src={image}
                            alt={title}
                            onError={(e) => {
                                console.error(
                                    "Failed to load image:",
                                    image
                                );

                                e.currentTarget.style.display =
                                    "none";
                            }}
                        />
                    ) : (
                        <div className="my-item-image-placeholder">
                            <CubeIcon />
                        </div>
                    )}

                    <ItemStatus $status={itemStatus}>
                        {item.is_sold
                            ? "Sold"
                            : "Available"}
                    </ItemStatus>

                </MyItemImage>

            </Link>


            {/* =========================
                CONTENT
            ========================= */}

            <MyItemContent>

                <MyItemCategory>
                    {category}
                </MyItemCategory>

                <h2>
                    {title}
                </h2>

                <MyItemDescription>
                    {description}
                </MyItemDescription>

                <MyItemPrice>
                    {price}
                </MyItemPrice>

            </MyItemContent>


            {/* =========================
                ACTIONS
            ========================= */}

            <MyItemActions>

                <ItemActionView
                    to={`/items/${item.id}`}
                >
                    <EyeIcon />
                    View
                </ItemActionView>


                <ItemActionEdit
                    to={`/dashboard/items/${item.id}/edit`}
                >
                    <PencilSquareIcon />
                    Edit
                </ItemActionEdit>


                <ItemActionDelete
                    type="button"
                    onClick={() =>
                        onDelete(item.id)
                    }
                    disabled={
                        deletingId === item.id
                    }
                >
                    <TrashIcon />

                    {deletingId === item.id
                        ? "Deleting..."
                        : "Delete"}
                </ItemActionDelete>

            </MyItemActions>

        </MyItemCard>
    );
};

export default MyItems;
