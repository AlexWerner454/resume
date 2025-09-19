import React from "react";
import { useState } from "react";
import { slide as Menu } from "react-burger-menu";
import "./SidebarMenu.css"; // om du vill lägga till egna stilar

const SidebarMenu: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: "About me", path: "/" },
    { name: "Education", path: "/about" },
    { name: "Experience", path: "/contact" },
    { name: "More", path: "/more" },
  ];

  return (
    <Menu
      right
      isOpen={isOpen}
      onStateChange={(state) => setIsOpen(state.isOpen)}
      customCrossIcon={<span className="close-icon">&times;</span>}
    >
      {links.map((link) => (
        <a key={link.name} className="menu-item" href={link.path}>
          {link.name}
        </a>
      ))}
    </Menu>
  );
};

export default SidebarMenu;
