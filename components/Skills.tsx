import { type Skill, skills } from '@/data/skills';
import ExternalLink from './ExternalLink';

const MAX_STARS = 5;

function SkillName({ skill }: { skill: Skill }) {
  return (
    <>
      {skill.image && (
        <i className="mr-2">
          <img alt="" src={skill.image} width={16} height={16} />
        </i>
      )}
      {skill.icon && <i className={`${skill.icon} mr-2`} aria-hidden="true" />}
      {skill.url ? <ExternalLink href={skill.url}>{skill.name}</ExternalLink> : skill.name}
    </>
  );
}

function Stars({ count }: { count: number }) {
  return (
    <span role="img" aria-label={`${count} / ${MAX_STARS}`}>
      {Array.from({ length: MAX_STARS }, (_, i) => (
        <i className={`${i < count ? 'fas' : 'far'} fa-star`} key={i} />
      ))}
    </span>
  );
}

export default function Skills() {
  return (
    <section className="resume-section p-3 p-lg-5 d-flex align-items-center" id="skills">
      <div className="w-100">
        <h2 className="mb-5">🚀Skills</h2>
        <div className="subheading mb-3">Languages &amp; Frame Works</div>
        <table>
          <tbody>
            {skills.map((skill) => (
              <tr key={skill.name}>
                <td>
                  <SkillName skill={skill} />
                </td>
                <td>
                  &nbsp;
                  <Stars count={skill.stars} />
                </td>
                {skill.links?.map(({ url, label }) => (
                  <td key={url}>
                    <ExternalLink href={url}>{label}</ExternalLink>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
