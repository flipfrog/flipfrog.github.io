import ExternalLink from './ExternalLink';

export default function About() {
  return (
    <section className="resume-section p-3 p-lg-5 d-flex align-items-center" id="about">
      <div className="w-100">
        <h1 className="mb-3">
          <img
            className="img-fluid rounded-circle mx-sm-1 mb-2"
            style={{ width: 50, height: 50 }}
            src="/img/arduboy.png"
            alt=""
          />{' '}
          flipfrog
        </h1>
        <div className="subheading mb-5">
          💁愛知のソフトウェアエンジニア
          <br />
          <small>K.Oda, A Software Engineer in Aichi Japan</small>
        </div>
        <div className="col-md-11">
          <div className="social-icons">
            <ExternalLink href="https://github.com/flipfrog/" aria-label="GitHub">
              <i className="fab fa-github" />
            </ExternalLink>{' '}
            <ExternalLink
              href="https://qiita.com/flipfrog"
              style={{ backgroundColor: 'transparent', width: '4.3em' }}
            >
              <img style={{ height: 45 }} alt="Qiita" src="/img/logo-background-color.png" />
            </ExternalLink>{' '}
            <ExternalLink href="https://unknownspace.hatenablog.com/" style={{ backgroundColor: 'transparent' }}>
              <img style={{ height: 45 }} alt="はてなブログ" src="/img/hatenablog-logotype.svg" />
            </ExternalLink>
          </div>
          <div style={{ marginTop: '1rem' }}>
            <a href="mailto:flipkaelu@gmail.com">
              <i className="fa fa-envelope" style={{ paddingRight: '0.5rem' }} aria-hidden="true" />
              flipkaelu@gmail.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
