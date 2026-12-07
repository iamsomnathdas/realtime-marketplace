import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
    ChatBubbleLeftRightIcon,
    EnvelopeIcon,
    EyeIcon,
    HeartIcon,
    CurrencyRupeeIcon,
    PlusIcon,
    ArrowRightIcon,
    CubeIcon,
    UserCircleIcon,
} from "@heroicons/react/24/outline";

import { getDashboard } from "../api/dashboard";
import Loading from "../components/Loading";

import {
    DashboardPage,
    DashboardHeader,
    DashboardEyebrow,
    DashboardAddButton,
    DashboardStats,
    StatCard as StatCardStyled,
    StatCardTop,
    StatIcon,
    StatBadge,
    StatValue,
    StatLabel,
    StatDescription,
    DashboardContent,
    DashboardBottom,
    DashboardPanel,
    PanelHeader,
    PanelLabel,
    PanelLink,
    ConversationList,
    ConversationRow as ConversationRowStyled,
    ConversationAvatar,
    ConversationInfo,
    ConversationTop,
    UnreadBadge,
    ConversationArrow,
    RecentItems,
    RecentItem as RecentItemStyled,
    RecentItemImage,
    RecentItemInfo,
    RecentItemPrice,
    ProfileSummary,
    ProfileAvatar,
    ProfileDetails,
    ProfileActions,
    DashboardEmpty,
    EmptyIcon,
    EmptyAction,
    DashboardError,
    DashboardErrorIcon,
    DashboardRetry,
} from "./Dashboard.styled";


