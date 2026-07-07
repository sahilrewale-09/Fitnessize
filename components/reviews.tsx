import { Reveal } from '@/components/reveal'

export function Reviews() {
  const reviews = [
    {
      author: 'Yash Amate',
      text: 'Fitnessize is an excellent gym. Equipment is well-maintained and atmosphere is motivating. Special mention to Mr. Santosh Futak.',
      rating: 5,
    },
    {
      author: 'Om Barot',
      text: 'The trainers are super supportive — Avinash sir and Santosh sir always pushing me to reach my goals. Equipment is top-notch.',
      rating: 5,
    },
    {
      author: 'Monish Davalia',
      text: 'Great gym for anyone serious about health. Modern equipment, well-maintained, friendly trainers for beginners and experienced athletes.',
      rating: 5,
    },
  ]

  return (
    <section id="reviews" className="py-20 bg-[#0a0a0a] px-4">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <h2 className="text-4xl md:text-5xl font-black text-center mb-16 text-white">
            Member <span className="text-[#FFE033]">Reviews</span>
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <Reveal key={index} delay={index * 110}>
              <div className="bg-[#111111] p-8 rounded-lg border border-[#FFE033]/20 hover:border-[#FFE033]/50 transition-all hover:shadow-lg hover:shadow-[#FFE033]/10 h-full">
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <span key={i} className="text-[#FFE033] text-xl">
                      ⭐
                    </span>
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-gray-300 mb-4 leading-relaxed italic">"{review.text}"</p>

                {/* Author */}
                <p className="text-white font-bold">— {review.author}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Google Reviews CTA */}
        <Reveal>
          <div className="text-center mt-12">
            <a
              href="https://search.google.com/local/reviews?placeid=ChIJl9eUM-a35zsRpQ6wMa6fAt4"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-3 bg-[#FFE033] text-[#080808] font-bold rounded-lg hover:bg-[#FFD700] hover:scale-[1.03] transition-all"
            >
              Read All 217+ Google Reviews
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
