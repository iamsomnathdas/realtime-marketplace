import { useEffect, useState } from "react";
import {
    UserCircleIcon,
    EnvelopeIcon,
    PencilSquareIcon,
    CheckIcon,
    XMarkIcon,
} from "@heroicons/react/24/outline";

import useAuth from "../hooks/useAuth";
import { updateProfile } from "../api/auth";

import {
    ProfilePage,
    ProfileLoading,
    ProfileError,
    ProfilePageHeader,
    ProfileEyebrow,
    ProfilePageTitle,
    ProfilePageDescription,
    ProfileSuccess,
    ProfileErrorMessage,
    ProfileGrid,
    ProfileCard,
    ProfileUserCard,
    ProfileAvatar,
    ProfileEditAvatarBtn,
    ProfileCardHeader,
    ProfileEditingBadge,
    ProfileEditButton,
    ProfileFormGrid,
    ProfileField,
    ProfileInputWrapper,
    ProfileFormActions,
    ProfileCancelButton,
    ProfileSaveButton,
} from "./Profile.styled";


const Profile = () => {
    const { user, loading, loadUser } = useAuth();

    const [editing, setEditing] = useState(false);
    const [saving, setSaving] = useState(false);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [form, setForm] = useState({
        username: "",
        email: "",
        first_name: "",
        last_name: "",
    });

    useEffect(() => {
        if (!user) return;

        setForm({
            username: user.username || "",
            email: user.email || "",
            first_name: user.first_name || "",
            last_name: user.last_name || "",
        });
    }, [user]);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleEdit = () => {
        setEditing(true);
        setError("");
        setSuccess("");
    };

    const handleCancel = () => {
        if (user) {
            setForm({
                username: user.username || "",
                email: user.email || "",
                first_name: user.first_name || "",
                last_name: user.last_name || "",
            });
        }
        setEditing(false);
        setError("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setSaving(true);
        setError("");
        setSuccess("");

        try {
            await updateProfile(form);

            await loadUser();

            setEditing(false);

            setSuccess("Profile updated successfully.");

        } catch (err) {
            console.error(err);

            setError(
                err?.response?.data?.detail ||
                "Failed to update profile."
            );

        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <ProfileLoading>
                Loading profile...
            </ProfileLoading>
        );
    }

    if (!user) {
        return (
            <ProfileError>
                Unable to load profile.
            </ProfileError>
        );
    }

    const initials = (
        `${user.first_name?.charAt(0) || user.username?.charAt(0) || ""}${user.last_name?.charAt(0) || ""}`
    ).toUpperCase();

    const fullName =
        `${user.first_name || ""} ${user.last_name || ""}`.trim() ||
        user.username;

    return (
        <ProfilePage>

            {/* HEADER */}

            <ProfilePageHeader>

                <div>
                    <ProfileEyebrow>
                        Account
                    </ProfileEyebrow>

                    <ProfilePageTitle>
                        My Profile
                    </ProfilePageTitle>

                    <ProfilePageDescription>
                        Manage your personal information and account details.
                    </ProfilePageDescription>
                </div>

            </ProfilePageHeader>

            {/* SUCCESS */}

            {success && (
                <ProfileSuccess>
                    <CheckIcon style={{ width: "16px", height: "16px", flexShrink: 0 }} />
                    <span>{success}</span>
                </ProfileSuccess>
            )}

            {/* ERROR */}

            {error && (
                <ProfileErrorMessage>
                    <XMarkIcon style={{ width: "16px", height: "16px", flexShrink: 0 }} />
                    <span>{error}</span>
                </ProfileErrorMessage>
            )}

            <ProfileGrid>

                {/* USER CARD */}

                <ProfileUserCard>

                    <ProfileAvatar>
                        {initials || (
                            <UserCircleIcon />
                        )}
                    </ProfileAvatar>

                    <h2>
                        {fullName}
                    </h2>

                    <p>
                        @{user.username}
                    </p>

                    <div className="profile-status">
                        <span />
                        Active account
                    </div>

                    {!editing && (
                        <ProfileEditAvatarBtn
                            type="button"
                            onClick={handleEdit}
                        >
                            <PencilSquareIcon />
                            <span>Edit Profile</span>
                        </ProfileEditAvatarBtn>
                    )}

                </ProfileUserCard>

                {/* INFORMATION CARD */}

                <ProfileCard>

                    <ProfileCardHeader>

                        <div>
                            <h2>
                                Personal Information
                            </h2>

                            <p>
                                {editing
                                    ? "Update your personal profile details below"
                                    : "Your personal account information"}
                            </p>
                        </div>

                        {!editing ? (
                            <ProfileEditButton
                                type="button"
                                onClick={handleEdit}
                            >
                                <PencilSquareIcon />
                                <span>Edit Profile</span>
                            </ProfileEditButton>
                        ) : (
                            <ProfileEditingBadge>
                                <PencilSquareIcon style={{ width: "16px", height: "16px" }} />
                                Editing Mode
                            </ProfileEditingBadge>
                        )}

                    </ProfileCardHeader>

                    <form id="profile-form" onSubmit={handleSubmit}>

                        <ProfileFormGrid>

                            {/* Username */}

                            <ProfileField>

                                <label>
                                    Username
                                </label>

                                <ProfileInputWrapper>

                                    <UserCircleIcon />

                                    <input
                                        name="username"
                                        value={form.username}
                                        onChange={handleChange}
                                        disabled={!editing}
                                    />

                                </ProfileInputWrapper>

                            </ProfileField>

                            {/* Email */}

                            <ProfileField>

                                <label>
                                    Email
                                </label>

                                <ProfileInputWrapper>

                                    <EnvelopeIcon />

                                    <input
                                        name="email"
                                        type="email"
                                        value={form.email}
                                        onChange={handleChange}
                                        disabled={!editing}
                                    />

                                </ProfileInputWrapper>

                            </ProfileField>

                            {/* First Name */}

                            <ProfileField>

                                <label>
                                    First Name
                                </label>

                                <input
                                    name="first_name"
                                    value={form.first_name}
                                    onChange={handleChange}
                                    disabled={!editing}
                                />

                            </ProfileField>

                            {/* Last Name */}

                            <ProfileField>

                                <label>
                                    Last Name
                                </label>

                                <input
                                    name="last_name"
                                    value={form.last_name}
                                    onChange={handleChange}
                                    disabled={!editing}
                                />

                            </ProfileField>

                        </ProfileFormGrid>

                        {/* SAVE / CANCEL ACTIONS */}

                        {editing && (
                            <ProfileFormActions>

                                <ProfileCancelButton
                                    type="button"
                                    onClick={handleCancel}
                                    disabled={saving}
                                >
                                    <XMarkIcon />
                                    Cancel
                                </ProfileCancelButton>

                                <ProfileSaveButton
                                    type="submit"
                                    disabled={saving}
                                >
                                    <CheckIcon />

                                    {saving
                                        ? "Saving..."
                                        : "Save Changes"}
                                </ProfileSaveButton>

                            </ProfileFormActions>
                        )}

                    </form>

                </ProfileCard>

            </ProfileGrid>

        </ProfilePage>
    );
};

export default Profile;
