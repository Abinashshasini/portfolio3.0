import Reveal from '@/components/motion/reveal';
import { handleSplitWords } from '@/utils/split';
import ReviewsCard from './reviews-card';
import { reviewsData } from '@/utils';
import { TReviewsData } from '@/types';
import classes from './style.module.scss';

const Reviews = () => {
  return (
    <section className={`section-padding ${classes.container}`} id="reviews">
      <div className={classes.reviewsHeading}>
        <p>(&nbsp;Reviews&nbsp;)</p>
        <p>
          {handleSplitWords(
            "Here's what my peers have to say about our collaborative experience together /",
            'reviews--heading'
          )}
        </p>
      </div>

      {reviewsData.map((element: TReviewsData) => (
        <ReviewsCard data={element} key={element.id} />
      ))}
      <Reveal target="#reviews--heading" preset="words" />
      <Reveal target="[data-review-card]" preset="fadeUp" each />
    </section>
  );
};

export default Reviews;