const Dashboard = () => {
    const [dashboard, setDashboard] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const loadDashboard = async () => {
        try {
            setLoading(true);

            const response = await getDashboard();

            setDashboard(response.data);
        } catch (err) {
            console.error(err);

            setError(
                err?.response?.data?.detail ||
                "Unable to load dashboard."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadDashboard();
    }, []);

    if (loading) {
        return <Loading />;
    }

    if (error) {
        return (
            <DashboardError>
                <DashboardErrorIcon>
                    !
                </DashboardErrorIcon>

                <h2>
                    Something went wrong
                </h2>

                <p>
                    {error}
                </p>

                <DashboardRetry
                    onClick={loadDashboard}
                >
                    Try again
                </DashboardRetry>
            </DashboardError>
        );
    }

    /*
     * These defaults make the UI work even if your
     * backend currently returns only part of the data.
     */
    const stats = dashboard?.stats || dashboard || {};

    const conversations =
        dashboard?.recent_conversations || [];

    const items =
        dashboard?.recent_items ||
        dashboard?.recently_added_items ||
        [];

    const profile =
        dashboard?.profile ||
        dashboard?.user ||
        null;

    return (
        <DashboardPage>

            {/* --------------------------------
                Header
            -------------------------------- */}

            <DashboardHeader>

                <div>
                    <DashboardEyebrow>
                        <span />
                        Overview
                    </DashboardEyebrow>

                    <h1>
                        Welcome back
                        {profile?.username
                            ? `, ${profile.username}`
                            : ""}
                    </h1>

                    <p>
                        Here's what's happening with your
                        marketplace activity.
                    </p>
                </div>

                <DashboardAddButton
                    to="/dashboard/items/create"
                >
                    <PlusIcon />
                    Add item
                </DashboardAddButton>

            </DashboardHeader>

            {/* --------------------------------
                Statistics
            -------------------------------- */}

            <DashboardStats>

                <StatCard
                    icon={<ChatBubbleLeftRightIcon />}
                    label="Conversations"
                    value={
                        stats.total_conversations ??
                        stats.conversations_count ??
                        0
                    }
                    description="Total conversations"
                />

                <StatCard
                    icon={<EnvelopeIcon />}
                    label="Unread messages"
                    value={
                        stats.total_unread_messages ??
                        stats.unread_messages ??
                        0
                    }
                    description="Waiting for your reply"
                    accent
                />

                <StatCard
                    icon={<EyeIcon />}
                    label="Item views"
                    value={
                        stats.item_views ??
                        stats.number_of_item_views ??
                        0
                    }
                    description="Views on your listings"
                />

                <StatCard
                    icon={<HeartIcon />}
                    label="Favorites"
                    value={
                        stats.favorite_count ??
                        stats.wishlist_count ??
                        0
                    }
                    description="Items in your wishlist"
                />

                <StatCard
                    icon={<CurrencyRupeeIcon />}
                    label="Sales value"
                    value={`₹${Number(
                        stats.total_sales_value ?? 0
                    ).toLocaleString("en-IN")}`}
                    description="Total completed sales"
                    wide
                />

            </DashboardStats>

            {/* --------------------------------
                Main Grid
            -------------------------------- */}

            <DashboardContent>

                {/* Recent Conversations */}

                <DashboardPanel>

                    <PanelHeader>

                        <div>
                            <PanelLabel>
                                Messages
                            </PanelLabel>

                            <h2>
                                Recent conversations
                            </h2>
                        </div>

                        <PanelLink
                            to="/conversations"
                        >
                            View all
                            <ArrowRightIcon />
                        </PanelLink>

                    </PanelHeader>

                    <ConversationList>

                        {conversations.length > 0 ? (
                            conversations.map(
                                (conversation) => (
                                    <ConversationRow
                                        key={conversation.id}
                                        conversation={
                                            conversation
                                        }
                                    />
                                )
                            )
                        ) : (
                            <EmptyState
                                icon={
                                    <ChatBubbleLeftRightIcon />
                                }
                                title="No conversations yet"
                                description="Your recent conversations will appear here."
                                action={
                                    <Link to="/items">
                                        Browse items
                                    </Link>
                                }
                            />
                        )}

                    </ConversationList>

                </DashboardPanel>

                {/* Recently Added */}

                <DashboardPanel>

                    <PanelHeader>

                        <div>
                            <PanelLabel>
                                Inventory
                            </PanelLabel>

                            <h2>
                                Recently added
                            </h2>
                        </div>

                        <PanelLink
                            to="/dashboard/items"
                        >
                            View all
                            <ArrowRightIcon />
                        </PanelLink>

                    </PanelHeader>

                    <RecentItems>

                        {items.length > 0 ? (
                            items.map((item) => (
                                <RecentItem
                                    key={item.id}
                                    item={item}
                                />
                            ))
                        ) : (
                            <EmptyState
                                icon={<CubeIcon />}
                                title="No items yet"
                                description="Add your first item to start selling."
                                action={
                                    <Link to="/dashboard/items/create">
                                        Add item
                                    </Link>
                                }
                            />
                        )}

                    </RecentItems>

                </DashboardPanel>

            </DashboardContent>

            {/* --------------------------------
                Bottom Grid
            -------------------------------- */}

            <DashboardBottom>

                {/* Profile */}

                <DashboardPanel className="profile-panel">

                    <PanelHeader>

                        <div>
                            <PanelLabel>
                                Account
                            </PanelLabel>

                            <h2>
                                Profile
                            </h2>
                        </div>

                        <PanelLink
                            to="/profile"
                        >
                            Edit
                            <ArrowRightIcon />
                        </PanelLink>

                    </PanelHeader>

                    <ProfileSummary>

                        <ProfileAvatar>
                            {profile?.username
                                ?.charAt(0)
                                ?.toUpperCase() || (
                                    <UserCircleIcon />
                                )}
                        </ProfileAvatar>

                        <ProfileDetails>

                            <h3>
                                {profile?.username ||
                                    "Marketplace User"}
                            </h3>

                            <p>
                                {profile?.email ||
                                    "Manage your profile information"}
                            </p>

                        </ProfileDetails>

                    </ProfileSummary>

                    <ProfileActions>

                        <Link to="/profile">
                            View profile
                        </Link>

                        <Link to="/dashboard/items/create">
                            Create listing
                        </Link>

                    </ProfileActions>

                </DashboardPanel>

            </DashboardBottom>

        </DashboardPage>
    );
};


/* ============================================
   STAT CARD
============================================ */

const StatCardInner = ({
    icon,
    label,
    value,
    description,
    accent = false,
    wide = false,
}) => {
    return (
        <StatCardStyled
            $accent={accent}
            $wide={wide}
        >

            <StatCardTop>

                <StatIcon $accent={accent}>
                    {icon}
                </StatIcon>

                {accent && (
                    <StatBadge>
                        New
                    </StatBadge>
                )}

            </StatCardTop>

            <StatValue>
                {value}
            </StatValue>

            <StatLabel>
                {label}
            </StatLabel>

            <StatDescription>
                {description}
            </StatDescription>

        </StatCardStyled>
    );
};

const StatCard = StatCardInner;


/* ============================================
   CONVERSATION ROW
============================================ */

const ConversationRowInner = ({
    conversation,
}) => {
    const item =
        conversation.item;

    const participants =
        conversation.participants || [];

    const name =
        participants.length > 0
            ? participants[0]
            : "Marketplace user";

    const unread =
        conversation.unread_count ||
        conversation.unread_messages ||
        0;

    return (
        <ConversationRowStyled
            to={`/conversations/${conversation.id}`}
        >

            <ConversationAvatar>
                {String(name)
                    .charAt(0)
                    .toUpperCase()}
            </ConversationAvatar>

            <ConversationInfo>

                <ConversationTop>

                    <strong>
                        {name}
                    </strong>

                    {unread > 0 && (
                        <UnreadBadge>
                            {unread}
                        </UnreadBadge>
                    )}

                </ConversationTop>

                <p>
                    {conversation.last_message ||
                        conversation.last_message_content ||
                        item?.name ||
                        "Open conversation"}
                </p>

            </ConversationInfo>

            <ConversationArrow />

        </ConversationRowStyled>
    );
};

const ConversationRow = ConversationRowInner;


/* ============================================
   RECENT ITEM
============================================ */

const RecentItemInner = ({ item }) => {

    const getImageUrl = (image) => {

        if (!image) {
            return null;
        }

        // Already a complete URL
        if (
            image.startsWith("http://") ||
            image.startsWith("https://")
        ) {
            return image;
        }

        // Backend URL
        return `http://127.0.0.1:8000${image.startsWith("/") ? image : `/${image}`
            }`;
    };

    const imageUrl = getImageUrl(item.image);

    return (
        <RecentItemStyled
            to={`/items/${item.id}`}
        >

            <RecentItemImage>

                {imageUrl ? (
                    <img
                        src={imageUrl}
                        alt={item.name || "Item"}
                        onError={(e) => {
                            console.error(
                                "IMAGE FAILED:",
                                imageUrl
                            );

                            e.currentTarget.style.display =
                                "none";
                        }}
                    />
                ) : (
                    <CubeIcon />
                )}

            </RecentItemImage>

            <RecentItemInfo>

                <h3>
                    {item.name ||
                        item.title ||
                        "Untitled item"}
                </h3>

                <span>
                    {item.category_name ||
                        item.category?.name ||
                        item.category ||
                        "Uncategorized"}
                </span>

            </RecentItemInfo>

            <RecentItemPrice>

                ₹
                {Number(
                    item.price || 0
                ).toLocaleString("en-IN")}

            </RecentItemPrice>

        </RecentItemStyled>
    );
};

const RecentItem = RecentItemInner;



/* ============================================
   EMPTY STATE
============================================ */

const EmptyState = ({
    icon,
    title,
    description,
    action,
}) => {
    return (
        <DashboardEmpty>

            <EmptyIcon>
                {icon}
            </EmptyIcon>

            <h3>
                {title}
            </h3>

            <p>
                {description}
            </p>

            {action && (
                <EmptyAction>
                    {action}
                </EmptyAction>
            )}

        </DashboardEmpty>
    );
};

export default Dashboard;
