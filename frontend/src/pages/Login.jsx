import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
    ArrowRightIcon,
    LockClosedIcon,
    UserIcon,
} from "@heroicons/react/24/outline";

import useAuth from "../hooks/useAuth";

import {
    AuthPage,
    AuthContainer,
    AuthBrand,
    AuthBrandBadge,
    AuthBrandFeatures,
    AuthBrandFeature,
    AuthFeatureDot,
    AuthCard,
    AuthCardHeader,
    AuthError,
    AuthForm,
    FormGroup,
    FormLabelRow,
    InputWrapper,
    InputIcon,
    AuthSubmit,
    AuthSpinner,
    AuthFooter,
} from "./Auth.styled";

const Login = () => {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [form, setForm] = useState({
        username: "",
        password: "",
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");

        if (!form.username.trim() || !form.password) {
            setError("Please enter your username and password.");
            return;
        }

        try {
            setLoading(true);

            await login(form);

            navigate("/dashboard", {
                replace: true,
            });
        } catch (err) {
            console.error("Login error:", err);

            if (err.response?.data) {
                const data = err.response.data;

                if (data.detail) {
                    setError(data.detail);
                } else if (data.message) {
                    setError(data.message);
                } else {
                    setError("Invalid username or password.");
                }
            } else {
                setError(
                    "Unable to connect to the server. Please try again."
                );
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthPage>

            <AuthContainer>

                {/* =========================
                    Left / Branding
                ========================= */}

                <AuthBrand>

                    <AuthBrandBadge>
                        Marketplace
                    </AuthBrandBadge>

                    <h1>
                        Welcome
                        <br />
                        <span>back.</span>
                    </h1>

                    <p>
                        Sign in to manage your listings,
                        connect with buyers and sellers,
                        and continue exploring the marketplace.
                    </p>

                    <AuthBrandFeatures>

                        <AuthBrandFeature>
                            <AuthFeatureDot />
                            Discover products
                        </AuthBrandFeature>

                        <AuthBrandFeature>
                            <AuthFeatureDot />
                            Real-time conversations
                        </AuthBrandFeature>

                        <AuthBrandFeature>
                            <AuthFeatureDot />
                            Manage your listings
                        </AuthBrandFeature>

                    </AuthBrandFeatures>

                </AuthBrand>


                {/* =========================
                    Login Card
                ========================= */}

                <AuthCard>

                    <AuthCardHeader>

                        <h2>
                            Sign in
                        </h2>

                        <p>
                            Enter your account details below.
                        </p>

                    </AuthCardHeader>


                    {/* Error */}

                    {error && (
                        <AuthError>
                            {error}
                        </AuthError>
                    )}


                    <AuthForm
                        onSubmit={handleSubmit}
                    >

                        {/* Username */}

                        <FormGroup>

                            <label htmlFor="username">
                                Username
                            </label>

                            <InputWrapper>

                                <InputIcon as={UserIcon} />

                                <input
                                    id="username"
                                    name="username"
                                    type="text"
                                    value={form.username}
                                    onChange={handleChange}
                                    placeholder="Enter your username"
                                    autoComplete="username"
                                    disabled={loading}
                                />

                            </InputWrapper>

                        </FormGroup>


                        {/* Password */}

                        <FormGroup>

                            <FormLabelRow>

                                <label htmlFor="password">
                                    Password
                                </label>

                            </FormLabelRow>

                            <InputWrapper>

                                <InputIcon as={LockClosedIcon} />

                                <input
                                    id="password"
                                    name="password"
                                    type="password"
                                    value={form.password}
                                    onChange={handleChange}
                                    placeholder="Enter your password"
                                    autoComplete="current-password"
                                    disabled={loading}
                                />

                            </InputWrapper>

                        </FormGroup>


                        {/* Submit */}

                        <AuthSubmit
                            type="submit"
                            disabled={loading}
                        >

                            {loading ? (
                                <>
                                    <AuthSpinner />
                                    Signing in...
                                </>
                            ) : (
                                <>
                                    Sign in
                                    <ArrowRightIcon />
                                </>
                            )}

                        </AuthSubmit>

                    </AuthForm>


                    {/* Signup */}

                    <AuthFooter>

                        <span>
                            Don't have an account?
                        </span>

                        <Link to="/signup">
                            Create an account
                        </Link>

                    </AuthFooter>

                </AuthCard>

            </AuthContainer>

        </AuthPage>
    );
};

export default Login;