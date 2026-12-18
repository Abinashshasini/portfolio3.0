import Image from 'next/image';
import Reveal from '@/components/motion/reveal';
import { handleSplitPhrase, handleSplitWords } from '@/utils/split';
import { reviewsData } from '@/utils';
import classes from './style.module.scss';

const pad = (n: number) => String(n).padStart(2, '0');

/** Only reviews the reviewer has signed off on */
const reviews = reviewsData.filter((item) => item.approved !== false);
const hasClientReview = reviews.some((item) => item.company !== 'Justdial');

/**
 * Reviews: what people I've shipped with say. Each quote is a figure with a
 * large signal quote mark, the words, and who said it (linked to their page).
 */
const Reviews = () => {
  return (
    <section className={`section-padding ${classes.container}`} id="reviews">
      <div className={classes.heading}>
        <div>
          <p className={`mono ${classes.eyebrow}`}>( reviews )</p>
          <h2 id="reviews_heading-title" aria-label="Kind words">
            {handleSplitPhrase('Kind words /', 'reviews_heading-title')}
            <sup className="mono">{pad(reviews.length)}</sup>
          </h2>
        </div>
        <p className={classes.intro}>
          {handleSplitWords(
            hasClientReview
              ? 'From people I’ve built with: teammates at Justdial and a founder whose site I made.'
              : 'From people I’ve built with at Justdial.',
            'reviews_heading-description'
          )}
        </p>
      </div>

      <ul className={classes.grid}>
        {reviews.map((item, index) => (
          <li key={item.id} data-review-card>
            <figure className={classes.card}>
              <div className={classes.cardTop}>
                <span className={classes.mark} aria-hidden="true">
                  “
                </span>
                <span className={`mono ${classes.index}`}>
                  {pad(index + 1)} / {pad(reviews.length)}
                </span>
              </div>
              <blockquote>
                <p>{item.review}</p>
              </blockquote>
              <figcaption className={classes.author}>
                <Image
                  src={item.photo}
                  alt=""
                  width={48}
                  height={48}
                  className={classes.avatar}
                />
                <span>
                  <a href={item.href} target="_blank" rel="noreferrer">
                    {item.name} <span aria-hidden="true">↗</span>
                  </a>
                  <span className={`mono ${classes.role}`}>
                    {item.role} · {item.company}
                  </span>
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <Reveal target="#reviews_heading-title" preset="letters" />
      <Reveal target="#reviews_heading-description" preset="words" />
      <Reveal target="[data-review-card]" preset="fadeUp" each />
    </section>
  );
};

export default Reviews;
