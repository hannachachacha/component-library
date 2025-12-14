import React, { useState } from 'react';

export interface MenuItem {
  label: string;
  children?: MenuItem[];
}

interface SidebarMenuProps {
  items: MenuItem[];
  onClose?: () => void;
}

export const SidebarMenu: React.FC<SidebarMenuProps> = ({ items, onClose }) => {
  const [open, setOpen] = useState(true);
  const [expanded, setExpanded] = useState<string | null>(null);

  const toggleExpand = (label: string) => {
    setExpanded(expanded === label ? null : label);
  };

  const handleItemClick = (item: MenuItem) => {
    if (item.children) {
      toggleExpand(item.label);
    } else {
      setOpen(false);
      onClose?.();
    }
  };

  const renderItems = (items: MenuItem[], level = 0) => (
    <ul style={{ listStyle: 'none', paddingLeft: level * 16 }}>
      {items.map((item) => (
        <li key={item.label}>
          <div
            onClick={() => handleItemClick(item)}
            style={{
              cursor: 'pointer',
              fontWeight: level === 0 ? 'bold' : 'normal',
              marginBottom: '0.5rem',
            }}
          >
            {item.label}
          </div>
          {item.children && expanded === item.label && renderItems(item.children, level + 1)}
        </li>
      ))}
    </ul>
  );

  return (
    <>
      {/* Overlay */}
      {open && (
        <div
          onClick={() => {
            setOpen(false);
            onClose?.();
          }}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'rgba(0,0,0,0.3)',
            zIndex: 999,
            transition: 'opacity 0.3s ease',
          }}
        />
      )}

      {/* Sidebar */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          right: 0,
          width: '250px',
          height: '100%',
          background: '#f4f4f4',
          boxShadow: '-2px 0 8px rgba(0,0,0,0.2)',
          padding: '1rem',
          zIndex: 1000,
          transform: open ? 'translateX(0)' : 'translateX(100%)',
          transition: 'transform 0.3s ease',
        }}
      >
        <button
          onClick={() => {
            setOpen(false);
            onClose?.();
          }}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            marginBottom: '1rem',
          }}
        >
          ✖ Close
        </button>

        {renderItems(items)}
      </div>
    </>
  );
};
