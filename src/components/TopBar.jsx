import { useState } from 'react';
import { Bell, AlertTriangle, Menu, Clock, UserCheck, KeyRound, LogOut, ChevronDown } from 'lucide-react';
import { useNotifications } from '../context/NotificationsContext.jsx';
import { useAppUser } from '../context/UserContext.jsx';
import { api } from '../services/api.js';

// ============ CHANGE PASSWORD MODAL ============
const ChangePasswordModal = ({ onClose }) => {
  const [form, setForm] = useState({ current: '', next: '', confirm: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [saving, setSaving] = useState(false);

  const handleSubmit = async () => {
    setError('');
    if (!form.current || !form.next || !form.confirm) { setError('All fields are required.'); return; }
    if (form.next.length < 8) { setError('New password must be at least 8 characters.'); return; }
    if (form.next !== form.confirm) { setError('New passwords do not match.'); return; }
    setSaving(true);
    try {
      await api.changePassword({ currentPassword: form.current, newPassword: form.next });
      setSuccess(true);
      setTimeout(onClose, 1800);
    } catch (err) {
      setError(err.message || 'Failed to change password.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-6">
      <div className="bg-white rounded-2xl w-full max-w-sm shadow-2xl">
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <div>
            <h3 className="font-display text-lg font-semibold text-emerald-900">Change Password</h3>
            <p className="text-xs text-gray-500 mt-0.5">Minimum 8 characters</p>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center text-gray-500 text-xl leading-none">
            ×
          </button>
        </div>
        <div className="p-6 space-y-4">
          {success ? (
            <div className="text-center py-4">
              <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <KeyRound className="w-6 h-6 text-emerald-700" />
              </div>
              <div className="font-semibold text-emerald-900">Password changed successfully.</div>
            </div>
          ) : (
            <>
              {error && <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-3 py-2 rounded-lg">{error}</div>}
              {[
                { label: 'Current Password', key: 'current' },
                { label: 'New Password', key: 'next' },
                { label: 'Confirm New Password', key: 'confirm' },
              ].map(({ label, key }) => (
                <div key={key}>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">{label}</label>
                  <input
                    type="password"
                    value={form[key]}
                    onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
                    className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-emerald-600 focus:outline-none text-sm"
                  />
                </div>
              ))}
            </>
          )}
        </div>
        {!success && (
          <div className="p-6 pt-0 flex gap-3">
            <button onClick={onClose} className="flex-1 py-2.5 rounded-xl border border-gray-200 text-gray-700 text-sm font-semibold hover:bg-gray-50">Cancel</button>
            <button onClick={handleSubmit} disabled={saving} className="flex-1 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-sm font-semibold disabled:opacity-60">
              {saving ? 'Saving...' : 'Update Password'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

// ============ TOPBAR ============
const TopBar = ({ title, subtitle, children, alerts = [], onMenuToggle }) => {
  const [showAlerts, setShowAlerts] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showChangePassword, setShowChangePassword] = useState(false);
  const contextAlerts = useNotifications();
  const { user, onLogout } = useAppUser();
  const allAlerts = [...contextAlerts, ...alerts];

  const getInitials = (name) => name ? name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() : '?';
  const roleColors = { admin: 'bg-purple-100 text-purple-800', coordinator: 'bg-emerald-100 text-emerald-800', director: 'bg-yellow-100 text-yellow-900', member: 'bg-blue-100 text-blue-800' };
  return (
    <div className="bg-white border-b border-gray-200 px-8 py-5 sticky top-0 z-30">
      <div className="flex items-center justify-between gap-6">
        <div className="flex items-center gap-2 min-w-0">
          {/* Hamburger menu — mobile only */}
          {onMenuToggle && (
            <button
              onClick={onMenuToggle}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 mr-2 flex-shrink-0"
            >
              <Menu className="w-5 h-5 text-gray-700" />
            </button>
          )}
          <div className="min-w-0">
            <h1 className="font-display text-3xl font-semibold text-emerald-900 tracking-tight truncate">{title}</h1>
            {subtitle && <p className="text-sm text-gray-500 mt-1">{subtitle}</p>}
          </div>
        </div>
        <div className="flex items-center gap-3 flex-shrink-0">
          {children}

          {/* Notification bell */}
          <div className="relative">
            <button
              onClick={() => { setShowAlerts(!showAlerts); setShowUserMenu(false); }}
              className="relative w-10 h-10 rounded-xl border border-gray-200 hover:bg-gray-50 flex items-center justify-center transition-colors"
            >
              <Bell className="w-4 h-4 text-gray-700" />
              {allAlerts.length > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-yellow-400 text-emerald-900 text-xs font-bold rounded-full flex items-center justify-center animate-pulse-glow">
                  {allAlerts.length}
                </span>
              )}
            </button>
            {showAlerts && allAlerts.length > 0 && (
              <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden z-50">
                <div className="p-3 border-b border-gray-100 bg-yellow-50">
                  <div className="font-semibold text-emerald-900 text-sm">Notifications</div>
                </div>
                <div className="max-h-96 overflow-y-auto scrollbar-thin">
                  {allAlerts.map((a, i) => (
                    <div key={i} className="p-3 border-b border-gray-50 hover:bg-gray-50 flex gap-3">
                      <div className={`w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center ${
                        a.type === 'pending-loa' ? 'bg-blue-100 text-blue-700' :
                        a.type === 'pending-member' ? 'bg-purple-100 text-purple-700' :
                        a.type === 'warning' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {a.type === 'pending-loa' ? <Clock className="w-4 h-4" /> :
                         a.type === 'pending-member' ? <UserCheck className="w-4 h-4" /> :
                         <AlertTriangle className="w-4 h-4" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-gray-900">{a.title}</div>
                        <div className="text-xs text-gray-600 mt-0.5">{a.message}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* User avatar + dropdown */}
          {user && (
            <div className="relative">
              <button
                onClick={() => { setShowUserMenu(!showUserMenu); setShowAlerts(false); }}
                className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-xl border border-gray-200 hover:bg-gray-50 transition-colors"
              >
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-emerald-700 to-emerald-900 flex items-center justify-center text-yellow-300 font-bold text-xs">
                  {getInitials(user.name)}
                </div>
                <div className="hidden md:block text-left">
                  <div className="text-xs font-semibold text-gray-900 leading-tight">{user.name.split(' ')[0]}</div>
                  <div className={`text-[10px] font-bold px-1.5 rounded capitalize ${roleColors[user.role] || 'bg-gray-100 text-gray-700'}`}>{user.role}</div>
                </div>
                <ChevronDown className="w-3 h-3 text-gray-400 hidden md:block" />
              </button>
              {showUserMenu && (
                <div className="absolute right-0 mt-2 w-52 bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden z-50">
                  <div className="p-3 border-b border-gray-100 bg-emerald-50">
                    <div className="text-sm font-semibold text-emerald-900">{user.name}</div>
                    <div className="text-xs text-gray-500 capitalize">{user.role}</div>
                  </div>
                  <button
                    onClick={() => { setShowUserMenu(false); setShowChangePassword(true); }}
                    className="w-full flex items-center gap-2 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 text-left"
                  >
                    <KeyRound className="w-4 h-4 text-gray-500" /> Change Password
                  </button>
                  {onLogout && (
                    <button
                      onClick={() => { setShowUserMenu(false); onLogout(); }}
                      className="w-full flex items-center gap-2 px-4 py-3 text-sm text-red-600 hover:bg-red-50 text-left border-t border-gray-100"
                    >
                      <LogOut className="w-4 h-4" /> Sign Out
                    </button>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
        {showChangePassword && <ChangePasswordModal onClose={() => setShowChangePassword(false)} />}
      </div>
    </div>
  );
};

export default TopBar;
