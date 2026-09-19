import { APP_NAME } from '../../utils/constants';
import './Footer.css';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <p>&copy; {year} {APP_NAME}</p>
      </div>
    </footer>
  );
};

export default Footer;
