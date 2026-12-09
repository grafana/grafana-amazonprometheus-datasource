// force timezone to UTC to allow tests to work regardless of local timezone
// generally used by snapshots, but can affect specific tests
process.env.TZ = 'UTC';
const { grafanaESModules, nodeModulesToTransform } = require('./.config/jest/utils');
const baseConfig = require('./.config/jest.config');

module.exports = {
  // Jest configuration provided by @grafana/create-plugin
  ...baseConfig,
  // Inform Jest to only transform specific node_module packages.
  transformIgnorePatterns: [nodeModulesToTransform([...grafanaESModules,
      '@grafana/plugin-ui',
      'monaco-promql', '@marcbachmann/cel-js',
      '@react-hookz/web', '@ver0/deep-equal'])],
  // d3-interpolate 3.0.2 ships only .mjs. The scaffolded transform matches
  // .js/.ts, so Jest tries to load that file as CommonJS when Node cannot require() ESM.
  transform: {
    ...baseConfig.transform,
    '^.+\\.mjs$': baseConfig.transform['^.+\\.(t|j)sx?$'],
  },
};
