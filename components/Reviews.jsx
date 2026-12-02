"use client";

import data from "@/lib/data";
import { useLang } from "./LanguageProvider";
import Reveal from "./Reveal";
import { ArrowUpRight, Check, Google, Info, Star } from "./Icons";

export default function Reviews() {
  const { lang, t } = useLang();

  return (
    <section className="section section--line" id="reviews" aria-labelledby="reviews-title">
      <div className="shell">
        <Reveal className="section__head section__head--split reviews__head">
          <div className="section__head" style={{ marginBottom: 0 }}>
            <p className="eyebrow">
              <span className="eyebrow__dot" aria-hidden="true" />
              {lang === "gu" ? "Google રિવ્યુ" : "Google Reviews"}
            </p>
            <h2 className="title" id="reviews-title">
              {t.reviews.title}
            </h2>
            <p className="lede">{t.reviews.intro}</p>
          </div>

          <div className="rating-panel">
            <a
              className="rating-card rating-card--interactive"
              href={data.location.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="Open Google Maps reviews"
            >
              <span className="rating-card__google-icon">
                <Google size={28} />
              </span>
              <div className="rating-card__content">
                <div className="rating-card__top">
                  <span className="rating-card__score">{data.business.rating.google}</span>
                  <span className="stars" role="img" aria-label={t.reviews.ratingLabel}>
                    {[0, 1, 2, 3].map((index) => (
                      <Star key={index} size={13} />
                    ))}
                    <Star size={13} filled={false} />
                  </span>
                </div>
                <span className="rating-card__meta">
                  <b>{t.reviews.google}</b>
                  <span>{t.reviews.googleMeta}</span>
                </span>
              </div>
              <ArrowUpRight size={16} className="rating-card__arrow" />
            </a>

            <a
              className="rating-card rating-card--interactive"
              href={data.ordering[0].url}
              target="_blank"
              rel="noopener noreferrer"
              title="View on Zomato"
            >
              <div className="rating-card__content">
                <div className="rating-card__top">
                  <span className="rating-card__score">{data.business.rating.zomato}</span>
                  <span className="stars" role="img" aria-label="4.1 on Zomato">
                    {[0, 1, 2, 3].map((index) => (
                      <Star key={index} size={13} />
                    ))}
                    <Star size={13} filled={false} />
                  </span>
                </div>
                <span className="rating-card__meta">
                  <b>{t.reviews.zomato}</b>
                  <span>{t.reviews.zomatoMeta}</span>
                </span>
              </div>
              <ArrowUpRight size={16} className="rating-card__arrow" />
            </a>
          </div>
        </Reveal>

        <div className="reviews__grid">
          {data.reviews.map((review, index) => (
            <Reveal as="article" className="review" key={review.name.en} delay={index * 70}>
              <div className="review__header">
                <div className="review__stars" aria-label={`${review.rating || 5} stars`}>
                  {[...Array(Math.floor(review.rating || 5))].map((_, i) => (
                    <Star key={i} size={13} />
                  ))}
                  {review.rating % 1 !== 0 && <Star size={13} filled={false} />}
                </div>
                <span className="review__badge-google">
                  <Google size={12} />
                  <span>Google</span>
                </span>
              </div>
              <p className="review__quote">{review.quote[lang]}</p>
              <div className="review__foot">
                <span className="review__name">
                  <span className="review__avatar" aria-hidden="true">
                    {review.name[lang].slice(0, 1)}
                  </span>
                  <span>
                    <b>{review.name[lang]}</b>
                    <small className="review__verified">
                      <Check size={11} /> {lang === "gu" ? "સत्याપિત ગ્રાહક" : "Verified Google Guest"}
                    </small>
                  </span>
                </span>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="reviews__actions" delay={180}>
          <a
            className="btn btn--primary btn--sm"
            href={data.location.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Google size={16} />
            {t.reviews.viewGoogle}
            <ArrowUpRight size={14} />
          </a>
          <p className="note" style={{ margin: 0 }}>
            <Info size={16} />
            {t.reviews.sampleNote}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
