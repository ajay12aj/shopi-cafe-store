
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Coffee,
  Heart,
  Leaf
} from "lucide-react";

const About = () => {
  return (
    <main className="page-shell about-page">

      <section className="about-hero">
        <span className="eyebrow">A LITTLE ABOUT US</span>

        <h1>
          Good coffee.
          <br />
          <span>Good moments.</span>
        </h1>

        <p>
          We believe the best moments often begin with a simple cup
          of coffee. That's the feeling we're here to share.
        </p>
      </section>

      <section className="story-layout">

        <div className="story-image">
          <img
            src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=1200"
            alt="Barista carefully preparing fresh coffee"
            loading="lazy"
          />
        </div>

        <div className="story-content">
          <span className="eyebrow">OUR STORY</span>

          <h2>It started with a love for the little things.</h2>

          <p>
            A freshly brewed cup, the smell of roasted beans,
            conversations that last a little longer. We wanted
            to bring all these simple experiences together.
          </p>

          <p>
            That's why we created a collection of carefully selected
            coffee, tea and brewing essentials. Products that bring
            quality and a little joy to everyday routines.
          </p>

          <p>
            Whether you're a curious beginner or someone who knows
            exactly how they like their espresso, there's something
            here for your coffee ritual.
          </p>

          <Link to="/menu" className="button button--primary">
            Explore our collection
            <ArrowRight size={17} />
          </Link>
        </div>

      </section>

      <section className="section about-values-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">WHAT MATTERS TO US</span>
            <h2>Made with a little more thought.</h2>
          </div>
        </div>

        <div className="value-grid">

          <article className="value-item">
            <Coffee size={29} />

            <h3>Quality first</h3>

            <p>
              We focus on products selected for their flavour,
              usefulness and everyday quality.
            </p>
          </article>

          <article className="value-item">
            <Leaf size={29} />

            <h3>Thoughtful choices</h3>

            <p>
              We believe good products should be chosen carefully,
              with attention to their origin and experience.
            </p>
          </article>

          <article className="value-item">
            <Heart size={29} />

            <h3>Made for everyone</h3>

            <p>
              From your first brew to your favourite ritual,
              good coffee should feel welcoming to everyone.
            </p>
          </article>

        </div>
      </section>

      <section className="about-cta">
        <div>
          <span className="eyebrow">YOUR NEXT CUP STARTS HERE</span>

          <h2>Find something you'll love.</h2>

          <p>
            Explore our collection and make your everyday coffee
            a little more special.
          </p>
        </div>

        <Link to="/menu" className="button button--light">
          Shop collection
          <ArrowRight size={17} />
        </Link>
      </section>

    </main>
  );
};

export default About;
