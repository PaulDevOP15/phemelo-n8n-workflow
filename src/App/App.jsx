import { Route, Routes } from 'react-router-dom';
import Layout from '../components/Layout/Layout';
import HomePage from '../pages/HomePage/HomePage';
import FeedbackPage from '../pages/FeedbackPage/FeedbackPage';
import ThankYouPage from '../pages/ThankYouPage/ThankYouPage';
import NotFoundPage from '../pages/NotFoundPage/NotFoundPage';
import { ROUTES } from '../utils/constants';
import './App.css';

const App = () => {
  return (
    <div className="app">
      <Layout>
        <Routes>
          <Route path={ROUTES.HOME} element={<HomePage />} />
          <Route path={ROUTES.FEEDBACK} element={<FeedbackPage />} />
          <Route path={ROUTES.THANK_YOU} element={<ThankYouPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </div>
  );
};

export default App;
