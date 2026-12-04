import { ArrowRight } from "@/components/icons";
import { CourseCard } from "@/components/course-card";
import { SectionHeading } from "@/components/section-heading";
import { courses, nismModules } from "@/data/site-content";

export function CoursesSection() {
  return (
    <section className="courses-section section-pad" id="courses">
      <div className="page-shell">
        <div className="courses-heading-row">
          <SectionHeading
            eyebrow="OUR COURSES"
            title={
              <>
                Structured learning for <span>real market experience</span>
              </>
            }
          >
            Choose a learning path that suits your goals, from market
            fundamentals to advanced concepts.
          </SectionHeading>
          <a className="text-link" href="#enquire">
            View All Courses <ArrowRight size={15} />
          </a>
        </div>

        <div className="course-program-panel">
          <div className="courses-board">
            <div className="pro-trader-panel">
              <h2 className="course-display-title">
                <span>Pro Trader</span> Module
              </h2>
              <div className="pro-module-list">
                {courses.map((course) => (
                  <CourseCard key={course.number} course={course} />
                ))}
              </div>
            </div>

            <div className="nism-panel">
              <h2 className="course-display-title">
                <span>NISM Certification</span> Module
              </h2>
              <ol className="nism-list">
                {nismModules.map((module, index) => (
                  <li key={module}>
                    <span>{index + 1}</span>
                    <b>{module}</b>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <a
            className="course-offer"
            href="#enquire"
            aria-label="Enquire about the Technical Analysis crash course for 999 rupees"
          >
            <span className="course-offer__copy">
              Crash Course: <b>Technical Analysis Module</b> - Only <strong>₹999/-</strong>
            </span>
            <span className="course-offer__badge">
              <b>SPECIAL</b>
              <b>OFFER</b>
            </span>
            <ArrowRight className="course-offer__arrow" size={20} />
          </a>
        </div>
      </div>
    </section>
  );
}
