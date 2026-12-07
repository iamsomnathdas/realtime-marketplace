import { Link } from "react-router-dom";

import {
    Footer as FooterRoot,
    FooterInner,
    FooterBrand,
    FooterDescription,
    FooterTitle,
    FooterLinks,
    FooterBottom,
} from "./Footer.styled";

const Footer = () => {
    return (
        <FooterRoot>

            <FooterInner>

                <div>
                    <FooterBrand>
                        Marketplace
                    </FooterBrand>

                    <FooterDescription>
                        A modern online marketplace where
                        buyers and sellers can connect,
                        discover products, and communicate
                        in real time.
                    </FooterDescription>
                </div>

                <div>
                    <FooterTitle>
                        Marketplace
                    </FooterTitle>

                    <FooterLinks>
                        <Link to="/items">
                            Browse Items
                        </Link>

                        <Link to="/items">
                            Search
                        </Link>
                    </FooterLinks>
                </div>

                <div>
                    <FooterTitle>
                        Account
                    </FooterTitle>

                    <FooterLinks>
                        <Link to="/login">
                            Login
                        </Link>

                        <Link to="/signup">
                            Create Account
                        </Link>
                    </FooterLinks>
                </div>

            </FooterInner>

            <FooterBottom>
                © {new Date().getFullYear()} Online
                Marketplace. All rights reserved.
            </FooterBottom>

        </FooterRoot>
    );
};

export default Footer;
