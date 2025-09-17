
import {Link} from 'react-router-dom';
function Header() {
  return (
    <>
    <Link to="/">Home</Link>
    <Link to="/about">About</Link>
    <Link to="/contact">Contact</Link>
    <Link to="/usestate">UseState</Link>
    <Link to="/form">Form</Link>
    <Link to="/useeffect">UseEffect</Link>
    <Link to="/storedata">StoredData</Link>
    <Link to="/usecallback">UseCallback</Link>
   

    </>
  );
}

export default Header;