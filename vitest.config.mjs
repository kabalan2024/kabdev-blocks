import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react-swc';

export default defineConfig( {
	plugins: [
		react( {
			// Block source uses JSX in .js files, as @wordpress/scripts expects.
			parserConfig: ( id ) =>
				/\.jsx?$/.test( id ) && ! id.includes( 'node_modules' )
					? { syntax: 'ecmascript', jsx: true }
					: undefined,
		} ),
	],
	test: {
		environment: 'jsdom',
		globals: false,
		include: [ 'src/**/test/*.test.js' ],
		server: {
			deps: {
				inline: [ /@wordpress\// ],
			},
		},
	},
} );
