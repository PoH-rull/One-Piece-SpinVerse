/**
 * Comprehensive Test Suite Runner for One Piece Character Generator
 * 
 * This file orchestrates all test suites and provides utilities for running
 * comprehensive tests across the entire application.
 */

import { execSync } from 'child_process';

export interface TestSuiteResult {
  suiteName: string;
  passed: boolean;
  duration: number;
  testCount: number;
  failureCount: number;
  errors: string[];
}

export interface ComprehensiveTestResults {
  totalSuites: number;
  passedSuites: number;
  failedSuites: number;
  totalTests: number;
  totalDuration: number;
  suiteResults: TestSuiteResult[];
  overallPassed: boolean;
}

/**
 * Test suite configurations
 */
export const TEST_SUITES = {
  // Integration Tests
  CHARACTER_GENERATION: {
    name: 'Character Generation Integration',
    pattern: 'src/__tests__/integration/characterGeneration.integration.test.tsx',
    timeout: 30000,
    description: 'Tests complete One Piece character generation flow'
  },
  CONDITIONAL_WHEELS: {
    name: 'Conditional Wheels Integration',
    pattern: 'src/__tests__/integration/conditionalWheels.integration.test.tsx',
    timeout: 20000,
    description: 'Tests Devil Fruit, weapon, and subrace conditional logic'
  },

  // Performance Tests
  WHEEL_ANIMATION_PERFORMANCE: {
    name: 'Wheel Animation Performance',
    pattern: 'src/__tests__/performance/wheelAnimation.performance.test.tsx',
    timeout: 15000,
    description: 'Tests wheel spinning animation smoothness and responsiveness'
  },

  // Accessibility Tests
  ACCESSIBILITY: {
    name: 'Accessibility Compliance',
    pattern: 'src/__tests__/accessibility/accessibility.test.tsx',
    timeout: 20000,
    description: 'Tests keyboard navigation, screen reader support, and WCAG compliance'
  },

  // End-to-End Tests
  BATTLE_SYSTEM_E2E: {
    name: 'Battle System End-to-End',
    pattern: 'src/__tests__/e2e/battleSystem.e2e.test.tsx',
    timeout: 25000,
    description: 'Tests complete battle system with One Piece power scaling'
  },

  // Existing Unit Tests
  PROBABILITY_ENGINE: {
    name: 'Probability Engine',
    pattern: 'src/utils/__tests__/probabilityEngine.test.ts',
    timeout: 10000,
    description: 'Tests rarity system and probability calculations'
  },
  POWER_CALCULATION: {
    name: 'Power Calculation',
    pattern: 'src/utils/__tests__/powerCalculation.test.ts',
    timeout: 10000,
    description: 'Tests One Piece power scaling algorithms'
  },
  WHEEL_COMPONENT: {
    name: 'Wheel Component',
    pattern: 'src/components/Wheel/__tests__/WheelComponent.test.tsx',
    timeout: 15000,
    description: 'Tests wheel component functionality'
  },
  CHARACTER_GENERATOR: {
    name: 'Character Generator',
    pattern: 'src/components/Character/__tests__/CharacterGenerator.test.tsx',
    timeout: 15000,
    description: 'Tests character generation component'
  },
  BATTLE_SYSTEM: {
    name: 'Battle System',
    pattern: 'src/components/Battle/__tests__/BattleSystem.test.tsx',
    timeout: 15000,
    description: 'Tests battle system component'
  }
};

/**
 * Runs a specific test suite
 */
