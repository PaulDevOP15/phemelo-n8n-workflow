import { Link } from 'react-router-dom';
import Button from '../../components/Button/Button';
import { ROUTES } from '../../utils/constants';
import './ThankYouPage.css';

const ThankYouPage = () => {
  return (
    <section className="thank-you-page" aria-labelledby="thank-you-heading">
      <h1 id="thank-you-heading">Thank you</h1>
      <p>
        Your feedback helps us refine our training programmes. When integrations are
        enabled, submissions will sync automatically.
      </p>
      <div className="thank-you-page__actions">
        <Link to={ROUTES.HOME} className="thank-you-page__link">
          <Button type="button">Back to portal</Button>
        </Link>
      </div>
    </section>
  );
};

export default ThankYouPage;
