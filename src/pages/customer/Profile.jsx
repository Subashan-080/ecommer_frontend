
import React, { useEffect, useState } from "react";
import api from "../../services/api";

const Profile = () => {
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await api.get("/user/me");
                setProfile(response.data.data);
            } catch (err) {
                setError(
                    err.response?.data?.message || "Failed to load profile"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, []);

    if (loading) return <p>Loading profile...</p>;

    if (error) return <p>{error}</p>;

    if (!profile) return <p>Profile not found.</p>;

    return (
        <div className="profile-container">
            <h2>My Profile</h2>

            <div className="profile-card">
                {profile.profilePictureurl && (
                    <img
                        src={profile.profilePictureurl}
                        alt="Profile"
                        className="profile-image"
                    />
                )}

                <p><strong>First Name:</strong> {profile.firstName}</p>
                <p><strong>Last Name:</strong> {profile.lastName || "Not provided"}</p>
                <p><strong>Email:</strong> {profile.email}</p>
                <p><strong>Phone:</strong> {profile.phno || "Not provided"}</p>

                <p><strong>Account Status:</strong>
                    {profile.accountEnabled ? " Active" : " Inactive"}
                </p>
            </div>
        </div>
    );
};

export default Profile;
