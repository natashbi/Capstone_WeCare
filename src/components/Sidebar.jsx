import { useState } from 'react';
import {
  LayoutDashboard, Users, BarChart3, LogOut, User,
  Stethoscope, FileSignature, Receipt, UserCog,
  History, Settings, ShieldCheck, Briefcase, Sparkles,
  UserCheck, Heart, X
} from 'lucide-react';
import { getInitials } from '../utils/helpers.js';

// ============ SIDEBAR ============
const Sidebar = ({ currentView, setCurrentView, user, onLogout, counts, isOpen, onClose }) => {
  const [logoError, setLogoError] = useState(false);
  
  // Role-specific menu items
  const roleMenus = {
    admin: [
      { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
      { id: 'user-management', icon: UserCog, label: 'User Management', badge: counts.users },
      { id: 'audit-logs', icon: History, label: 'Audit Logs' },
      { id: 'settings', icon: Settings, label: 'System Settings' },
      { id: 'reports', icon: BarChart3, label: 'Reports' },
    ],
    coordinator: [
      { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
      { id: 'member-approvals', icon: UserCheck, label: 'Member Approvals', badge: counts.pendingMembers },
      { id: 'members', icon: Users, label: 'Members Directory', badge: counts.members },
      { id: 'consultations', icon: Stethoscope, label: 'Consultation Requests', badge: counts.consultations },
      { id: 'loa', icon: FileSignature, label: 'LOA Requests', badge: counts.loas },
      { id: 'soa', icon: Receipt, label: 'SOA Review', badge: counts.pendingSOAs },
      { id: 'reports', icon: BarChart3, label: 'Reports' },
    ],
    director: [
      { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
      { id: 'members', icon: Users, label: 'Members', badge: counts.members },
      { id: 'loa', icon: FileSignature, label: 'LOA Approvals', badge: counts.loas },
      { id: 'reports', icon: BarChart3, label: 'Reports & Analytics' },
    ],
    member: [
      { id: 'dashboard', icon: LayoutDashboard, label: 'My Dashboard' },
      { id: 'consultations', icon: Stethoscope, label: 'My Consultations' },
      { id: 'loa', icon: FileSignature, label: 'My LOAs' },
      { id: 'soa', icon: Receipt, label: 'My Expenses (SOA)' },
    ],
  };

  const roleLabels = {
    admin: { title: 'IT Administrator', section: 'System Control' },
    coordinator: { title: 'Coordinator', section: 'Operations' },
    director: { title: 'Director', section: 'Executive Oversight' },
    member: { title: 'Member', section: 'Member Portal' },
  };

  const roleBadgeColor = {
    admin: 'bg-purple-100 text-purple-800',
    coordinator: 'bg-emerald-100 text-emerald-800',
    director: 'bg-yellow-100 text-yellow-900',
    member: 'bg-blue-100 text-blue-800',
  };

  const visible = roleMenus[user.role] || [];
  const label = roleLabels[user.role] || { title: user.role, section: 'Main Menu' };

  const sidebarContent = (
    <aside className="fixed left-0 top-0 w-72 bg-white border-r border-gray-200 flex flex-col h-screen z-50">
      {/* Logo */}
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-gradient-to-br from-emerald-700 to-emerald-900 rounded-xl flex items-center justify-center shadow-md shadow-emerald-800/20 overflow-hidden">
              {!logoError ? (
                <img
                  src="/logos/logo.png"
                  alt="WeCare Logo"
                  className="w-full h-full object-cover"
                  onError={() => setLogoError(true)}
                />
              ) : (
                <Heart className="w-5 h-5 text-yellow-300" fill="currentColor" />
              )}
            </div>
            <div>
              <div className="font-display text-xl font-bold text-emerald-900 leading-none">WeCare</div>
              <div className="text-xs text-gray-500 mt-0.5">WUP Health Services</div>
            </div>
          </div>
          {/* Close button for mobile overlay */}
          <button
            onClick={onClose}
            className="md:hidden w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center"
          >
            <X className="w-5 h-5 text-gray-600" />
          </button>
        </div>
        <div className={`inline-flex items-center gap-1.5 mt-4 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${roleBadgeColor[user.role]}`}>
          {user.role === 'admin' && <ShieldCheck className="w-3 h-3" />}
          {user.role === 'coordinator' && <Briefcase className="w-3 h-3" />}
          {user.role === 'director' && <Sparkles className="w-3 h-3" />}
          {user.role === 'member' && <User className="w-3 h-3" />}
          {label.title}
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 overflow-y-auto scrollbar-thin">
        <div className="px-3 mb-2">
          <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{label.section}</div>
        </div>
        {visible.map((item, i) => {
          const active = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setCurrentView(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl mb-1 transition-all group relative animate-slideIn ${
                active
                  ? 'bg-emerald-800 text-white shadow-md shadow-emerald-800/20'
                  : 'text-gray-700 hover:bg-emerald-50 hover:text-emerald-900'
              }`}
              style={{ animationDelay: `${i * 40}ms` }}
            >
              <item.icon className={`w-5 h-5 ${active ? 'text-yellow-300' : ''}`} />
              <span className="text-sm font-medium flex-1 text-left">{item.label}</span>
              {item.badge !== undefined && item.badge > 0 && (
                <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${
                  active ? 'bg-yellow-400 text-emerald-900' : 'bg-emerald-100 text-emerald-800'
                }`}>
                  {item.badge}
                </span>
              )}
              {active && <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-1 h-6 bg-yellow-400 rounded-r-full"></div>}
            </button>
          );
        })}
      </nav>

      {/* User */}
      <div className="p-4 border-t border-gray-100">
        <div className="flex items-center gap-3 px-2 py-2 mb-2">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-500 flex items-center justify-center text-emerald-900 font-bold text-sm shadow-md">
            {getInitials(user.name)}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-semibold text-gray-900 truncate">{user.name}</div>
            <div className="text-xs text-gray-500 capitalize">{user.role}</div>
          </div>
        </div>
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-2 px-3 py-2 text-gray-600 hover:bg-red-50 hover:text-red-700 rounded-lg text-sm font-medium transition-colors"
        >
          <LogOut className="w-4 h-4" /> Sign out
        </button>
      </div>
    </aside>
  );

  return (
    <>
      {/* Mobile overlay backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={onClose}
        />
      )}

      {/* Desktop: always visible */}
      <div className="hidden md:flex">
        <div className="sticky top-0 h-screen">
          {sidebarContent}
        </div>
      </div>

      {/* Mobile: slide-in overlay */}
      <div className={`fixed inset-y-0 left-0 z-50 transform transition-transform duration-300 md:hidden ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        {sidebarContent}
      </div>
    </>
  );
};

export default Sidebar;