export async function runTestSuite(suiteConfig: typeof TEST_SUITES[keyof typeof TEST_SUITES]): Promise<TestSuiteResult> {
  const startTime = Date.now();
  
  try {
    console.log(`\n🧪 Running ${suiteConfig.name}...`);
    console.log(`📝 ${suiteConfig.description}`);
    
    // Run the test suite
    const result = execSync(
      `npm test -- --testPathPattern="${suiteConfig.pattern}" --watchAll=false --verbose --coverage=false`,
      { 
        encoding: 'utf8',
        timeout: suiteConfig.timeout,
        stdio: 'pipe'
      }
    );

    const duration = Date.now() - startTime;
    
    // Parse Jest output to extract test counts
    const testCountMatch = result.match(/(\d+) passing/);
    const testCount = testCountMatch ? parseInt(testCountMatch[1]) : 0;
    
    console.log(`✅ ${suiteConfig.name} passed (${testCount} tests, ${duration}ms)`);
    
    return {
      suiteName: suiteConfig.name,
      passed: true,
      duration,
      testCount,
      failureCount: 0,
      errors: []
    };
    
  } catch (error: any) {
    const duration = Date.now() - startTime;
    const errorOutput = error.stdout || error.stderr || error.message;
    
    // Parse Jest output for failure information
    const failureMatch = errorOutput.match(/(\d+) failing/);
    const failureCount = failureMatch ? parseInt(failureMatch[1]) : 1;
    
    const testCountMatch = errorOutput.match(/(\d+) tests?/);
    const testCount = testCountMatch ? parseInt(testCountMatch[1]) : 0;
    
    console.log(`❌ ${suiteConfig.name} failed (${failureCount} failures, ${duration}ms)`);
    console.log(`📋 Error details: ${errorOutput.substring(0, 500)}...`);
    
    return {
      suiteName: suiteConfig.name,
      passed: false,
      duration,
      testCount,
      failureCount,
      errors: [errorOutput]
    };
  }
}

/**
 * Runs all test suites in the comprehensive test suite
 */
export async function runComprehensiveTestSuite(): Promise<ComprehensiveTestResults> {
  console.log('🚀 Starting Comprehensive One Piece Character Generator Test Suite');
  console.log('=' .repeat(80));
  
  const startTime = Date.now();
  const suiteResults: TestSuiteResult[] = [];
  
  // Run all test suites
  for (const [key, suiteConfig] of Object.entries(TEST_SUITES)) {
    try {
      const result = await runTestSuite(suiteConfig);
      suiteResults.push(result);
    } catch (error) {
      console.error(`💥 Failed to run test suite ${key}:`, error);
      suiteResults.push({
        suiteName: suiteConfig.name,
        passed: false,
        duration: 0,
        testCount: 0,
        failureCount: 1,
        errors: [`Failed to execute test suite: ${error}`]
      });
    }
  }
  
  const totalDuration = Date.now() - startTime;
  const passedSuites = suiteResults.filter(r => r.passed).length;
  const failedSuites = suiteResults.filter(r => !r.passed).length;
  const totalTests = suiteResults.reduce((sum, r) => sum + r.testCount, 0);
  const overallPassed = failedSuites === 0;
  
  // Generate summary report
  console.log('\n' + '=' .repeat(80));
  console.log('📊 COMPREHENSIVE TEST SUITE RESULTS');
  console.log('=' .repeat(80));
  
  console.log(`\n📈 Overall Results:`);
  console.log(`   Total Test Suites: ${suiteResults.length}`);
  console.log(`   Passed Suites: ${passedSuites}`);
  console.log(`   Failed Suites: ${failedSuites}`);
  console.log(`   Total Tests: ${totalTests}`);
  console.log(`   Total Duration: ${totalDuration}ms (${(totalDuration / 1000).toFixed(2)}s)`);
  console.log(`   Overall Status: ${overallPassed ? '✅ PASSED' : '❌ FAILED'}`);
  
  console.log(`\n📋 Suite Breakdown:`);
  suiteResults.forEach(result => {
    const status = result.passed ? '✅' : '❌';
    const duration = `${result.duration}ms`;
    const tests = `${result.testCount} tests`;
    const failures = result.failureCount > 0 ? `, ${result.failureCount} failures` : '';
    
    console.log(`   ${status} ${result.suiteName} (${tests}${failures}, ${duration})`);
  });
  
  if (failedSuites > 0) {
    console.log(`\n🔍 Failed Suite Details:`);
    suiteResults
      .filter(r => !r.passed)
      .forEach(result => {
        console.log(`\n   ❌ ${result.suiteName}:`);
        result.errors.forEach(error => {
          console.log(`      ${error.substring(0, 200)}...`);
        });
      });
  }
  
  console.log('\n' + '=' .repeat(80));
  
  return {
    totalSuites: suiteResults.length,
    passedSuites,
    failedSuites,
    totalTests,
    totalDuration,
    suiteResults,
    overallPassed
  };
}

/**
 * Runs tests for specific requirements validation
 */
