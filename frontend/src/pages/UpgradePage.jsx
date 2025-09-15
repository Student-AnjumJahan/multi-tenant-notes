import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function UpgradePage() {
  const { token, user } = useAuth();
  const navigate = useNavigate();

  const API_URL = import.meta.env.VITE_API_URL; // ✅ use env variable

  const upgradePlan = async () => {
    try {
      const res = await fetch(`${API_URL}/api/tenants/${user.tenant}/upgrade`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message);

      alert("Upgraded to Pro successfully!");
      navigate("/dashboard");
    } catch (err) {
      alert(err.message || "Upgrade failed");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
      <div className="bg-white shadow-md rounded p-6 w-96 text-center">
        <h2 className="text-2xl font-bold mb-4">Upgrade Plan</h2>
        <p className="mb-4">Upgrade to Pro for unlimited notes 🚀</p>
        <button
          onClick={upgradePlan}
          className="bg-green-500 text-white px-6 py-2 rounded hover:bg-green-600"
        >
          Upgrade Now
        </button>
      </div>
    </div>
  );
}

export default UpgradePage;
