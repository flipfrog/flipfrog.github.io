import { Fragment } from 'react';
import { certificates } from '@/data/certificates';
import ExternalLink from './ExternalLink';

export default function Achievements() {
  return (
    <section className="resume-section p-3 p-lg-5 d-flex align-items-center" id="awards">
      <div className="w-100">
        <h2 className="mb-5">🍒Achievements</h2>
        <ul className="fa-ul mb-0">
          <li>
            <i className="fa-li fa fa-book text-warning" />
            TOEIC Score 855
          </li>
          <li>
            <i className="fa-li fa fa-database text-warning" />
            Oracle 9i Platinum（古・・・）
          </li>
          <li>
            <i className="fa-li fa fa-book text-warning" />
            Coursera(オンライン講座)での修了講座
            <br />
            {certificates.map(({ name, url, courses }) => (
              <Fragment key={url}>
                <ExternalLink href={url}>
                  <i className="fa fa-robot" /> {name}
                </ExternalLink>
                {courses ? (
                  <ul className="fa-ul">
                    {courses.map((course) => (
                      <li key={course.url}>
                        <ExternalLink href={course.url}>{course.name}</ExternalLink>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <br />
                )}
              </Fragment>
            ))}
          </li>
        </ul>
      </div>
    </section>
  );
}
