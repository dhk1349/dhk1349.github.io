export type NewsItem = {
  date: string;
  body: string;
};

export const news: NewsItem[] = [
  {
    date: 'Oct 2026',
    body: 'New preprint on <a href="/ngram-memories">quantizing n-gram lookup tables in LLMs to two bits</a> — Conditional Program cuts DeepSeek\'s table from 203 GB to 51 GB. Model release coming soon.',
  },
  {
    date: 'Sep 2026',
    body: 'One paper accepted to <a href="https://neurips.cc/Conferences/2026">NeurIPS 2026</a> — <a href="/cose">CoSE</a>: backward-compatible domain adaptation via complementary subspace expansion. <a href="https://arxiv.org/abs/2611.35672">arXiv preprint</a>. Code coming soon.',
  },
  {
    date: 'Sep 2026',
    body: 'One paper accepted to <a href="https://2026.emnlp.org/">EMNLP 2026</a> (Main Conference) — see the <a href="/geometric-bottleneck">project page</a>.',
  },
  {
    date: 'Aug 2026',
    body: 'New preprint on <a href="/geometric-bottleneck">where multilingual vision-language encoders fail</a> on low-resource languages.',
  },
  {
    date: 'Mar 2026',
    body: 'New preprint on <a href="/bm25v">BM25-V</a>: sparse visual word scoring for interpretable image retrieval.',
  },
  {
    date: 'May 2025',
    body: 'Joined <a href="https://www.dnotitia.com/">Dnotitia</a> as a Deep Learning Engineer, working on KV cache compression and multilingual multimodal retrieval.',
  },
  {
    date: 'Oct 2024',
    body: 'One paper accepted to <a href="https://2024.emnlp.org/calls/industry_track/">EMNLP 2024 Industry Track</a>.',
  },
  {
    date: 'Apr 2024',
    body: 'One paper accepted to <a href="https://sites.google.com/view/elvm/">CVPR 2024 Workshop on Efficient Large Vision Models</a>.',
  },
];
