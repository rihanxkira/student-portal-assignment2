function Header({ studentCount }) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="/" aria-label="Campus home">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path
                d="M3 9.5 12 5l9 4.5-9 4.5L3 9.5Z"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <path
                d="M6.5 11.5v4.2c3.4 2.8 7.6 2.8 11 0v-4.2M21 10v5"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="brand-name">campus<span>ly</span></span>
        </a>
        <div className="header-context">
          <span className="status-dot" />
          <span>{studentCount} profiles</span>
        </div>
      </div>
    </header>
  );
}

export default Header;
