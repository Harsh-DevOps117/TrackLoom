"use client";

const Layout = ({ children }) => {
  return (
    <div>
      <div className="container mx-auto mt-5 px-4">{children}</div>
    </div>
  );
};

export default Layout;
