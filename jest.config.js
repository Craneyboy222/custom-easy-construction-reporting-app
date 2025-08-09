module.exports = {
  preset: 'jest-playwright-preset',
  testMatch: ['**/__tests__/**/*.e2e.test.ts'],
  setupFilesAfterEnv: ['./test-utils/setup.ts'],
  testEnvironment: 'node',
  collectCoverage: true,
  coverageDirectory: 'coverage',
  coverageReporters: ['lcov', 'text-summary'],
  coveragePathIgnorePatterns: ['/node_modules/', '/test-utils/']
};