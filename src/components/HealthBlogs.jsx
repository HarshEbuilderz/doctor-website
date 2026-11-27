
const blogs = [
  {
    id: 1,
    title: "Managing Anxiety in the Digital Age: Expert Strategies",
    description:
      "Mental health professionals share effective techniques for managing anxiety in our increasingly connected world.",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800",
    link: "#",
  },
  {
    id: 2,
    title: "10 Essential Heart Health Tips for a Stronger Tomorrow",
    description:
      "Discover evidence-based strategies to maintain cardiovascular health and prevent heart disease with these expert-recommended lifestyle changes.",
    image:
      "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=800",
    link: "#",
  },
  {
    id: 3,
    title: "The Mediterranean Diet: Science-Backed Benefits for Longevity",
    description:
      "Explore the research behind the Mediterranean diet and learn how this eating pattern can improve your health and increase longevity.",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800",
    link: "#",
  },
  {
    id: 4,
    title: "Understanding Childhood Nutrition: A Parent's Complete Guide",
    description:
      "Learn everything you need to know about feeding your child properly, from toddlerhood through adolescence, with expert pediatric nutrition advice.",
    image:
      "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=800",
    link: "#",
  },
  {
    id: 5,
    title: "Exercise and Mental Health: The Mind-Body Connection",
    description:
      "Discover how physical activity impacts mental wellbeing and learn to use exercise as a tool for better mental health.",
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800",
    link: "#",
  },
];

const HealthBlogs = () => {
  return (
    <section className="w-full bg-white py-16 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto">

        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#10243e] mb-4">
            Health Blogs
          </h2>

          <p className="text-gray-600 text-base sm:text-lg">
            Stay informed with expert healthcare insights and the latest
            medical information.
          </p>
        </div>

        {/* Blog Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {blogs.map((blog) => (
            <article
              key={blog.id}
              className="bg-white rounded-xl overflow-hidden shadow-md
                         hover:shadow-xl transition-shadow duration-300
                         border border-gray-100 flex flex-col"
            >
              {/* Blog Image */}
              <div className="w-full h-52 overflow-hidden">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-full object-cover
                             hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Blog Content */}
              <div className="p-6 flex flex-col flex-grow">

                <h3 className="text-lg font-semibold text-[#10243e]
                               leading-7 mb-2">
                  {blog.title}
                </h3>

                <p className="text-sm text-[#53677f] leading-[1.4rem] mb-4">
                  {blog.description}
                </p>

                {/* Read More */}
                <div className="mt-auto border-t border-gray-100 pt-4">
                  <a
                    href={blog.link}
                    className="flex items-center justify-between
                               text-blue-600 text-sm font-medium
                               hover:text-blue-800 transition-colors"
                  >
                    <span>Read More</span>

                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </a>
                </div>

              </div>
            </article>
          ))}

        </div>
      </div>
    </section>
  );
};

export default HealthBlogs;
