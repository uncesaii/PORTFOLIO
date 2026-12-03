import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTypeScript from 'eslint-config-next/typescript';

const eslintConfig = [
  {
    ignores: ['.next/**', 'node_modules/**', 'public/**', 'coverage/**', 'next-env.d.ts'],
  },
  ...nextVitals,
  ...nextTypeScript,
  {
    rules: {
      '@next/next/no-css-tags': 'off',
    },
  },
];

export default eslintConfig;
