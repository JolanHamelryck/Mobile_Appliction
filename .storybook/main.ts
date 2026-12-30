import type { StorybookConfig } from '@storybook/react-vite';
import { mergeConfig } from 'vite';
import { transformAsync } from '@babel/core';
import { readFileSync } from 'fs';

const REACT_NATIVE_PACKAGE_REGEX = /node_modules\/(react-native|@react-native|@expo|expo(-[a-z-]+)?)\/.*\.js$/;

const babelTransformReactNative = async (code: string, filename: string): Promise<string> => {
  const result = await transformAsync(code, {
    filename,
    babelrc: false,
    configFile: false,
    sourceType: 'unambiguous',
    presets: [
      '@babel/preset-flow',
      ['@babel/preset-react', { runtime: 'automatic' }],
    ],
  });
  return result?.code ?? code;
};

const reactNativeVitePlugin = {
  name: 'react-native-node-modules',
  enforce: 'pre' as const,
  async transform(code: string, id: string) {
    if (!REACT_NATIVE_PACKAGE_REGEX.test(id)) return null;
    const transformed = await babelTransformReactNative(code, id);
    return { code: transformed };
  },
};

const reactNativeEsbuildPlugin = {
  name: 'react-native-flow-strip',
  setup(build: any) {
    build.onLoad({ filter: REACT_NATIVE_PACKAGE_REGEX }, async (args: any) => {
      const code = readFileSync(args.path, 'utf8');
      const transformed = await babelTransformReactNative(code, args.path);
      return { contents: transformed, loader: 'js' };
    });
  },
};

const config: StorybookConfig = {
  stories: ['../src/components/**/*.stories.tsx'],
  addons: [],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
  viteFinal: async (baseConfig) => {
    return mergeConfig(baseConfig, {
      define: {
        __DEV__: JSON.stringify(process.env.NODE_ENV !== 'production'),
        'process.env.EXPO_OS': JSON.stringify('web'),
        'process.env.EXPO_PUBLIC_SUPABASE_URL': 'undefined',
        'process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY': 'undefined',
      },
      resolve: {
        extensions: [
          '.web.mjs',
          '.mjs',
          '.web.js',
          '.js',
          '.web.ts',
          '.ts',
          '.web.jsx',
          '.jsx',
          '.web.tsx',
          '.tsx',
          '.json',
        ],
        alias: {
          '@/services/stopImage': new URL('./mocks/stopImage.ts', import.meta.url).pathname,
          '@/': new URL('../src/', import.meta.url).pathname,
          // Stories do not run inside Expo Router, so provide a lightweight Link mock.
          'expo-router': new URL('./mocks/expo-router.tsx', import.meta.url).pathname,
          // Storybook cannot access the native camera; simulate permissions and scans.
          'expo-camera': new URL('./mocks/expo-camera.tsx', import.meta.url).pathname,
          'react-native': 'react-native-web',
          // Storybook runs on web, so bypass react-native-svg's native codegen modules.
          'react-native-svg': new URL(
            '../node_modules/react-native-svg/lib/module/ReactNativeSVG.web.js',
            import.meta.url,
          ).pathname,
        },
      },
      plugins: [reactNativeVitePlugin],
      esbuild: {
        jsx: 'automatic',
        jsxImportSource: 'react',
      },
      optimizeDeps: {
        // Bundle SVG's mixed ESM/CommonJS web dependencies after resolving its web entry.
        include: ['react-native-svg'],
        esbuildOptions: {
          plugins: [reactNativeEsbuildPlugin],
          jsx: 'automatic',
          jsxImportSource: 'react',
          resolveExtensions: [
            '.web.mjs', '.mjs', '.web.js', '.js', '.web.ts', '.ts',
            '.web.jsx', '.jsx', '.tsx', '.json',
          ],
        },
      },
    });
  },
};

export default config;
