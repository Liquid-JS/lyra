// @ts-check
import { relative } from 'node:path'
import { defineConfig } from 'eslint/config'
import { libraryConfig, ownEntryPoints, rootConfig } from '../../eslint.config.js'

const dir = relative(process.cwd(), import.meta.dirname).replace(/\\/g, '/')

// ESLint loads the default export.
export default defineConfig(
    ...rootConfig.filter((entry) => !('ignores' in entry)),
    ...libraryConfig,
    ...ownEntryPoints('@liquid-js/lyr-native'),
    {
        ignores: [`!${dir}/**/*`, `${dir}/dist`, `${dir}/node_modules`, `${dir}/**/files/**`]
    },
    {
        files: ['**/*.ts'],
        rules: {
            '@angular-eslint/directive-selector': ['error', { type: 'attribute', prefix: 'nb', style: 'camelCase' }],
            // `nb-icon[nbLookIcon]` is an attribute on another component's element on purpose.
            '@angular-eslint/component-selector': 'off'
        }
    }
)
