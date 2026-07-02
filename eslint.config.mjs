// Root-level ESLint config for the monorepo.
// Each sub-project (website/ and mobile/) carries its own eslint config
// and should be linted by running `npm run lint` inside that folder.
export default [
  {
    ignores: ['website/**', 'mobile/**'],
  },
];
