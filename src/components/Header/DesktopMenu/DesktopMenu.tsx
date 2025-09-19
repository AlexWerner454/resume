import "./DesktopMenu.css";

function DesktopMenu() {
  const links = [
    { name: "About me", path: "/about" },
    { name: "Education", path: "/education" },
    { name: "Experience", path: "/experience" },
    { name: "Contact me", path: "/contact" },
  ];
  links.forEach((link) => console.log(link.name));

  return (
    <ul className="desktop-menu">
      {links.map((link) => (
        <li key={link.name}>
          <a href={link.path}>{link.name}</a>
        </li>
      ))}
    </ul>
  );
}

export default DesktopMenu;
