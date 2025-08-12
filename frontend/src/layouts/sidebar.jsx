// import { forwardRef } from "react";
// import { NavLink } from "react-router-dom";

// import { navbarLinks } from "@/constants";

// import santaLogo from "@/assets/santa_logo.png"; // Import your logo
// import { cn } from "@/utils/cn";

// import PropTypes from "prop-types";

// export const Sidebar = forwardRef(({ collapsed }, ref) => {
//     return (
//         <aside
//             ref={ref}
//             className={cn(
//                 "fixed z-[100] flex h-full w-[240px] flex-col overflow-x-hidden border-r border-slate-300 bg-white [transition:_width_300ms_cubic-bezier(0.4,_0,_0.2,_1),_left_300ms_cubic-bezier(0.4,_0,_0.2,_1),_background-color_150ms_cubic-bezier(0.4,_0,_0.2,_1),_border_150ms_cubic-bezier(0.4,_0,_0.2,_1)] dark:border-slate-700 dark:bg-slate-900",
//                 collapsed ? "md:w-[70px] md:items-center" : "md:w-[240px]",
//                 collapsed ? "max-md:-left-full" : "max-md:left-0",
//             )}
//         >
//             <div className="flex gap-x-2 py-0 items-center">
//                 <img
//                     src={santaLogo}
//                     alt="SANTA"
//                     className="h-12 w-32 object-contain rounded-full"
//                 />
//             </div>
//             <div className="flex w-full flex-col gap-y-4 overflow-y-auto overflow-x-hidden p-3 [scrollbar-width:_thin]">
//                 {navbarLinks.map((navbarLink) => (
//                     <nav
//                         key={navbarLink.title}
//                         className={cn("sidebar-group", collapsed && "md:items-center")}
//                     >
//                         <p className={cn("sidebar-group-title", collapsed && "md:w-[45px]")}>
//                             {navbarLink.title}
//                         </p>
//                         {navbarLink.links.map((link) => (
//                             <NavLink
//                                 key={link.label}
//                                 to={link.path}
//                                 className={cn("sidebar-item", collapsed && "md:w-[45px]")}
//                             >
//                                 <link.icon
//                                     size={22}
//                                     className="flex-shrink-0"
//                                 />
//                                 {!collapsed && <p className="whitespace-nowrap">{link.label}</p>}
//                             </NavLink>
//                         ))}
//                     </nav>
//                 ))}
//             </div>
//         </aside>
//     );
// });

// Sidebar.displayName = "Sidebar";

// Sidebar.propTypes = {
//     collapsed: PropTypes.bool,
// };
import { forwardRef } from "react";
import { NavLink } from "react-router-dom";

import { navbarLinks } from "@/constants";

import santaLogo from "@/assets/santa_logo.png"; // Import your logo
import { cn } from "@/utils/cn";

import PropTypes from "prop-types";

export const Sidebar = forwardRef(({ collapsed }, ref) => {
    return (
        <aside
            ref={ref}
            className={cn(
                "fixed top-0 left-0 z-[100] flex h-full w-[240px] flex-col border-r border-slate-300 bg-white dark:border-slate-700 dark:bg-slate-900", // Full height and fixed position
                collapsed ? "md:w-[70px] md:items-center" : "md:w-[240px]",
                collapsed ? "max-md:-left-full" : "max-md:left-0",
            )}
        >
            {/* Logo Section */}
            <div style={{ paddingTop: '0px', paddingBottom: '0px' }} className="flex justify-center items-center">
                <img
                    src={santaLogo}
                    alt="SANTA Logo"
                    style={{ height: '196px', width: '180px' }}
                />
            </div>
            {/* Sidebar Links */}
            <div className="flex w-full flex-col gap-y-4 overflow-y-auto overflow-x-hidden px-3 [scrollbar-width:_thin]">
                {navbarLinks.map((navbarLink) => (
                    <nav
                        key={navbarLink.title}
                        className={cn("sidebar-group", collapsed && "md:items-center")}
                    >
                        <p className={cn("sidebar-group-title", collapsed && "hidden")}>
                            {navbarLink.title}
                        </p>
                        {navbarLink.links.map((link) => (
                            <NavLink
                                key={link.label}
                                to={link.path}
                                className={cn("sidebar-item", collapsed && "md:w-[45px]")}
                            >
                                <link.icon
                                    size={22}
                                    className="flex-shrink-0"
                                />
                                {!collapsed && <p className="whitespace-nowrap">{link.label}</p>}
                            </NavLink>
                        ))}
                    </nav>
                ))}
            </div>
        </aside>
    );
});

Sidebar.displayName = "Sidebar";

Sidebar.propTypes = {
    collapsed: PropTypes.bool,
};

