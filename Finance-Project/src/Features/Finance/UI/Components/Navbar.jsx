
import React, { useState, useEffect, useRef } from "react";
import { NavLink, useLocation } from "react-router";

import {
  Menu,
  X,
  ArrowUpRight,
  ChevronDown,
  UserRound,
  House,
  Building2,
  ShieldCheck,
} from "lucide-react";

import newlogo from "/src/assets/newlogo.png";

const loanOptions = [
  {
    title: "Personal Loan",
    description: "For your personal needs",
    path: "/personal-loan",
    icon: UserRound,
  },
  {
    title: "Home Loan",
    description: "Make your dream home a reality",
    path: "/home-loan",
    icon: House,
  },
  {
    title: "Loan Against Property",
    description: "Unlock your property's value",
    path: "/loan-against-property",
    icon: Building2,
  },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [loansOpen, setLoansOpen] = useState(false);
  const [hideNavbar, setHideNavbar] = useState(false);

  const location = useLocation();

  const navRef = useRef(null);
  const mobileLoansRef = useRef(null);

  const isLoanActive = loanOptions.some(
    (loan) => loan.path === location.pathname
  );

  // Close menus on route change
  useEffect(() => {
    setIsOpen(false);
    setLoansOpen(false);
  }, [location.pathname]);

  // Outside click and Escape
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (!mobileLoansRef.current?.contains(event.target)) {
        setLoansOpen(false);
      }

      if (!navRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setLoansOpen(false);
        setIsOpen(false);
      }
    };

    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // Hide navbar when footer enters viewport
  useEffect(() => {
    const checkFooter = () => {
      const footer = document.querySelector("#home-footer");

      if (!footer) {
        setHideNavbar(false);
        return;
      }

      const rect = footer.getBoundingClientRect();

      setHideNavbar(
        rect.top < window.innerHeight && rect.bottom > 0
      );
    };

    checkFooter();

    window.addEventListener("scroll", checkFooter);
    window.addEventListener("resize", checkFooter);

    return () => {
      window.removeEventListener("scroll", checkFooter);
      window.removeEventListener("resize", checkFooter);
    };
  }, [location.pathname]);

  const closeMenu = () => {
    setIsOpen(false);
    setLoansOpen(false);
  };

  // Desktop links
  const desktopLinkClass = ({ isActive }) =>
    `flex shrink-0 items-center justify-center whitespace-nowrap
    rounded-full px-3 py-2 text-[12px] min-[1440px]:px-3.5
    min-[1440px]:text-[13px] font-semibold
    transition-colors duration-200 ${
      isActive
        ? "bg-[#103126] text-[#FFD95A]"
        : "text-[#173D2B] hover:bg-[#F0F5F0] hover:text-[#087A3D]"
    }`;

  // Mobile links
  const mobileLinkClass = ({ isActive }) =>
    `flex items-center gap-3 rounded-xl border px-4 py-3
    text-sm font-semibold transition-all duration-300 ${
      isActive
        ? "border-[#D6A91F]/50 bg-[#D6A91F]/10 text-[#FFD95A]"
        : "border-white/10 text-white hover:border-[#FFD95A]/30 hover:bg-white/5"
    }`;

  return (
    <nav
      ref={navRef}
      aria-label="Main navigation"
      className={`sticky top-0 z-50 w-full border-t-[3px]
      border-[#D6A91F] bg-white
      shadow-[0_3px_15px_rgba(24,55,38,0.07)]
      transition-transform duration-300 ${
        hideNavbar
          ? "pointer-events-none -translate-y-full"
          : "translate-y-0"
      }`}
    >
      {/* NAVBAR CONTAINER */}
      <div
        className="
          mx-auto grid min-h-[60px] w-full max-w-[1600px]
          grid-cols-[1fr_auto]
          items-center gap-2
          px-4 sm:px-6

          lg:min-h-[68px]
          lg:grid-cols-[220px_minmax(0,1fr)_220px]
          lg:gap-4 lg:px-10

          min-[1440px]:grid-cols-[250px_minmax(0,1fr)_250px]
          min-[1440px]:gap-5 min-[1440px]:px-14
        "
      >
        {/* LOGO */}
        <NavLink
          to="/"
          onClick={closeMenu}
          aria-label="EkPaisa home"
          className="
            flex w-full shrink-0 items-center justify-start
            lg:justify-center
          "
        >
          <img
            src={newlogo}
            alt="EkPaisa"
            width="190"
            height="90"
            fetchPriority="high"
            className="
              h-10 w-full object-contain object-left
              lg:h-[58px] lg:max-w-[170px] lg:object-center
              min-[1440px]:h-[58px]
            "
          />
        </NavLink>

        {/* DESKTOP NAVIGATION */}
        <div
          className="
            hidden min-w-0 items-center justify-center
            gap-3
            min-[1280px]:gap-4
            min-[1440px]:gap-5
            lg:flex
          "
        >
          <NavLink
            to="/"
            end
            onClick={closeMenu}
            className={desktopLinkClass}
          >
            Home
          </NavLink>

          {loanOptions.map((loan) => (
            <NavLink
              key={loan.path}
              to={loan.path}
              end
              onClick={closeMenu}
              className={desktopLinkClass}
            >
              {loan.title}
            </NavLink>
          ))}

          <NavLink
            to="/blogs"
            onClick={closeMenu}
            className={desktopLinkClass}
          >
            Blogs
          </NavLink>

          <NavLink
            to="/aboutUs"
            onClick={closeMenu}
            className={desktopLinkClass}
          >
            About Us
          </NavLink>

          <a
            href="/loanBidding"
            onClick={closeMenu}
            className="
              flex shrink-0 items-center justify-center
              whitespace-nowrap rounded-full px-2.5 py-2
              text-[12px] font-semibold text-[#34483E]
              transition-colors duration-200
              hover:bg-[#F0F5F0] hover:text-[#087A3D]
              min-[1440px]:px-3 min-[1440px]:text-[13px]
            "
          >
            Loan Bidding
          </a>
        </div>

        {/* DESKTOP ACTION */}
        <div className="hidden w-full shrink-0 justify-center xl:flex">
          <NavLink
            to="/loan-against-property"
            className="
              group flex w-full max-w-[190px] items-center
              justify-center gap-2
              whitespace-nowrap rounded-lg
              bg-gradient-to-r from-[#D6A91F] to-[#EABD4C]
              px-3 py-3 text-[12px] font-bold text-[#173D2B]
              shadow-sm
              transition-all duration-500 ease-in-out
              hover:from-[#EABD4C] hover:to-[#D6A91F]
              hover:-translate-y-0.5 hover:shadow-md
            "
          >
            <ShieldCheck size={16} />
            Explore Property
            <ArrowUpRight
              size={15}
              className="
                transition-transform duration-300
                group-hover:translate-x-1
                group-hover:-translate-y-1
              "
            />
          </NavLink>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => {
            setIsOpen((prev) => !prev);
            setLoansOpen(false);
          }}
          className="
            ml-auto flex h-10 w-10 shrink-0
            items-center justify-center justify-self-end
            rounded-xl border border-[#D6A91F]/60
            bg-[#173D2B] text-[#FFD95A] shadow-sm
            transition-all duration-300
            hover:bg-[#24543A]
            active:scale-95 lg:hidden
          "
          aria-label={
            isOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
        >
          {isOpen ? (
            <X size={23} strokeWidth={2.5} />
          ) : (
            <Menu size={23} strokeWidth={2.5} />
          )}
        </button>
      </div>

      {/* MOBILE NAVIGATION */}
      {isOpen && (
        <div
          id="mobile-navigation"
          className="
            border-t border-[#D6A91F]/40
            bg-gradient-to-b from-[#173D2B] via-[#123724]
            to-[#0B3020] px-3 py-4
            shadow-[0_12px_28px_rgba(0,0,0,0.18)]
            sm:px-5 sm:py-5 lg:hidden
          "
        >
          <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-2">
            <NavLink
              to="/"
              end
              onClick={closeMenu}
              className={mobileLinkClass}
            >
              <House size={18} className="shrink-0 text-[#FFD95A]" />
              Home
            </NavLink>

            {/* LOANS DROPDOWN */}
            <div ref={mobileLoansRef}>
              <button
                type="button"
                onClick={() => setLoansOpen((prev) => !prev)}
                aria-expanded={loansOpen}
                aria-haspopup="true"
                aria-controls="mobile-loan-menu"
                className={`
                  flex w-full items-center justify-between
                  rounded-xl border px-4 py-3 text-sm font-semibold
                  transition-all duration-300 ${
                    isLoanActive || loansOpen
                      ? "border-[#FFD95A]/60 bg-[#D6A91F]/15 text-[#FFD95A]"
                      : "border-white/10 text-white hover:border-[#FFD95A]/30 hover:bg-white/5"
                  }`}
              >
                <span className="flex items-center gap-3">
                  <Building2 size={18} className="text-[#FFD95A]" />
                  Loans
                </span>

                <ChevronDown
                  size={18}
                  className={`
                    text-[#FFD95A] transition-transform
                    duration-300 ${loansOpen ? "rotate-180" : ""}
                  `}
                />
              </button>

              {loansOpen && (
                <div
                  id="mobile-loan-menu"
                  className="
                    ml-3 mt-2 flex flex-col gap-1
                    border-l-2 border-[#FFD95A]/60 py-1 pl-3
                  "
                >
                  {loanOptions.map((loan) => {
                    const Icon = loan.icon;

                    return (
                      <NavLink
                        key={loan.path}
                        to={loan.path}
                        onClick={closeMenu}
                        className={({ isActive }) =>
                          `flex items-center gap-3 rounded-xl
                          border px-3 py-3 text-sm transition-all
                          duration-200 ${
                            isActive
                              ? "border-[#FFD95A]/40 bg-[#D6A91F]/15 text-[#FFD95A]"
                              : "border-transparent text-gray-200 hover:border-white/10 hover:bg-white/5 hover:text-[#FFD95A]"
                          }`
                        }
                      >
                        <Icon
                          size={18}
                          className="shrink-0 text-[#FFD95A]"
                        />

                        <span className="min-w-0 flex-1">
                          {loan.title}
                        </span>

                        <ArrowUpRight
                          size={15}
                          className="shrink-0 text-[#FFD95A]/70"
                        />
                      </NavLink>
                    );
                  })}
                </div>
              )}
            </div>

            <NavLink
              to="/blogs"
              onClick={closeMenu}
              className={mobileLinkClass}
            >
              <ArrowUpRight size={18} className="shrink-0 text-[#FFD95A]" />
              Blogs
            </NavLink>

            <NavLink
              to="/aboutUs"
              onClick={closeMenu}
              className={mobileLinkClass}
            >
              <ArrowUpRight size={18} className="shrink-0 text-[#FFD95A]" />
              About Us
            </NavLink>

            <a
              href="/loanBidding"
              onClick={closeMenu}
              className="
                flex items-center gap-3 rounded-xl
                border border-white/10 px-4 py-3
                text-sm font-semibold text-white
                transition-all duration-300
                hover:border-[#FFD95A]/30 hover:bg-white/5
              "
            >
              <ArrowUpRight size={18} className="shrink-0 text-[#FFD95A]" />
              Loan Bidding
            </a>

            <NavLink
              to="/loan-against-property"
              onClick={closeMenu}
              className="
                mt-1 flex items-center justify-center gap-2
                rounded-xl bg-gradient-to-r
                from-[#D6A91F] to-[#EABD4C]
                px-4 py-3 text-sm font-bold text-[#173D2B]
              "
            >
              <ShieldCheck size={17} />
              Explore Property
              <ArrowUpRight size={16} />
            </NavLink>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
