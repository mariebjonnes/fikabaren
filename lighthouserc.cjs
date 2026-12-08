module.exports = {
  ci: {
    collect: {
      url: [
        'https://fikabaren.onrender.com/',
        'https://fikabaren.onrender.com/meny',
        'https://fikabaren.onrender.com/om-oss',
      ],
      numberOfRuns: 1,
    },
    assert: {
      assertions: {
        'categories:performance': ['warn', { minScore: 0.7 }],
        'categories:accessibility': ['warn', { minScore: 0.9 }],
      },
    },
    upload: {
      target: 'filesystem',
      outputDir: 'reports/lighthouse-ci',
    },
  },
}
