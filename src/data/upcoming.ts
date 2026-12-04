// 待写清单 / Coming up. Things I plan to write. Remove an item once it's published.
// lang: 'zh' or 'en'. note is optional.

export type Upcoming = {
  title: string;
  lang: 'zh' | 'en';
  note?: string;
};

export const upcoming: Upcoming[] = [
  {
    title: '悉达多',
    lang: 'zh',
    note: '西方对东方生存意义的领悟。它问出了许多我想问的话，给了我醍醐灌顶的理解角度：思想者也不过是思想的孩童般的世人。这是一段看山是山、看山不是山、看山还是山的人生旅程，其实也是佛陀乔达摩·悉达多的入世之旅。全书写自我求不得的苦，最后体验人生疾苦，终得圆满。',
  },
  {
    title: 'Eight Dates',
    lang: 'en',
    note: 'Next year, I want to write down what Arthur and I talk about on each of our dates.',
  },
  {
    title: 'Scuba Diving Logs & Photos',
    lang: 'en',
    note: 'Uploading some photos and writing down the stories I still remember.',
  },
  {
    title: '一句顶一万句',
    lang: 'zh',
  },
  {
    title: '查拉图斯特拉如是说',
    lang: 'zh',
    note: '持续工程。',
  },
  {
    title: '转一篇我妈妈的叙事',
    lang: 'zh',
    note: '间接地，也是我的成长过程。',
  },
];
