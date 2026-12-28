'use client';

import Image from "next/image";
import Link from "next/link";
import PropTypes from "prop-types";
import { motion } from "framer-motion";
import { fadeIn } from "../../../../motion/motion";
import {
  floatFromDownPreTitle,
  floatFromDownMainTitle,
} from "../../../../motion/home-sections";
import { Hero, EventOverview, Details } from "../../../components/Events";
import MapDisplay from "../../../components/Location/MapDisplay";
import AdditionalCostsCard from "../../../components/Events/pricing/AdditionalCostsCard";
import {
  summer2027Hero,
  summer2027Intro,
  summer2027Overview,
summer2027Details,
  summer2027DetailsImages,
  summer2027Plans,
  summer2027PlansOutro,
  summer2027Practical,
  summer2027Photos,
  summer2027Pricing,
  summer2027Contact,
} from "../../../../data/mt-olympus-summer-2027";
import "@/src/scss/pages/Landing.scss";
import "@/src/scss/pages/events/UpcomingRetreat.scss";

const SectionHeader = ({ pretitle, title, id }) => (
  <div className="retreat__header">
    <motion.p
      className="retreat__pretitle"
      variants={floatFromDownPreTitle}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true }}
    >
      {pretitle}
    </motion.p>
    <motion.h2
      id={id}
      className="retreat__title"
      variants={floatFromDownMainTitle}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true }}
    >
      {title}
    </motion.h2>
  </div>
);

