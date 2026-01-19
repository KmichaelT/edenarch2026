import { Link } from "react-router-dom";

interface SubmenuItem {
  name: string;
  to: string;
}

interface SubMenuProps {
  submenu: SubmenuItem[];
}

export default function SubMenu({ submenu }: SubMenuProps) {
  return (
    <ul className="sub-menu">
      {submenu.map((item, index) => (
        <li key={index}>
          <Link to={item.to}>{item.name}</Link>
        </li>
      ))}
    </ul>
  );
}
