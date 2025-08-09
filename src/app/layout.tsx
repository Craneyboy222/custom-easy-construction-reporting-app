import React from 'react';

const Layout: React.FC = ({ children }) => {
  return (
    <html>
      <head>
        <title>Enterprise Application</title>
      </head>
      <body>
        <header>
          <nav>
            <ul>
              <li>Home</li>
              <li>Projects</li>
              <li>Reports</li>
            </ul>
          </nav>
        </header>
        <main>{children}</main>
        <footer>
          <p>© 2025 Enterprise Application</p>
        </footer>
      </body>
    </html>
  );
};

export default Layout;
