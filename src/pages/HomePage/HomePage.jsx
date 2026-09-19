import FeedbackForm from '../../components/FeedbackForm/FeedbackForm';
import { useFeedbackForm } from '../../hooks/useFeedbackForm';
import { APP_NAME, APP_TAGLINE } from '../../utils/constants';
import './HomePage.css';

const HomePage = () => {
  const {
    values,
    errors,
    status,
    statusMessage,
    isSubmitting,
    handleChange,
    handleRatingChange,
    handleSubmit,
  } = useFeedbackForm();

  return (
    <section className="home-page" aria-labelledby="home-heading">
      <header className="home-page__header">
        <h1 id="home-heading" className="home-page__title">
          {APP_NAME}
        </h1>
        <p className="home-page__description">{APP_TAGLINE}</p>
      </header>

      <article className="home-page__card">
        <h2 className="visually-hidden">Submit your feedback</h2>
        <FeedbackForm
          values={values}
          errors={errors}
          status={status}
          statusMessage={statusMessage}
          isSubmitting={isSubmitting}
          onChange={handleChange}
          onRatingChange={handleRatingChange}
          onSubmit={handleSubmit}
        />
      </article>
    </section>
  );
};

export default HomePage;
