import { Link } from "react-router-dom";
import logo from "/assets/img/logo/logo-white.png";

export default function FooterBrand() {
  return (
    <>
      <Link to="/" className="logo">
        <img src={logo} alt="EdenArch Logo" style={{ width: "200px", height: "auto" }}/>
      </Link>
      <p>
        Skilled architect and urban planner <br />
        creating functional and aesthetically <br />
        pleasing spaces in Addis Ababa.
      </p>
    </>
  );
}
