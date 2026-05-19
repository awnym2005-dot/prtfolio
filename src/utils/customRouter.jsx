import React, { createContext, useContext, useState, useEffect } from 'react';

const RouterContext = createContext();

export function BrowserRouter({ children }) {
  // Use hash routing: e.g. '#/' or '#/reservations'
  const [hash, setHash] = useState(window.location.hash || '#/');

  useEffect(() => {
    const handleHashChange = () => {
      setHash(window.location.hash || '#/');
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (to, options) => {
    // Ensure the hash starts with '#'
    const targetHash = to.startsWith('#') ? to : `#${to}`;
    
    // Store routing state globally for components to access
    if (options && options.state !== undefined) {
      window.__routerState = options.state;
    } else {
      window.__routerState = null;
    }
    
    window.location.hash = targetHash;
  };

  const location = {
    pathname: hash.replace('#', '') || '/',
    state: window.__routerState || null
  };

  return (
    <RouterContext.Provider value={{ location, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useNavigate() {
  const context = useContext(RouterContext);
  if (!context) {
    throw new Error('useNavigate must be used within a BrowserRouter');
  }
  return context.navigate;
}

export function useLocation() {
  const context = useContext(RouterContext);
  if (!context) {
    throw new Error('useLocation must be used within a BrowserRouter');
  }
  return context.location;
}

export function Routes({ children }) {
  const { location } = useContext(RouterContext);
  let activeRoute = null;

  // Render the child Route whose path matches current location.pathname
  React.Children.forEach(children, (child) => {
    if (child && child.props.path === location.pathname) {
      activeRoute = child;
    }
  });

  // Fallback: If no route matches, render the home route '/'
  if (!activeRoute) {
    React.Children.forEach(children, (child) => {
      if (child && child.props.path === '/') {
        activeRoute = child;
      }
    });
  }

  return activeRoute;
}

export function Route({ path, element }) {
  return element;
}

export function Link({ to, children, className, ...props }) {
  const navigate = useNavigate();
  
  const handleClick = (e) => {
    e.preventDefault();
    navigate(to);
  };

  return (
    <a href={`#${to}`} onClick={handleClick} className={className} {...props}>
      {children}
    </a>
  );
}

export function NavLink({ to, children, className, ...props }) {
  const { location } = useContext(RouterContext);
  const navigate = useNavigate();
  
  const isActive = location.pathname === to;
  
  const handleClick = (e) => {
    e.preventDefault();
    navigate(to);
  };

  const getClassName = () => {
    if (typeof className === 'function') {
      return className({ isActive });
    }
    return `${className || ''} ${isActive ? 'active-link' : ''}`.trim();
  };

  return (
    <a 
      href={`#${to}`} 
      onClick={handleClick} 
      className={getClassName()} 
      aria-current={isActive ? 'page' : undefined}
      {...props}
    >
      {children}
    </a>
  );
}
