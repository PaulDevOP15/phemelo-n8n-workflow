import { Navigate } from 'react-router-dom';
import { ROUTES } from '../../utils/constants';
import './FeedbackPage.css';

/** Keeps `/feedback` available while the landing page hosts the form. */
const FeedbackPage = () => <Navigate to={ROUTES.HOME} replace />;

export default FeedbackPage;