const PlanBlock = ({ plan, imageLeft }) => (
  <motion.article
    className={`retreat-plan ${imageLeft ? "retreat-plan--image-left" : ""}`}
    aria-labelledby={`${plan.id}-title`}
    variants={fadeIn}
    initial="initial"
    whileInView="animate"
    viewport={{ once: true }}
  >
    <div className="retreat-plan__media">
      <Image
        src={plan.image}
        alt={plan.imageAlt}
        className="retreat-plan__image"
        sizes="(min-width: 1200px) 45vw, 90vw"
      />
    </div>
    <div className="retreat-plan__body">
      <p className="retreat-plan__label">{plan.label}</p>
      <h3 id={`${plan.id}-title`} className="retreat-plan__title">{plan.title}</h3>
      <p className="retreat-plan__tagline">{plan.tagline}</p>
      <p className="retreat-plan__summary">{plan.summary}</p>

      {plan.points && (
        <ul className="retreat-plan__list">
          {plan.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      )}

      {plan.days && (
        <details className="retreat-plan__days">
          <summary className="retreat-plan__days-toggle">See the day-by-day route</summary>
          {plan.days.map((day) => (
            <div key={day.title} className="retreat-plan__day">
              <h4 className="retreat-plan__day-title">{day.title}</h4>
              <ul className="retreat-plan__list">
                {day.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </details>
      )}
    </div>
  </motion.article>
);

SectionHeader.propTypes = {
  pretitle: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  id: PropTypes.string.isRequired,
};

PlanBlock.propTypes = {
  imageLeft: PropTypes.bool,
  plan: PropTypes.shape({
    id: PropTypes.string.isRequired,
    label: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    tagline: PropTypes.string.isRequired,
    image: PropTypes.object.isRequired,
    imageAlt: PropTypes.string.isRequired,
    summary: PropTypes.string.isRequired,
    points: PropTypes.arrayOf(PropTypes.string),
    days: PropTypes.arrayOf(
      PropTypes.shape({
        title: PropTypes.string.isRequired,
        points: PropTypes.arrayOf(PropTypes.string).isRequired,
      })
    ),
  }).isRequired,
};

const MtOlympusSummer2027 = () => {
  return (
    <div className="landing landing--footer-gap">
      <Hero
        image={summer2027Hero.image}
        locationTitle={summer2027Hero.locationTitle}
        date={summer2027Hero.date}
        p1={summer2027Hero.p1}
        p2={summer2027Hero.p2}
        slider={false}
      />

      {/* Welcome */}
      <section className="retreat retreat--to-sky" aria-labelledby="retreat-welcome">
        <SectionHeader pretitle="A welcome" title="Note" id="retreat-welcome" />
        <div className="retreat-intro">
          <motion.div
            className="retreat-intro__media"
            variants={fadeIn}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <Image
              src={summer2027Intro.image}
              alt={summer2027Intro.imageAlt}
              className="retreat-intro__image"
              sizes="(min-width: 1200px) 45vw, 90vw"
            />
          </motion.div>
          <motion.div
            className="retreat-intro__text"
            variants={fadeIn}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {summer2027Intro.paragraphs.map((paragraph, index) => (
              <div key={paragraph}>
                <p>{paragraph}</p>
                {index === 0 && (
                  <p className="retreat-intro__link-row">
                    <Link href={summer2027Intro.communityLink.href} className="retreat-intro__link">
                      {summer2027Intro.communityLink.text}
                    </Link>
                  </p>
                )}
              </div>
            ))}
            <div className="retreat-intro__highlight">
              <h3 className="retreat-intro__highlight-title">{summer2027Intro.highlight.title}</h3>
              <p>{summer2027Intro.highlight.text}</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* What to expect */}
      <EventOverview
        title="A retreat from us, for us."
        mainTitle="What to expect"
        overviewData={summer2027Overview}
      />

      {/* At a glance */}
      <Details
        title="The retreat"
        mainTitle="At a glance"
        details={summer2027Details}
        images={summer2027DetailsImages}
        bgColor="plain"
        titleColor="blue"
      />

      {/* Plans */}
      <section className="retreat" aria-labelledby="retreat-plans">
        <SectionHeader pretitle="5 to 7 days on the mountain" title="What we’ll do" id="retreat-plans" />
        <div className="retreat-plans">
          {summer2027Plans.map((plan, index) => (
            <PlanBlock key={plan.id} plan={plan} imageLeft={index % 2 === 1} />
          ))}
        </div>
        <ul className="retreat-notes">
          {summer2027PlansOutro.map((note) => (
            <li key={note}>➤ {note}</li>
          ))}
        </ul>
      </section>

      {/* Practical information */}
      <section className="retreat retreat--to-sky" aria-labelledby="retreat-practical">
        <SectionHeader pretitle="Good to know" title="Travel and stay" id="retreat-practical" />
        <div className="retreat-practical">
          {summer2027Practical.map((item) => (
            <motion.div
              key={item.title}
              className="retreat-practical__item"
              variants={fadeIn}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
            >
              <h3 className="retreat-practical__title">{item.title}</h3>
              <p>{item.text}</p>
              {item.map && (
                <div className="retreat-practical__map">
                  <MapDisplay
                    locationData={item.map}
                    zoom={11}
                    width="100%"
                    widthMd="100%"
                    widthLg="100%"
                    widthXl="100%"
                    height="300px"
                    heightMd="300px"
                    heightLg="300px"
                    heightXl="300px"
                  />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </section>

      {/* Pricing: only the header and the list of what's included */}
      <section className="pricing" aria-labelledby="pricing-title">
        <div className="pricing__header">
          <motion.p
            className="pricing__pretitle"
            variants={floatFromDownPreTitle}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            Details about the
          </motion.p>
          <motion.h2
            id="pricing-title"
            className="pricing__title"
            style={{ textShadow: "2px 2px 3px rgba(0,0,0, 0.3)" }}
            variants={floatFromDownMainTitle}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            Pricing
          </motion.h2>
        </div>
        <motion.div
          className="pricing__additional"
          variants={fadeIn}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {summer2027Pricing.included.map((item, index) => (
            <AdditionalCostsCard key={item.description} index={index} {...item} />
          ))}
        </motion.div>
      </section>

      {/* Photos */}
      <section className="retreat" aria-labelledby="retreat-photos">
        <SectionHeader pretitle="From our past retreats" title="A taste of the mountain" id="retreat-photos" />
        <ul className="retreat-photos">
          {summer2027Photos.map((photo) => (
            <li key={photo.alt} className="retreat-photos__item">
              <Image
                src={photo.image}
                alt={photo.alt}
                className="retreat-photos__image"
                sizes="(min-width: 1200px) 25vw, (min-width: 600px) 50vw, 100vw"
              />
            </li>
          ))}
        </ul>
      </section>

      {/* Get in touch */}
      <section className="retreat retreat--closing" aria-labelledby="retreat-contact">
        <SectionHeader pretitle="Interested?" title="Join us" id="retreat-contact" />
        <p className="retreat__lead">
          If you&apos;d like to join, or have any questions, we&apos;d love to
          hear from you. The quickest way to reach us is to{" "}
          <a
            href={`https://wa.me/${summer2027Contact.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="retreat__link"
          >
            message {summer2027Contact.name} on WhatsApp
            <span className="visually-hidden"> (opens in a new tab)</span>
          </a>{" "}
          ({summer2027Contact.displayNumber}).
        </p>
        <p className="retreat__lead retreat__lead--small">
          You can also use our contact form or find out more about Life Goats
          on the rest of our website.
        </p>
        <div className="retreat__actions">
          <Link href="/contact" className="retreat__cta">Get in touch</Link>
          <Link href="/" className="retreat__cta retreat__cta--secondary">About Life Goats</Link>
        </div>
        <p className="retreat__signature">With love, Anastasia and Maria</p>
      </section>
    </div>
  );
};

export default MtOlympusSummer2027;