export async function validateRequirements(): Promise<{ [requirement: string]: boolean }> {
  console.log('\n🎯 Validating Requirements Coverage');
  console.log('-' .repeat(50));
  
  const requirementTests = {
    'Requirement 1 - Wheel Spinning': [
      TEST_SUITES.WHEEL_COMPONENT,
      TEST_SUITES.WHEEL_ANIMATION_PERFORMANCE
    ],
    'Requirement 2 - Rarity System': [
      TEST_SUITES.PROBABILITY_ENGINE,
      TEST_SUITES.CHARACTER_GENERATION
    ],
    'Requirement 3 - Character Attributes': [
      TEST_SUITES.CHARACTER_GENERATION,
      TEST_SUITES.CONDITIONAL_WHEELS
    ],
    'Requirement 4 - Smooth Animations': [
      TEST_SUITES.WHEEL_ANIMATION_PERFORMANCE
    ],
    'Requirement 5 - Character Sheet': [
      TEST_SUITES.CHARACTER_GENERATOR,
      TEST_SUITES.CHARACTER_GENERATION
    ],
    'Requirement 6 - Conditional Wheels': [
      TEST_SUITES.CONDITIONAL_WHEELS
    ],
    'Requirement 7 - Luck Modifiers': [
      TEST_SUITES.CHARACTER_GENERATION
    ],
    'Requirement 8 - Battle System': [
      TEST_SUITES.BATTLE_SYSTEM,
      TEST_SUITES.BATTLE_SYSTEM_E2E
    ],
    'Requirement 9 - Character Generation Sequence': [
      TEST_SUITES.CHARACTER_GENERATION
    ],
    'Requirement 10 - One Piece Authenticity': [
      TEST_SUITES.CHARACTER_GENERATION,
      TEST_SUITES.BATTLE_SYSTEM_E2E
    ],
    'Requirement 11 - Visual Feedback': [
      TEST_SUITES.ACCESSIBILITY,
      TEST_SUITES.WHEEL_ANIMATION_PERFORMANCE
    ]
  };
  
  const results: { [requirement: string]: boolean } = {};
  
  for (const [requirement, suites] of Object.entries(requirementTests)) {
    console.log(`\n📋 Testing ${requirement}...`);
    
    let allPassed = true;
    for (const suite of suites) {
      try {
        const result = await runTestSuite(suite);
        if (!result.passed) {
          allPassed = false;
          console.log(`   ❌ ${suite.name} failed`);
        } else {
          console.log(`   ✅ ${suite.name} passed`);
        }
      } catch (error) {
        allPassed = false;
        console.log(`   💥 ${suite.name} error: ${error}`);
      }
    }
    
    results[requirement] = allPassed;
    console.log(`   ${allPassed ? '✅' : '❌'} ${requirement}: ${allPassed ? 'VALIDATED' : 'FAILED'}`);
  }
  
  return results;
}

/**
 * Generates a test coverage report
 */
export async function generateCoverageReport(): Promise<void> {
  console.log('\n📊 Generating Test Coverage Report...');
  
  try {
    const result = execSync(
      'npm test -- --coverage --watchAll=false --coverageReporters=text --coverageReporters=html',
      { encoding: 'utf8', stdio: 'pipe' }
    );
    
    console.log('✅ Coverage report generated successfully');
    console.log('📁 HTML report available in coverage/ directory');
    
    // Extract coverage summary
    const coverageMatch = result.match(/All files\s+\|\s+([\d.]+)\s+\|\s+([\d.]+)\s+\|\s+([\d.]+)\s+\|\s+([\d.]+)/);
    if (coverageMatch) {
      console.log('\n📈 Coverage Summary:');
      console.log(`   Statements: ${coverageMatch[1]}%`);
      console.log(`   Branches: ${coverageMatch[2]}%`);
      console.log(`   Functions: ${coverageMatch[3]}%`);
      console.log(`   Lines: ${coverageMatch[4]}%`);
    }
    
  } catch (error: any) {
    console.error('❌ Failed to generate coverage report:', error.message);
  }
}

// CLI interface
if (require.main === module) {
  const command = process.argv[2];
  
  switch (command) {
    case 'all':
      runComprehensiveTestSuite().then(results => {
        process.exit(results.overallPassed ? 0 : 1);
      });
      break;
      
    case 'requirements':
      validateRequirements().then(results => {
        const allPassed = Object.values(results).every(passed => passed);
        process.exit(allPassed ? 0 : 1);
      });
      break;
      
    case 'coverage':
      generateCoverageReport();
      break;
      
    default:
      console.log('Usage: npm run test:comprehensive [all|requirements|coverage]');
      console.log('  all         - Run all test suites');
      console.log('  requirements - Validate all requirements');
      console.log('  coverage    - Generate coverage report');
      process.exit(1);
  }
}