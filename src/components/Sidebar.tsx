import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from "react-router-dom";
import {
  LayoutGrid,
  Briefcase,
  Users,
  BarChart3,
  UsersRound,
  Calendar,
  Settings,
  ChevronRight,
  Menu,
  X,
} from 'lucide-react';

interface NavItem {
  label: string;
  icon: React.ReactNode;
  href: string;
  badge?: number;
}

interface SidebarProps {
  activeItem?: string;
  onNavigate?: (href: string) => void;
  logoText?: string;
}

const Sidebar: React.FC<SidebarProps> = ({
  activeItem = 'Dashboard',
  onNavigate,
  logoText = 'APEX',
}) => {
  const [isExpanded, setIsExpanded] = useState(true);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

 const navItems: NavItem[] = [
  { label: 'Dashboard', icon: <LayoutGrid size={20} />, href: '/' },
  { label: 'Projects', icon: <Briefcase size={20} />, href: '/projects' },
  { label: 'Clients', icon: <Users size={20} />, href: '/clients' },
  { label: 'Analytics', icon: <BarChart3 size={20} />, href: '/analytics' },
  { label: 'Team', icon: <UsersRound size={20} />, href: '/team' },
  { label: 'Calendar', icon: <Calendar size={20} />, href: '/calendar' },
  { label: 'Settings', icon: <Settings size={20} />, href: '/settings' },
];

  const handleNavClick = (href: string, label: string) => {
    onNavigate?.(href);
    setIsMobileOpen(false);
  };

  // Desktop Sidebar
  const DesktopSidebar = (
    <motion.aside
      initial={{ x: -300 }}
      animate={{ x: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className="hidden lg:flex flex-col fixed left-0 top-0 h-screen z-40"
      style={{
        width: isExpanded ? '280px' : '100px',
      }}
    >
      {/* Glassmorphism Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-950/75 to-black/90 backdrop-blur-xl border-r border-white/5" />

      {/* Animated gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 via-transparent to-purple-500/5 pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 flex flex-col h-full">
        {/* Logo Section */}
        <motion.div
          layout
          className="flex items-center justify-between px-6 py-8 border-b border-white/5"
        >
          <motion.div
            layout
            className="flex items-center gap-3"
          >
            {/* Logo Icon */}
            <motion.div
              whileHover={{ scale: 1.05, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
              className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-400 to-purple-600 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-blue-500/20"
            >
              {logoText[0]}
            </motion.div>

            {/* Logo Text */}
            <AnimatePresence mode="wait">
              {isExpanded && (
                <motion.span
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                  className="text-white font-bold tracking-widest text-sm"
                >
                  {logoText}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Collapse Button */}
          <motion.button
            whileHover={{ scale: 1.1, backgroundColor: 'rgba(255,255,255,0.1)' }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-2 rounded-lg hover:bg-white/5 transition-colors"
          >
            <motion.div
              animate={{ rotate: isExpanded ? 0 : 180 }}
              transition={{ duration: 0.3 }}
            >
              <ChevronRight size={18} className="text-white/60" />
            </motion.div>
          </motion.button>
        </motion.div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-8 space-y-2 overflow-y-auto scrollbar-hide">
          {navItems.map((item, index) => {
            const isActive = activeItem === item.label;

            return (
             <Link
  key={item.href}
  to={item.href}
  className="relative block w-full group"
>
                {/* Active background */}
                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      layoutId="activeBackground"
                      className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/10 rounded-xl border border-blue-400/30"
                      transition={{
                        type: 'spring',
                        stiffness: 300,
                        damping: 30,
                      }}
                    />
                  )}
                </AnimatePresence>

                {/* Hover background */}
                <div className="absolute inset-0 bg-gradient-to-r from-white/5 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200" />

                <div
                  className={`relative flex items-center gap-4 px-4 py-3 rounded-xl transition-colors ${
                    isActive ? 'text-blue-300' : 'text-white/70 group-hover:text-white'
                  }`}
                >
                  {/* Icon with animation */}
                  <motion.div
                    animate={{
                      scale: isActive ? 1.1 : 1,
                      color: isActive ? '#93c5fd' : 'currentColor',
                    }}
                    transition={{ duration: 0.2 }}
                    className="flex-shrink-0"
                  >
                    {item.icon}
                  </motion.div>

                  {/* Label */}
                  <AnimatePresence mode="wait">
                    {isExpanded && (
                      <motion.span
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        transition={{ duration: 0.2 }}
                        className="text-sm font-medium flex-1 text-left"
                      >
                        {item.label}
                      </motion.span>
                    )}
                  </AnimatePresence>

                  {/* Badge */}
                  {item.badge && isExpanded && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="ml-auto px-2 py-1 rounded-full bg-blue-500/30 text-blue-300 text-xs font-semibold"
                    >
                      {item.badge}
                    </motion.span>
                  )}

                  {/* Right accent for active */}
                  {isActive && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute right-0 w-1 h-6 bg-gradient-to-b from-blue-400 to-purple-500 rounded-l-full"
                      transition={{
                        type: 'spring',
                        stiffness: 300,
                        damping: 30,
                      }}
                    />
                  )}
                </div>
              </Link>
            );
          })}
        </nav>

        {/* Footer Section */}
        <motion.div
          layout
          className="border-t border-white/5 px-4 py-6"
        >
          <motion.button
            whileHover={{ scale: 1.05, backgroundColor: 'rgba(59, 130, 246, 0.2)' }}
            whileTap={{ scale: 0.95 }}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-white/5 hover:border-blue-400/30 transition-all group"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-400 to-purple-600 flex items-center justify-center text-white text-xs font-bold">
              U
            </div>
            {isExpanded && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="flex-1 text-left min-w-0"
              >
                <p className="text-sm font-medium text-white truncate">
                  User Name
                </p>
                <p className="text-xs text-white/50 truncate">
                  user@company.com
                </p>
              </motion.div>
            )}
          </motion.button>
        </motion.div>
      </div>
    </motion.aside>
  );

  // Mobile Menu Button (appears on small screens)
  const MobileMenuButton = (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={() => setIsMobileOpen(!isMobileOpen)}
      className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-lg bg-slate-900/80 border border-white/10 backdrop-blur-xl"
    >
      {isMobileOpen ? (
        <X size={24} className="text-white" />
      ) : (
        <Menu size={24} className="text-white" />
      )}
    </motion.button>
  );

  // Mobile Drawer
  const MobileDrawer = (
    <AnimatePresence>
      {isMobileOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMobileOpen(false)}
            className="lg:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: -300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -300, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="lg:hidden fixed left-0 top-0 h-screen w-72 z-40 flex flex-col"
          >
            {/* Glassmorphism Background */}
            <div className="absolute inset-0 bg-gradient-to-b from-slate-900/95 via-slate-950/95 to-black/95 backdrop-blur-xl border-r border-white/5" />

            {/* Animated gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 via-transparent to-purple-500/5 pointer-events-none" />

            {/* Content */}
            <div className="relative z-10 flex flex-col h-full">
              {/* Logo Section */}
              <div className="flex items-center justify-between px-6 py-8 border-b border-white/5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-400 to-purple-600 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-blue-500/20">
                    {logoText[0]}
                  </div>
                  <span className="text-white font-bold tracking-widest text-sm">
                    {logoText}
                  </span>
                </div>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsMobileOpen(false)}
                  className="p-2 rounded-lg hover:bg-white/5 transition-colors"
                >
                  <X size={20} className="text-white/60" />
                </motion.button>
              </div>

              {/* Navigation */}
  <nav className="flex-1 px-4 py-8 space-y-2 overflow-y-auto scrollbar-hide">
  {navItems.map((item) => {
    const isActive = activeItem === item.label;

    return (
      <Link
        key={item.href}
        to={item.href}
        className="relative block w-full group"
      >
        {/* Active background */}
        <AnimatePresence>
          {isActive && (
            <motion.div
              layoutId="activeBackground"
              className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/10 rounded-xl border border-blue-400/30"
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 30,
              }}
            />
          )}
        </AnimatePresence>

        {/* Hover background */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/5 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200" />

        <div
          className={`relative flex items-center gap-4 px-4 py-3 rounded-xl transition-colors ${
            isActive
              ? "text-blue-300"
              : "text-white/70 group-hover:text-white"
          }`}
        >
          {/* Icon */}
          <motion.div
            animate={{
              scale: isActive ? 1.1 : 1,
              color: isActive ? "#93c5fd" : "currentColor",
            }}
            transition={{ duration: 0.2 }}
            className="flex-shrink-0"
          >
            {item.icon}
          </motion.div>

          {/* Label */}
          <AnimatePresence mode="wait">
            {isExpanded && (
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="text-sm font-medium flex-1 text-left"
              >
                {item.label}
              </motion.span>
            )}
          </AnimatePresence>

          {/* Badge */}
          {item.badge && isExpanded && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              className="ml-auto px-2 py-1 rounded-full bg-blue-500/30 text-blue-300 text-xs font-semibold"
            >
              {item.badge}
            </motion.span>
          )}

          {/* Active indicator */}
          {isActive && (
            <motion.div
              layoutId="activeIndicator"
              className="absolute right-0 w-1 h-6 bg-gradient-to-b from-blue-400 to-purple-500 rounded-l-full"
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 30,
              }}
            />
          )}
        </div>
      </Link>
    );
  })}
</nav>

              {/* Footer */}
              <div className="border-t border-white/5 px-4 py-6">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-white/5 hover:border-blue-400/30 transition-all"
                >
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-400 to-purple-600 flex items-center justify-center text-white text-xs font-bold">
                    U
                  </div>
                  <div className="flex-1 text-left min-w-0">
                    <p className="text-sm font-medium text-white truncate">
                      User Name
                    </p>
                    <p className="text-xs text-white/50 truncate">
                      user@company.com
                    </p>
                  </div>
                </motion.button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );

  return (
    <>
      {DesktopSidebar}
      {MobileMenuButton}
      {MobileDrawer}
    </>
  );
};

export default Sidebar;
