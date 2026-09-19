import { Link } from 'react-router-dom';
import { APP_NAME, ROUTES } from '../../utils/constants';
import './Header.css';

const Header = () => {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link className="site-header__brand" to={ROUTES.HOME}>
          <span className="site-header__mark" aria-hidden="true" />
          <span className="site-header__name">{APP_NAME}</span>
        </Link>
      </div>
    </header>
  );
};

export default Header;
