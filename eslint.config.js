const js = require('@eslint/js');
const globals = require('globals');

module.exports = [
	js.configs.recommended, // langsung include, bukan "extends"

	{
		files: ['**/*.{js,cjs}'],
		languageOptions: {
			globals: globals.node,
			ecmaVersion: 'latest',
			sourceType: 'commonjs',
		},
		rules: {
			quotes: ['error', 'single'],
			semi: ['error', 'always'],
			'no-unused-vars': 'warn',
			'no-console': 'off',
		},
	},
];
