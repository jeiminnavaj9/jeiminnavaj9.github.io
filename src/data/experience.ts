export interface Role {
  title: string;
  company: string;
  period: string;
  summary: string;
  highlights: string[];
}

export const experience: Role[] = [
  {
    title: 'Machine Learning Engineer',
    company: 'Blinkly',
    period: 'June 2026 – Present',
    summary: 'I work on detection models where a missed event matters and every false alert costs someone time.',
    highlights: [
      'Build and validate gradient-boosted models that detect rare events in network data',
      'Compare models on held-out data, using bootstrap confidence intervals',
      'Investigate false alerts and trace them to their root causes',
      'Build data pipelines and live scoring with a monitoring dashboard',
      'Explain results and data trade-offs to leadership',
    ],
  },
];
