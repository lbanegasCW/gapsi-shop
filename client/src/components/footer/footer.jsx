import React from "react";

const Footer = ({ version }) => {
  return (
    <footer className="bg-light border-top py-2 mt-auto">
      <div className="container d-flex justify-content-between">
        <span className="text-muted">© {new Date().getFullYear()} Gapsi</span>
        <span className="text-muted">
          {version}
        </span>
      </div>
    </footer>
  );
};

export default Footer;
