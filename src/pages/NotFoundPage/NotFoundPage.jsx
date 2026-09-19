import { Link } from 'react-router-dom';
import Button from '../../components/Button/Button';
import { ROUTES } from '../../utils/constants';
import './NotFoundPage.css';

const NotFoundPage = () => {
  return (
    <section className="not-found-page" aria-labelledby="not-found-heading">
      <h1 id="not-found-heading">Page not found</h1>
      <p>The page you requested does not exist or has been moved.</p>
      <Link to={ROUTES.HOME} className="not-found-page__link">
        <Button type="button">Return home</Button>
      </Link>
    </section>
  );
};

export default NotFoundPage;
