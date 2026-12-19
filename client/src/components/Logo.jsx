import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';

export default function Logo({ height = 44 }) {
  return (
    <Link to="/" className="logo" aria-label="Phong.it - página inicial">
      <img src={logo} alt="Phong.it" style={{ height }} />
    </Link>
  );
}
