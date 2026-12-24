import { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { useToast } from '../../hooks/useToast';

export default function ProfileSettingsPage() {
  const { user, updateUserProfile } = useAuth();
  const { showToast } = useToast();

  const [profile, setProfile] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    city: user?.city || '',
    bio: user?.bio || '',
  });
  const [passwords, setPasswords] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const handleSaveProfile = (event) => {
    event.preventDefault();
    if (!profile.name.trim()) {
      showToast('Name cannot be empty.', 'error');
      return;
    }
    updateUserProfile(profile);
    showToast('Profile details updated in preview mode.');
  };

  const handleChangePassword = (event) => {
    event.preventDefault();
    if (passwords.newPassword.length < 8) {
      showToast('New password must be at least 8 characters.', 'error');
      return;
    }
    if (passwords.newPassword !== passwords.confirmPassword) {
      showToast('New passwords do not match.', 'error');
      return;
    }
    setPasswords({ currentPassword: '', newPassword: '', confirmPassword: '' });
    showToast('Password update prepared for backend API.');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-[#123D2A]">Profile &amp; Settings</h1>
        <p className="mt-1 text-sm text-[#55635A]">Manage your contact information and password.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <form
          onSubmit={handleSaveProfile}
          className="space-y-4 rounded-xl border border-[#DCE3DA] bg-white p-6"
        >
          <h2 className="font-display text-xl font-bold text-[#123D2A]">Personal Details</h2>
          <div>
            <label className="text-xs font-semibold text-[#202923]">Full Name</label>
            <input
              type="text"
              value={profile.name}
              onChange={(e) => setProfile({ ...profile, name: e.target.value })}
              className="mt-1.5 w-full rounded-lg border border-[#DCE3DA] px-3 py-2 text-sm focus:border-[#16A36A] focus:outline-none"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-[#202923]">Email (read-only)</label>
            <input
              type="email"
              readOnly
              value={user?.email || ''}
              className="mt-1.5 w-full rounded-lg border border-[#EFF3ED] bg-[#F8FAF7] px-3 py-2 text-sm text-[#55635A]"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold text-[#202923]">Phone</label>
              <input
                type="tel"
                value={profile.phone}
                onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                className="mt-1.5 w-full rounded-lg border border-[#DCE3DA] px-3 py-2 text-sm focus:border-[#16A36A] focus:outline-none"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-[#202923]">City</label>
              <input
                type="text"
                value={profile.city}
                onChange={(e) => setProfile({ ...profile, city: e.target.value })}
                className="mt-1.5 w-full rounded-lg border border-[#DCE3DA] px-3 py-2 text-sm focus:border-[#16A36A] focus:outline-none"
              />
            </div>
          </div>
          <div>
            <label className="text-xs font-semibold text-[#202923]">Bio</label>
            <textarea
              rows={3}
              value={profile.bio}
              onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
              className="mt-1.5 w-full rounded-lg border border-[#DCE3DA] px-3 py-2 text-sm focus:border-[#16A36A] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="rounded-lg bg-[#123D2A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#16A36A]"
          >
            Save Profile
          </button>
        </form>

        <form
          onSubmit={handleChangePassword}
          className="space-y-4 rounded-xl border border-[#DCE3DA] bg-white p-6 h-fit"
        >
          <h2 className="font-display text-xl font-bold text-[#123D2A]">Change Password</h2>
          <div>
            <label className="text-xs font-semibold text-[#202923]">Current Password</label>
            <input
              type="password"
              value={passwords.currentPassword}
              onChange={(e) => setPasswords({ ...passwords, currentPassword: e.target.value })}
              className="mt-1.5 w-full rounded-lg border border-[#DCE3DA] px-3 py-2 text-sm focus:border-[#16A36A] focus:outline-none"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-[#202923]">New Password</label>
            <input
              type="password"
              value={passwords.newPassword}
              onChange={(e) => setPasswords({ ...passwords, newPassword: e.target.value })}
              className="mt-1.5 w-full rounded-lg border border-[#DCE3DA] px-3 py-2 text-sm focus:border-[#16A36A] focus:outline-none"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-[#202923]">Confirm New Password</label>
            <input
              type="password"
              value={passwords.confirmPassword}
              onChange={(e) => setPasswords({ ...passwords, confirmPassword: e.target.value })}
              className="mt-1.5 w-full rounded-lg border border-[#DCE3DA] px-3 py-2 text-sm focus:border-[#16A36A] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="rounded-lg bg-[#FF8A36] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#EB7623]"
          >
            Update Password
          </button>
        </form>
      </div>
    </div>
  );
}
