import {
    ShoppingBagIcon,
    ChatBubbleLeftRightIcon,
    ShieldCheckIcon,
    MagnifyingGlassIcon,
    BoltIcon,
} from "@heroicons/react/24/outline";

import { Link } from "react-router-dom";

import {
    Home as HomeRoot,
    Hero,
    HeroGrid,
    HeroBadge,
    HeroBadgeDot,
    HeroTitle,
    HeroDescription,
    HeroActions,
    HeroVisual,
    HeroCard,
    HeroCardHeader,
    HeroCardTitle,
    HeroCardStatus,
    HeroProduct,
    HeroProductImage,
    HeroProductInfo,
    HeroProductName,
    HeroProductMeta,
    HeroProductPrice,
    Features,
    SectionHeading,
    SectionLabel,
    SectionTitle,
    SectionDescription,
    FeatureGrid,
    FeatureCard as FeatureCardStyled,
    FeatureIcon,
    HomeCta,
    CtaBox,
    CtaTitle,
    CtaDescription,
} from "./Home.styled";


const Home = () => {
    return (
        <HomeRoot>

            {/* =========================
                Hero
            ========================= */}

            <Hero>

                <HeroGrid>

                    <div className="hero-content">

                        <HeroBadge>
                            <HeroBadgeDot />
                            Modern local marketplace
                        </HeroBadge>

                        <HeroTitle>
                            Buy. Sell.
                            <br />
                            <span>Connect.</span>
                        </HeroTitle>

                        <HeroDescription>
                            Discover great products from local
                            sellers, list your own items, and
                            communicate directly through real-time
                            messaging.
                        </HeroDescription>

                        <HeroActions>

                            <Link
                                to="/items"
                                className="btn btn-primary"
                            >
                                Browse items
                            </Link>

                            <Link
                                to="/signup"
                                className="btn btn-secondary"
                            >
                                Start selling
                            </Link>

                        </HeroActions>

                    </div>


                    {/* Hero marketplace preview */}

                    <HeroVisual>

                        <HeroCard>

                            <HeroCardHeader>

                                <HeroCardTitle>
                                    Latest listings
                                </HeroCardTitle>

                                <HeroCardStatus>
                                    <span />
                                    Live
                                </HeroCardStatus>

                            </HeroCardHeader>


                            {/* Product 1 */}

                            <HeroProduct>

                                <HeroProductImage>
                                    <ShoppingBagIcon />
                                </HeroProductImage>

                                <HeroProductInfo>

                                    <HeroProductName>
                                        Modern Laptop
                                    </HeroProductName>

                                    <HeroProductMeta>
                                        Electronics · New
                                    </HeroProductMeta>

                                </HeroProductInfo>

                                <HeroProductPrice>
                                    ₹45,000
                                </HeroProductPrice>

                            </HeroProduct>


                            {/* Product 2 */}

                            <HeroProduct>

                                <HeroProductImage>
                                    <BoltIcon />
                                </HeroProductImage>

                                <HeroProductInfo>

                                    <HeroProductName>
                                        Gaming Console
                                    </HeroProductName>

                                    <HeroProductMeta>
                                        Electronics · Used
                                    </HeroProductMeta>

                                </HeroProductInfo>

                                <HeroProductPrice>
                                    ₹28,000
                                </HeroProductPrice>

                            </HeroProduct>


                            {/* Product 3 */}

                            <HeroProduct>

                                <HeroProductImage>
                                    <ShoppingBagIcon />
                                </HeroProductImage>

                                <HeroProductInfo>

                                    <HeroProductName>
                                        Office Chair
                                    </HeroProductName>

                                    <HeroProductMeta>
                                        Furniture
                                    </HeroProductMeta>

                                </HeroProductInfo>

                                <HeroProductPrice>
                                    ₹6,500
                                </HeroProductPrice>

                            </HeroProduct>

                        </HeroCard>

                    </HeroVisual>

                </HeroGrid>

            </Hero>


            {/* =========================
                Features
            ========================= */}

            <Features>

                <div className="container">

                    <SectionHeading>

                        <SectionLabel>
                            Everything you need
                        </SectionLabel>

                        <SectionTitle>
                            A simpler way to buy and sell
                        </SectionTitle>

                        <SectionDescription>
                            Everything is designed around making
                            marketplace interactions simple,
                            transparent, and convenient.
                        </SectionDescription>

                    </SectionHeading>


                    <FeatureGrid>

                        <FeatureCard
                            icon={<MagnifyingGlassIcon />}
                            title="Discover products"
                            description="Search and explore listings by category, price, and other useful filters."
                        />

                        <FeatureCard
                            icon={<ChatBubbleLeftRightIcon />}
                            title="Real-time messaging"
                            description="Talk directly with sellers and buyers without leaving the marketplace."
                        />

                        <FeatureCard
                            icon={<ShieldCheckIcon />}
                            title="Secure accounts"
                            description="Authentication and protected APIs keep your marketplace account secure."
                        />

                    </FeatureGrid>

                </div>

            </Features>


            {/* =========================
                CTA
            ========================= */}

            <HomeCta>

                <div className="container">

                    <CtaBox>

                        <div>

                            <CtaTitle>
                                Ready to sell something?
                            </CtaTitle>

                            <CtaDescription>
                                Create your account and publish
                                your first listing in minutes.
                            </CtaDescription>

                        </div>

                        <Link
                            to="/signup"
                            className="btn btn-primary"
                        >
                            Create an account
                        </Link>

                    </CtaBox>

                </div>

            </HomeCta>

        </HomeRoot>
    );
};


/* =========================
   Feature Card
========================= */

const FeatureCard = ({
    icon,
    title,
    description,
}) => {
    return (
        <FeatureCardStyled>

            <FeatureIcon>
                {icon}
            </FeatureIcon>

            <h3>
                {title}
            </h3>

            <p>
                {description}
            </p>

        </FeatureCardStyled>
    );
};


export default Home;
