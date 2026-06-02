"use client";

import { useEffect, useState, FormEvent } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function SettingsPage() {
  const { data: session, status, update } = useSession();
  const router = useRouter();

  const [name, setName] = useState("");
  const [image, setImage] = useState<File | null>(null);

  const [changePassword, setChangePassword] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (status === "loading") return;

    if (!session || session.user.provider !== "credentials") {
      router.replace("/dashboard");
      return;
    }

    setName(session.user.name || "");
  }, [session, status, router]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const formData = new FormData();

      formData.append("name", name);

      if (image) {
        formData.append("image", image);
      }

      formData.append("currentPassword", currentPassword);
      formData.append("newPassword", newPassword);
      formData.append("confirmPassword", confirmPassword);

      const res = await fetch("/api/user/update-profile", {
        method: "PUT",
        body: formData, // ❌ NO JSON
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message || "Update failed");

      await update({
        name: data.user.name,
        image: data.user.image,
      });

      setMessage(data.message);

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setChangePassword(false);
      setImage(null);
    } catch (err: any) {
      setMessage(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }

    router.push("/dashboard");
  };

  if (status === "loading") {
    return <div className="flex justify-center py-10">Loading...</div>;
  }

  if (!session || session.user.provider !== "credentials") return null;

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="bg-white shadow rounded-xl p-6">
        <h1 className="text-2xl font-bold mb-6">Update Profile</h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          
          {/* NAME */}
          <div>
            <label className="block mb-2 font-medium">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border rounded-lg px-4 py-2"
              required
            />
          </div>

          {/* IMAGE FILE UPLOAD */}
          <div>
            <label className="block mb-2 font-medium">Profile Image</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                if (e.target.files && e.target.files[0]) {
                  setImage(e.target.files[0]);
                }
              }}
              className="w-full border rounded-lg px-4 py-2"
            />
          </div>

          {/* EMAIL */}
          <div>
            <label className="block mb-2 font-medium">Email</label>
            <input
              type="email"
              value={session.user.email || ""}
              disabled
              className="w-full border rounded-lg px-4 py-2 bg-gray-100 cursor-not-allowed"
            />
          </div>

          {/* PASSWORD TOGGLE */}
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={changePassword}
              onChange={(e) => setChangePassword(e.target.checked)}
            />
            <label>Change Password</label>
          </div>

          {/* PASSWORD FIELDS */}
          {changePassword && (
            <>
              <div>
                <label className="block mb-2 font-medium">Current Password</label>
                <input
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="w-full border rounded-lg px-4 py-2"
                />
              </div>

              <div>
                <label className="block mb-2 font-medium">New Password</label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full border rounded-lg px-4 py-2"
                />
              </div>

              <div>
                <label className="block mb-2 font-medium">Confirm New Password</label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full border rounded-lg px-4 py-2"
                />
              </div>
            </>
          )}

          {/* MESSAGE */}
          {message && <p className="text-sm text-blue-600">{message}</p>}

          {/* BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? "Updating..." : "Update Profile"}
          </button>
        </form>
      </div>
    </div>
  );
}