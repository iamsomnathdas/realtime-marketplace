import { Link, useNavigate } from "react-router-dom";

import {
    ShoppingBagIcon,
    MagnifyingGlassIcon,
    ChatBubbleLeftRightIcon,
    UserCircleIcon,
} from "@heroicons/react/24/outline";

import useAuth from "../hooks/useAuth";

import {
    NavbarHeader,
    NavbarInner,
    NavbarBrand,
    NavbarLogo,
    NavbarLinks,
    NavbarNavLink,
    NavbarIconLink,
    NavbarActions,
} from "./Navbar.styled";


const Navbar = () => {
    const { authenticated, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await logout();
        } finally {
            navigate("/", { replace: true });
        }
    };

    return (
        <NavbarHeader>

            <NavbarInner>

                {/* Logo */}
                <NavbarBrand
                    to="/"
                >
                    <NavbarLogo>
                        <ShoppingBagIcon />
                    </NavbarLogo>

                    <span>
                        Marketplace
                    </span>
                </NavbarBrand>


                {/* Navigation */}
                <NavbarLinks>

                    <NavbarNavLink to="/">
                        Home
                    </NavbarNavLink>

                    <NavbarNavLink to="/items">
                        Browse
                    </NavbarNavLink>

                    {authenticated && (
                        <>
                            <NavbarNavLink to="/dashboard">
                                Dashboard
                            </NavbarNavLink>

                            <NavbarNavLink to="/conversations">
                                Messages
                            </NavbarNavLink>
                        </>
                    )}

                </NavbarLinks>


                {/* Right Actions */}
                <NavbarActions>

                    {!authenticated ? (

                        <>
                            <Link
                                to="/login"
                                className="btn btn-secondary"
                            >
                                Login
                            </Link>

                            <Link
                                to="/signup"
                                className="btn btn-primary"
                            >
                                Sign up
                            </Link>
                        </>

                    ) : (

                        <>
                            {/* Search */}
                            <NavbarIconLink
                                to="/items"
                                title="Search"
                            >
                                <MagnifyingGlassIcon
                                    style={{
                                        width: 19,
                                        height: 19,
                                    }}
                                />
                            </NavbarIconLink>


                            {/* Messages */}
                            <NavbarIconLink
                                to="/conversations"
                                title="Messages"
                            >
                                <ChatBubbleLeftRightIcon
                                    style={{
                                        width: 19,
                                        height: 19,
                                    }}
                                />
                            </NavbarIconLink>


                            {/* Profile */}
                            <NavbarIconLink
                                to="/profile"
                                title="Profile"
                            >
                                <UserCircleIcon
                                    style={{
                                        width: 21,
                                        height: 21,
                                    }}
                                />
                            </NavbarIconLink>


                            {/* Logout */}
                            <button
                                type="button"
                                className="btn btn-secondary"
                                onClick={handleLogout}
                            >
                                Logout
                            </button>
                        </>

                    )}

                </NavbarActions>

            </NavbarInner>

        </NavbarHeader>
    );
};

export default Navbar;
