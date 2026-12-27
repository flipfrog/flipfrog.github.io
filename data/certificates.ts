export type Certificate = {
  name: string;
  url: string;
  courses?: { name: string; url: string }[];
};

const certificate = (id: string) => `https://www.coursera.org/account/accomplishments/certificate/${id}`;
const specialization = (id: string) =>
  `https://www.coursera.org/account/accomplishments/specialization/certificate/${id}`;
const share = (id: string) => `https://coursera.org/share/${id}`;

export const certificates: Certificate[] = [
  { name: 'Machine Learning', url: certificate('7SEXFATKUJU5') },
  {
    name: 'Deep Learning Specialization',
    url: specialization('C7CE5H3DDHJV'),
    courses: [
      { name: 'Neural Networks and Deep Learning', url: certificate('YYSHGKTJZFAK') },
      {
        name: 'Improving Deep Neural Networks: Hyperparameter tuning, Regularization and Optimization',
        url: certificate('64PZYX264UJ5'),
      },
      { name: 'Structuring Machine Learning Projects', url: certificate('UVACP86CMKTZ') },
      { name: 'Convolutional Neural Networks', url: certificate('BFSPM7C5YJP5') },
      { name: 'Sequence Models', url: certificate('NDLG24XX9QMV') },
    ],
  },
  {
    name: 'AI for Medicine Specialization',
    url: specialization('7BRUZZPY8BR2'),
    courses: [
      { name: 'AI for Medical Diagnosis', url: certificate('SD6CA7YA96UH') },
      { name: 'AI for Medical Prognosis', url: certificate('6QTUWNF8B5G7') },
      { name: 'AI For Medical Treatment', url: certificate('WR2N3KE23S2F') },
    ],
  },
  {
    name: 'Natural Language Processing Specialization',
    url: specialization('AFW4T9NQTXHY'),
    courses: [
      {
        name: 'Natural Language Processing with Classification and Vector Spaces',
        url: share('bdf746455e21ef0628885f3d1aba14d4'),
      },
      {
        name: 'Natural Language Processing with Probabilistic Models',
        url: share('97a479c8870564877fffbf3c6f14dd12'),
      },
      {
        name: 'Natural Language Processing with Sequence Models',
        url: share('20881db9eba6f56597c565b860bc50a2'),
      },
      { name: 'Natural Language Processing with Attention Models', url: certificate('33FAZL2BLFV5') },
    ],
  },
];
