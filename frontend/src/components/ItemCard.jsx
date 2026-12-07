import {
    ShoppingBagIcon,
} from "@heroicons/react/24/outline";

import { Link } from "react-router-dom";

import {
    ItemCardRoot,
    ItemCardImageLink,
    ItemCardImage,
    ItemCardPlaceholder,
    ItemCardStatus,
    ItemCardStatusSold,
    ItemCardBody,
    ItemCardCategory,
    ItemCardTitle,
    ItemCardDescription,
    ItemCardFooter,
    ItemCardPrice,
    ItemCardWatchers,
} from "./ItemCard.styled";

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

const ItemCard = ({ item }) => {
    const rawImage =
        item.image ||
        item.image_url ||
        item.thumbnail ||
        null;

    const image = getImageUrl(rawImage);

    return (
        <ItemCardRoot>

            {/* Image */}
            <ItemCardImageLink
                to={`/items/${item.id}`}
            >

                <ItemCardImage>

                    {image ? (
                        <img
                            src={image}
                            alt={item.name || "Item"}
                            onError={(e) => {
                                e.currentTarget.style.display = "none";
                            }}
                        />
                    ) : (
                        <ItemCardPlaceholder>
                            <ShoppingBagIcon />
                        </ItemCardPlaceholder>
                    )}

                    {!item.is_sold && (
                        <ItemCardStatus>
                            Available
                        </ItemCardStatus>
                    )}

                    {item.is_sold && (
                        <ItemCardStatusSold>
                            Sold
                        </ItemCardStatusSold>
                    )}

                    {Number(item.watcher_count) > 0 && (
                        <ItemCardWatchers>
                            👁 {item.watcher_count}
                        </ItemCardWatchers>
                    )}

                </ItemCardImage>

            </ItemCardImageLink>


            {/* Item information */}
            <ItemCardBody>

                {/* Category */}
                {item.category_name && (
                    <ItemCardCategory>
                        {item.category_name}
                    </ItemCardCategory>
                )}


                {/* Name */}
                <Link
                    to={`/items/${item.id}`}
                >

                    <ItemCardTitle>
                        {item.name || "Untitled Item"}
                    </ItemCardTitle>

                </Link>


                {/* Description */}
                {item.description && (
                    <ItemCardDescription>
                        {item.description}
                    </ItemCardDescription>
                )}


                {/* Footer */}
                <ItemCardFooter>

                    <ItemCardPrice>
                        ₹
                        {Number(
                            item.price || 0
                        ).toLocaleString("en-IN")}
                    </ItemCardPrice>

                </ItemCardFooter>

            </ItemCardBody>

        </ItemCardRoot>
    );
};


export default ItemCard;
