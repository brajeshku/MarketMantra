import Image from "next/image";
import type { Course } from "@/data/site-content";
import { publicAsset } from "@/lib/public-asset";

export function CourseCard({ course }: { course: Course }) {
  return (
    <article className="course-module-card">
      <div className="course-module-card__image">
        <Image
          src={publicAsset(course.image)}
          alt=""
          fill
          sizes="(max-width: 860px) 42vw, 15vw"
        />
      </div>
      <div className="course-module-card__content">
        <span className="course-module-card__tag">{course.moduleLabel}</span>
        <h3>{course.title}</h3>
        <p>{course.courseSummary}</p>
      </div>
    </article>
  );
}
