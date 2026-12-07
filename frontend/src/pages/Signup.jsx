import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    UserIcon,
    EnvelopeIcon,
    LockClosedIcon,
    UserPlusIcon,
} from "@heroicons/react/24/outline";

import useAuth from "../hooks/useAuth";

import {
    AuthPage,
    AuthContainer,
    AuthInfo,
    AuthInfoBadge,
    AuthBenefits,
    AuthBenefit,
    AuthBenefitIcon,
    AuthCard,
    AuthCardHeader,
    AuthError,
    AuthForm,
    AuthField,
    AuthInputWrapper,
    AuthInputIcon,
    AuthSubmit,
    AuthFooter,
} from "./Auth.styled";

const Signup = () => {
    const navigate = useNavigate();
    const { signup } = useAuth();

    const [form, setForm] = useState({
        username: "",
        email: "",
        password: "",
        password2: "",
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

        if (!form.username.trim()) {
            setError("Username is required.");
            return;
        }

        if (!form.email.trim()) {
            setError("Email is required.");
            return;
        }

        if (form.password.length < 8) {
            setError("Password must be at least 8 characters.");
            return;
        }

        if (form.password !== form.password2) {
            setError("Passwords do not match.");
            return;
        }

        try {
            setLoading(true);

            await signup({
                username: form.username,
                email: form.email,
                password: form.password,
                password2: form.password2,
            });

            navigate("/login");
        } catch (err) {
            console.error(err);

            const responseData = err?.response?.data;

            if (responseData) {
                if (typeof responseData === "string") {
                    setError(responseData);
                } else {
                    const firstError = Object.values(responseData)
                        .flat()
                        .find(Boolean);

                    setError(firstError || "Unable to create account.");
                }
            } else {
                setError("Unable to create account. Please try again.");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthPage>

            <AuthContainer>

                {/* Left Side */}

                <AuthInfo>

                    <AuthInfoBadge>
                        <UserPlusIcon />
                        Join the marketplace
                    </AuthInfoBadge>

                    <h1>
                        Start buying,
                        <br />
                        <span>selling & connecting.</span>
                    </h1>

                    <p>
                        Create your account and start discovering
                        products from local sellers.
                    </p>

                    <AuthBenefits>

                        <AuthBenefit>
                            <AuthBenefitIcon>
                                <UserIcon />
                            </AuthBenefitIcon>

                            <div>
                                <strong>Personal profile</strong>
                                <span>
                                    Manage your marketplace activity.
                                </span>
                            </div>
                        </AuthBenefit>

                        <AuthBenefit>
                            <AuthBenefitIcon>
                                <EnvelopeIcon />
                            </AuthBenefitIcon>

                            <div>
                                <strong>Real-time conversations</strong>
                                <span>
                                    Connect directly with buyers and sellers.
                                </span>
                            </div>
                        </AuthBenefit>

                        <AuthBenefit>
                            <AuthBenefitIcon>
                                <LockClosedIcon />
                            </AuthBenefitIcon>

                            <div>
                                <strong>Secure account</strong>
                                <span>
                                    Your account is protected by authentication.
                                </span>
                            </div>
                        </AuthBenefit>

                    </AuthBenefits>

                </AuthInfo>

                {/* Signup Card */}

                <AuthCard>

                    <AuthCardHeader>

                        <h2>
                            Create account
                        </h2>

                        <p>
                            Join our marketplace today.
                        </p>

                    </AuthCardHeader>

                    {error && (
                        <AuthError>
                            {error}
                        </AuthError>
                    )}

                    <AuthForm
                        onSubmit={handleSubmit}
                    >

                        {/* Username */}

                        <AuthField>

                            <label htmlFor="username">
                                Username
                            </label>

                            <AuthInputWrapper>

                                <AuthInputIcon as={UserIcon} />

                                <input
                                    id="username"
                                    name="username"
                                    type="text"
                                    value={form.username}
                                    onChange={handleChange}
                                    placeholder="Enter your username"
                                    autoComplete="username"
                                    required
                                />

                            </AuthInputWrapper>

                        </AuthField>

                        {/* Email */}

                        <AuthField>

                            <label htmlFor="email">
                                Email address
                            </label>

                            <AuthInputWrapper>

                                <AuthInputIcon as={EnvelopeIcon} />

                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    placeholder="you@example.com"
                                    autoComplete="email"
                                    required
                                />

                            </AuthInputWrapper>

                        </AuthField>

                        {/* Password */}

                        <AuthField>

                            <label htmlFor="password">
                                Password
                            </label>

                            <AuthInputWrapper>

                                <AuthInputIcon as={LockClosedIcon} />

                                <input
                                    id="password"
                                    name="password"
                                    type="password"
                                    value={form.password}
                                    onChange={handleChange}
                                    placeholder="Create a password"
                                    autoComplete="new-password"
                                    required
                                />

                            </AuthInputWrapper>

                        </AuthField>

                        {/* Confirm Password */}

                        <AuthField>

                            <label htmlFor="password2">
                                Confirm password
                            </label>

                            <AuthInputWrapper>

                                <AuthInputIcon as={LockClosedIcon} />

                                <input
                                    id="password2"
                                    name="password2"
                                    type="password"
                                    value={form.password2}
                                    onChange={handleChange}
                                    placeholder="Confirm your password"
                                    autoComplete="new-password"
                                    required
                                />

                            </AuthInputWrapper>

                        </AuthField>

                        <AuthSubmit
                            type="submit"
                            disabled={loading}
                        >
                            {loading ? (
                                "Creating account..."
                            ) : (
                                <>
                                    <UserPlusIcon />
                                    Create account
                                </>
                            )}
                        </AuthSubmit>

                    </AuthForm>

                    <AuthFooter>

                        <span>
                            Already have an account?
                        </span>

                        <Link to="/login">
                            Sign in
                        </Link>

                    </AuthFooter>

                </AuthCard>

            </AuthContainer>

        </AuthPage>
    );
};

export default Signup;