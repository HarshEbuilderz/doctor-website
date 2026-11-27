import { useState } from "react";
import { ArrowRight, ArrowUpRight, BookOpen } from "lucide-react";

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

const HealthBlogs = ({ onBlogClick }) => {
  const [activeId, setActiveId] = useState(blogs[0].id);
  const activeBlog = blogs.find((b) => b.id === activeId) || blogs[0];

  return (
    <section id="health-blogs" className="py-14 md:py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Clean Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#fff1eb] dark:bg-[#251f33] text-[#e85d3f] text-xs font-semibold">
              <BookOpen size={13} />
              Health Insights
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-[#1a1625] dark:text-white">
              Health Blogs
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base text-[#5b536b] dark:text-slate-400">
            Stay informed with expert healthcare insights and the latest medical
            information.
          </p>
        </div>

        {/* Interactive Spotlight + Compact Article List */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Featured Story Spotlight */}
          <article className="lg:col-span-6 rounded-3xl bg-white dark:bg-[#1a1625] border border-orange-100 dark:border-[#2c253d] overflow-hidden flex flex-col shadow-sm">
            <div className="h-64 sm:h-72 overflow-hidden">
              <img
                src={activeBlog.image}
                alt={activeBlog.title}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>

            <div className="p-6 sm:p-8 flex flex-col flex-grow justify-between">
              <div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-[#1a1625] dark:text-white leading-snug">
                  {activeBlog.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#5b536b] dark:text-slate-300 leading-relaxed">
                  {activeBlog.description}
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-orange-100/80 dark:border-[#2c253d]">
                <a
                  href={activeBlog.link}
                  onClick={(e) => {
                    if (activeBlog.link === "#") e.preventDefault();
                    onBlogClick?.(activeBlog.title);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#e85d3f] hover:bg-[#d14c30] text-white text-sm font-semibold transition-colors"
                >
                  <span>Read More</span>
                  <ArrowRight size={16} />
                </a>
              </div>
            </div>
          </article>

          {/* Right: Clean Selectable List of All 5 Articles */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-3">
            {blogs.map((blog) => {
              const isSelected = blog.id === activeBlog.id;
              return (
                <div
                  key={blog.id}
                  onClick={() => setActiveId(blog.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveId(blog.id);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  className={`group flex items-center gap-4 p-3.5 rounded-2xl border transition-all cursor-pointer ${
                    isSelected
                      ? "bg-[#fff3ea] dark:bg-[#251f33] border-[#e85d3f] shadow-xs"
                      : "bg-white dark:bg-[#1a1625] border-orange-100 dark:border-[#2c253d] hover:border-orange-300 dark:hover:border-[#42375a]"
                  }`}
                >
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover shrink-0"
                  />

                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm sm:text-base font-bold text-[#1a1625] dark:text-white leading-snug line-clamp-2">
                      {blog.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#6b6378] dark:text-slate-400 line-clamp-1">
                      {blog.description}
                    </p>
                  </div>

                  <a
                    href={blog.link}
                    aria-label={`Read more about ${blog.title}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (blog.link === "#") e.preventDefault();
                      setActiveId(blog.id);
                      onBlogClick?.(blog.title);
                    }}
                    className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                      isSelected
                        ? "bg-[#e85d3f] text-white"
                        : "bg-[#fffaf5] dark:bg-[#2c253d] text-[#1a1625] dark:text-white group-hover:bg-[#e85d3f] group-hover:text-white"
                    }`}
                  >
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HealthBlogs;
