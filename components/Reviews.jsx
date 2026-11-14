"use client";

import data from "@/lib/data";
import { useLang } from "./LanguageProvider";
import Reveal from "./Reveal";
import { Info, Star } from "./Icons";

export default function Reviews() {
  const { lang, t } = useLang();

  return (
    <section className="section section--line" id="reviews" aria-labelledby="reviews-title">
      <div className="shell">
        <Reveal className="section__head section__head--split reviews__head">
          <div className="section__head" style={{ marginBottom: 0 }}>
            <p className="eyebrow">
              <span className="eyebrow__dot" aria-hidden="true" />
              {lang === "mr" ? "अभिप्राय" : "Reviews"}
            </p>
            <h2 className="title" id="reviews-title">
              {t.reviews.title}
            </h2>
            <p className="lede">{t.reviews.intro}</p>
          </div>

          <div className="rating-panel">
            <div className="rating-card">
              <span className="rating-card__score">{data.business.rating.google}</span>
              <span className="rating-card__meta">
                <b>{t.reviews.google}</b>
                <span>{t.reviews.googleMeta}</span>
                <span className="stars" role="img" aria-label={t.reviews.ratingLabel}>
                  {[0, 1, 2, 3].map((index) => (
                    <Star key={index} size={11} />
                  ))}
                  <Star size={11} filled={false} />
                </span>
              </span>
            </div>
            <div className="rating-card">
              <span className="rating-card__score">{data.business.rating.zomato}</span>
              <span className="rating-card__meta">
                <b>{t.reviews.zomato}</b>
                <span>{t.reviews.zomatoMeta}</span>
              </span>
            </div>
          </div>
        </Reveal>

        <div className="reviews__grid">
          {data.reviews.map((review, index) => (
            <Reveal as="article" className="review" key={review.name.en} delay={index * 70}>
              <span className="review__mark" aria-hidden="true">
                “
              </span>
              <p className="review__quote">{review.quote[lang]}</p>
              <div className="review__foot">
                <span className="review__name">
                  <span className="review__avatar" aria-hidden="true">
                    {review.name[lang].slice(0, 1)}
                  </span>
                  {review.name[lang]}
                </span>
                {review.sample && (
                  <span className="pill-sample">{t.reviews.sampleBadge}</span>
                )}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="note" as="p" style={{ marginTop: "1.25rem" }}>
          <Info size={17} />
          {t.reviews.sampleNote}
        </Reveal>
      </div>
    </section>
  );
}
