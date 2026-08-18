import { notFound } from 'next/navigation';
import Link from 'next/link';
import styles from './page.module.css';

type BlogPost = {
  title: string;
  date: string;
  readTime: string;
  image: string;
  content: string;
};

const BLOG_POSTS: Record<string, BlogPost> = {
  'on-fermentation': {
    title: 'On Fermentation',
    date: 'December 2024',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800&q=80',
    content: `Time is not an ingredient. It is the process itself.

Thirty-six hours minimum. Forty-eight for rye. No shortcuts. No accelerants. The culture decides when it is ready, not the clock.

This is not patience. This is respect for biology.

The dough tells you. The surface tension changes. The smell shifts from sharp to round. The bubbles grow slow and deliberate, not frantic.

If you rush it, the bread knows. The crumb will be tight. The flavor will be thin. The crust will lack depth.

Fermentation is not waiting. It is transformation. Flour and water become something that did not exist before. Sugars break down. Acids develop. Structure builds from within.

We do not make this happen. We create the conditions and step back.

This is the work.`
  },
  'three-ingredients': {
    title: 'Three Ingredients Only',
    date: 'November 2024',
    readTime: '3 min read',
    image: 'https://images.unsplash.com/photo-1585478259715-876acc5be8eb?w=800&q=80',
    content: `Organic flour. Water. Salt. Everything else is noise.

This is not minimalism. This is clarity.

The flour must be organic. Not for marketing. For consistency. Industrial flour is engineered for volume, not for fermentation. The proteins behave differently. The culture struggles.

Water must be filtered. Chlorine kills the culture. Minerals affect pH. This is not optional.

Salt is sea salt. Not iodized. Not processed. The crystals dissolve slowly. They regulate fermentation. They strengthen gluten. They deepen flavor.

Three ingredients. No yeast. No sugar. No oil. No additives. No improvers.

If you need more than three ingredients, you are compensating for something. We are not.`
  },
  'the-ear': {
    title: 'The Ear',
    date: 'October 2024',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=800&q=80',
    content: `A proper score is not decoration. It controls expansion. It reveals structure. It earns its place.

The ear forms when steam escapes through the score line during the first minutes in the oven. The dough springs upward. The crust lifts and curls.

This only happens if the score is deep enough, angled correctly, and timed precisely.

Too shallow, and nothing happens. Too deep, and the loaf collapses. Too late, and the crust has already set.

The ear is proof of timing. Proof of heat. Proof of attention.

It is not about aesthetics. It is about understanding what the dough needs and giving it exactly that. Nothing more. Nothing less.`
  },
  'before-trends': {
    title: 'Before Trends',
    date: 'September 2024',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1586444248902-2f64eddc13df?w=800&q=80',
    content: `We were baking sourdough when it was necessity, not fashion. The work has not changed.

Before Instagram. Before artisan became a marketing term. Before sourdough was a trend.

There was just bread. And the people who knew how to make it.

The process was the same then as it is now. Flour. Water. Salt. Time. Heat. Hands.

What has changed is the noise around it. The performance. The branding. The need to explain what should be self-evident.

Good bread does not need a story. It needs skill. It needs discipline. It needs respect for the process.

Trends come and go. Systems scale and collapse. What remains is the work itself.

We are still here. Doing what we have always done. Quietly. Consistently. Without apology. This is not new. This is continuation.`
  },
  'heat-and-steam': {
    title: 'Heat and Steam',
    date: 'August 2024',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1598373182133-52452f7691ef?w=800&q=80',
    content: `The oven knows. Temperature and humidity are not variables—they are requirements.

Four hundred and fifty degrees. Steam for the first twelve minutes. Then dry heat. This is not negotiable.

The steam keeps the crust soft during oven spring. It allows the dough to expand fully before the exterior sets. Without it, the crust hardens too quickly. The loaf stays small. Dense. Constrained.

After twelve minutes, the steam must go. The crust needs to dry. To caramelize. To develop color and depth.

Too much steam, and the crust stays pale and soft. Too little, and it cracks in the wrong places.

The oven does not forgive imprecision. It reveals it.

Every loaf is a record of what happened inside. The temperature. The timing. The steam. The hands that shaped it. The oven knows. And the bread tells the truth.`
  },
  'legacy': {
    title: 'Legacy',
    date: 'July 2024',
    readTime: '7 min read',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=800&q=80',
    content: `This is the work of Joe. I am simply continuing it. The bread does not care who holds the peel.

Joe Guimaraes spent over thirty years in kitchens. Bakeries. Production lines. He understood scale. He understood consistency. He understood what it meant to show up every day and do the work.

He did not talk about craft. He practiced it. He did not chase trends. He outlasted them. He did not need recognition. He had respect.

When I shape a loaf, I am using his hands. When I score the dough, I am following his rhythm. When I pull bread from the oven, I am continuing a conversation that started decades before I was born.

This is not my work. This is our work.

The bread does not care about names. It cares about time. Temperature. Tension. Respect.

Joe understood that. I am learning it. This is legacy. Not inheritance. Not ownership. Continuation. The work goes on.`
  }
};

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = BLOG_POSTS[params.slug];
  
  if (!post) {
    notFound();
  }

  const paragraphs = post.content.trim().split('\n\n');

  return (
    <main className={styles.article}>
      <Link href="/notes" className={styles.backLink}>
        ← All Notes
      </Link>

      <div className={styles.editorial}>
        <div className={styles.textColumn}>
          <div className={styles.meta}>
            <span>{post.date}</span>
            <span className={styles.dot}>•</span>
            <span>{post.readTime}</span>
          </div>
          
          <h1 className={styles.title}>{post.title}</h1>
          
          <div className={styles.body}>
            {paragraphs.map((paragraph: string, i: number) => (
              <p key={i} className={styles.paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className={styles.signature}>
            <div className={styles.signatureName}>Douglas Guimaraes</div>
            <div className={styles.signatureTitle}>Joe Puro Sourdough</div>
          </div>
        </div>

        <div className={styles.imageColumn}>
          <div 
            className={styles.featuredImage}
            style={{backgroundImage: `url(${post.image})`}}
          />
        </div>
      </div>
    </main>
  );
}
