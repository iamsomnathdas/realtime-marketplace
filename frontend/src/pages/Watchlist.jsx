import { useEffect, useState } from "react";

import {
    HeartIcon,
    ArrowLeftIcon,
} from "@heroicons/react/24/outline";

import { getWatchlist, toggleWatchlist } from "../api/items";
import ItemCard from "../components/ItemCard";

import {
    MyItemsPage,
    MyItemsHeader,
    MyItemsError,
    MyItemsEmpty,
    MyItemsEmptyButton,
    MyItemsLoading,
    EmptyIcon,
    WatchlistCardWrapper,
    WatchlistRemoveButton,
    WatchlistBrowseLink,
} from "./MyItems.styled";


const Watchlist = () => {

    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // --------------------------------
    // Load watchlist
    // --------------------------------

    useEffect(() => {

        const loadWatchlist = async () => {

            try {

                setLoading(true);
                setError("");

                const response = await getWatchlist();

                setItems(
                    Array.isArray(response.data)
                        ? response.data
                        : response.data.results || []
                );

            } catch (err) {

                console.error(
                    "WATCHLIST ERROR:",
                    err.response?.data || err
                );

                setError(
                    "Unable to load your watchlist."
                );

            } finally {

                setLoading(false);

            }

        };

        loadWatchlist();

    }, []);


    // --------------------------------
    // Unwatch an item
    // --------------------------------

    const handleUnwatch = async (id) => {

        try {

            await toggleWatchlist(id);

            setItems(
                (current) =>
                    current.filter(
                        (item) => item.id !== id
                    )
            );

        } catch (err) {

            console.error(
                "UNWATCH ERROR:",
                err.response?.data || err
            );

        }

    };


    // --------------------------------
    // Loading
    // --------------------------------

    if (loading) {

        return (
            <MyItemsPage>

                <MyItemsLoading>
                    Loading watchlist...
                </MyItemsLoading>

            </MyItemsPage>
        );

    }


    return (
        <MyItemsPage>

            {/* Header */}

            <MyItemsHeader>

                <div>

                    <h1>
                        <HeartIcon />
                        Watchlist
                    </h1>

                    <p>
                        {items.length === 0
                            ? "Items you watch will appear here."
                            : `You are watching ${items.length} ${
                                  items.length === 1 ? "item" : "items"
                              }.`}
                    </p>

                </div>

                <WatchlistBrowseLink
                    to="/items"
                >
                    <ArrowLeftIcon />
                    Browse marketplace
                </WatchlistBrowseLink>

            </MyItemsHeader>


            {/* Error */}

            {error && (
                <MyItemsError>
                    {error}
                </MyItemsError>
            )}


            {/* Empty state */}

            {items.length === 0 && !error && (
                <MyItemsEmpty>

                    <EmptyIcon>
                        <HeartIcon />
                    </EmptyIcon>

                    <h2>
                        Nothing watched yet
                    </h2>

                    <p>
                        Tap the heart on any item to keep
                        an eye on it.
                    </p>

                    <MyItemsEmptyButton
                        to="/items"
                    >
                        Explore items
                    </MyItemsEmptyButton>

                </MyItemsEmpty>
            )}


            {/* Grid */}

            {items.length > 0 && (
                <div className="items-grid">

                    {items.map((item) => (
                        <WatchlistCard
                            key={item.id}
                            item={item}
                            onUnwatch={handleUnwatch}
                        />
                    ))}

                </div>
            )}

        </MyItemsPage>
    );

};


const WatchlistCard = ({ item, onUnwatch }) => {

    return (
        <WatchlistCardWrapper>

            <ItemCard item={item} />

            <WatchlistRemoveButton
                onClick={() => onUnwatch(item.id)}
                title="Remove from watchlist"
            >
                <HeartIcon />
                Remove
            </WatchlistRemoveButton>

        </WatchlistCardWrapper>
    );

};


export default Watchlist;
