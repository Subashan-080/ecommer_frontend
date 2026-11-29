import React, { useEffect, useState } from "react";
import api from "../../services/api";
import toast from "react-hot-toast";

const ManageSellers = () => {
  const [sellers, setSellers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchSellers = async () => {
    try {
      const response = await api.get(
        "/admin/sellers/pending?page=0&size=20",
      );

      setSellers(response.data.data.content || []);
    } catch (error) {
      console.error("Fetch sellers error:", error);
      toast.error("Failed to load pending sellers");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSellers();
  }, []);

  const handleApprove = async (sellerId) => {
    try {
      await api.patch(`/admin/sellers/${sellerId}/approve`);

      toast.success("Seller approved successfully");
      fetchSellers();
    } catch (error) {
      console.error("Approve seller error:", error);
      toast.error("Failed to approve seller");
    }
  };

  if (loading) {
    return <h2>Loading sellers...</h2>;
  }

  return (
    <div className="admin-sellers-page">
      <div className="admin-sellers-header">
        <h1>Manage Sellers</h1>
        <p>Review and approve seller applications.</p>
      </div>

      <div className="admin-sellers-list">
        {sellers.length === 0 ? (
          <div className="admin-sellers-empty">
            <h3>No Pending Applications</h3>
            <p>
              There are currently no seller applications waiting for approval.
            </p>
          </div>
        ) : (
          sellers.map((seller) => (
            <div className="admin-seller-card" key={seller.id}>
              <div className="admin-seller-info">
                <h3>{seller.businessName}</h3>

                <p>
                  <strong>Seller ID:</strong> {seller.id}
                </p>

                <p>
                  <strong>Seller Name:</strong> {seller.user?.firstName}{" "}
                  {seller.user?.lastName}
                </p>

                <p>
                  <strong>Email:</strong> {seller.user?.email}
                </p>

                <span className="admin-seller-status">Pending Approval</span>
              </div>

              <button
                className="admin-approve-btn"
                onClick={() => handleApprove(seller.user.id)}
              >
                Approve Seller
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ManageSellers;
