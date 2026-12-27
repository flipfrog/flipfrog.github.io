export type Skill = {
  name: string;
  /** Number of filled stars, out of 5. */
  stars: number;
  /** Font Awesome class names. */
  icon?: string;
  image?: string;
  url?: string;
  links?: { url: string; label: string }[];
};

export const skills: Skill[] = [
  { name: 'Next.js', image: '/img/next-js.svg', stars: 4 },
  { name: 'React Native', icon: 'fab fa-react', stars: 4 },
  { name: 'React', icon: 'fab fa-react', stars: 3 },
  { name: 'Vue.js', icon: 'fab fa-vuejs', stars: 3 },
  { name: 'Laravel', icon: 'fab fa-laravel', stars: 4 },
  { name: 'Ruby on Rails', stars: 3 },
  { name: 'Wordpress', icon: 'fab fa-wordpress', stars: 3 },
  { name: 'GitLab + GitFlow', icon: 'fab fa-gitlab', stars: 3 },
  { name: 'GitHub + GitHubFlow', icon: 'fab fa-github', stars: 3 },
  { name: 'iOS Dev', icon: 'fab fa-app-store-ios', stars: 3 },
  { name: 'Android Dev', icon: 'fab fa-android', stars: 2 },
  { name: 'Docker', stars: 4 },
  { name: 'Vagrant', stars: 3 },
  { name: 'Nginx', stars: 3 },
  { name: 'MySQL/Oracle', stars: 4 },
  { name: 'PostgreSQL', stars: 2 },
  { name: 'Tensorflow', stars: 2 },
  { name: 'terraform', stars: 2 },
  { name: 'Idea IntelliJ', stars: 3 },
  { name: 'Emacs', stars: 3 },
  { name: 'HTML5/CSS3', icon: 'fab fa-html5', stars: 5 },
  { name: 'JavaScript', icon: 'fab fa-js-square', stars: 5 },
  { name: 'PHP', stars: 4 },
  { name: 'Ruby', stars: 3 },
  { name: 'OAuth2', stars: 3 },
  { name: 'Rust', stars: 2 },
  { name: 'C, C++, Objective-C(++)', stars: 4 },
  { name: 'Java', stars: 3 },
  { name: 'Swift', stars: 2 },
  { name: 'Python', stars: 2 },
  { name: 'Octave', stars: 2 },
  { name: 'fftw3', url: 'https://www.fftw.org/', stars: 2 },
  { name: 'Z-80 Assembly', stars: 5, links: [
      { url: 'https://archive.org/details/Io19852/page/n275/mode/2up', label: '📕' },
      { url: 'https://www.youtube.com/watch?v=0d-hVWoODGE', label: '📺️️' },
    ] },
];
