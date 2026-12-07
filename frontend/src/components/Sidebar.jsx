import {
    HomeIcon,
    ShoppingBagIcon,
    PlusCircleIcon,
    ChatBubbleLeftRightIcon,
    UserCircleIcon,
    HeartIcon,
} from "@heroicons/react/24/outline";

import {
    Sidebar as SidebarContainer,
    SidebarHeader,
    SidebarTitle,
    SidebarSubtitle,
    SidebarNav,
    SidebarLink,
    SidebarIcon,
    SidebarLinkText,
} from "./Sidebar.styled";


const Sidebar = () => {
    const navigation = [
        {
            name: "Overview",
            path: "/dashboard",
            icon: HomeIcon,
            end: true,
        },
        {
            name: "My Items",
            path: "/dashboard/items",
            icon: ShoppingBagIcon,
        },
        {
            name: "Watchlist",
            path: "/dashboard/watchlist",
            icon: HeartIcon,
        },
        {
            name: "Add Item",
            path: "/dashboard/items/create",
            icon: PlusCircleIcon,
        },
        {
            name: "Conversations",
            path: "/conversations",
            icon: ChatBubbleLeftRightIcon,
        },
        {
            name: "Profile",
            path: "/profile",
            icon: UserCircleIcon,
        },
    ];

    return (
        <SidebarContainer>

            {/* Sidebar Header */}
            <SidebarHeader>
                <SidebarTitle>
                    Dashboard
                </SidebarTitle>

                <SidebarSubtitle>
                    Manage your marketplace
                </SidebarSubtitle>
            </SidebarHeader>

            {/* Navigation */}
            <SidebarNav>

                {navigation.map((item) => {
                    const Icon = item.icon;

                    return (
                        <SidebarLink
                            key={item.path}
                            to={item.path}
                            end={item.end}
                        >
                            <SidebarIcon as={Icon} />

                            <SidebarLinkText>
                                {item.name}
                            </SidebarLinkText>
                        </SidebarLink>
                    );
                })}

            </SidebarNav>

        </SidebarContainer>
    );
};

export default Sidebar;
