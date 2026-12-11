module.exports = {
  testEnvironment: 'jsdom',
  testEnvironmentOptions: { customExportConditions: ['node', 'node-addons'] },
  testMatch: ['<rootDir>/src/**/*.spec.js', '<rootDir>/src/**/*.spec.jsx'],
  transform: { '^.+\\.[jt]sx?$': 'babel-jest' },
  clearMocks: true,
  restoreMocks: true,
  setupFilesAfterEnv: ['<rootDir>/src/__tests__/setup.js'],
  collectCoverageFrom: ['src/**/*.{js,jsx}', '!src/**/*.spec.{js,jsx}', '!src/__tests__/**', '!src/main.jsx'],
  coverageDirectory: 'coverage',
  coverageReporters: ['text', 'html', 'json-summary'],
  coverageThreshold: { global: { statements: 80, branches: 70, functions: 80, lines: 80 } },
};
