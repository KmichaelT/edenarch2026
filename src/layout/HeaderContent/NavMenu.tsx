import { Link } from "react-router-dom";
import SubMenu from "./SubMenu";
interface SubmenuItem {
  name: string;
  to: string;
}

interface MenuItem {
  name: string;
  to?: string;
  submenu?: SubmenuItem[];
}

interface NavMenuProps {
  menu: MenuItem[];
}

export default function NavMenu({ menu }: NavMenuProps) {
  return (
    <ul>
      {menu.map((item, index) => (
        <li key={index} className={item.submenu ? "has-sub" : ""}>
          {item.to ? (
            <Link className="navlink" to={item.to}>
              {item.name}
            </Link>
          ) : (
            <Link className="navlink" to="#">
              {item.name}
            </Link>
          )}

          {item.submenu && <SubMenu submenu={item.submenu} />}
        </li>
      ))}
    </ul>
  );
}
