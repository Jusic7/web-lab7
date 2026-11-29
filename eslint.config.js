// Настройки ESLint: рекомендуемые правила + браузерные переменные
import js from '@eslint/js';

export default [
    js.configs.recommended,
    {
        files: ['js/**/*.js'],
        languageOptions: {
            ecmaVersion: 'latest',
            sourceType: 'module', // файлы используют import / export
            globals: {
                document: 'readonly',
                localStorage: 'readonly',
                fetch: 'readonly',
                FormData: 'readonly'
            }
        }
    }
];
