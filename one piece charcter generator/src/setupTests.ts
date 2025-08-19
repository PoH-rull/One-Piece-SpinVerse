// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom';

// Mock IntersectionObserver for tests
global.IntersectionObserver = class IntersectionObserver {
  constructor() {}
  disconnect() {}
  observe() {}
  unobserve() {}
};

// Mock ResizeObserver for tests
global.ResizeObserver = class ResizeObserver {
  constructor() {}
  disconnect() {}
  observe() {}
  unobserve() {}
};

// Mock matchMedia for tests
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: jest.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(), // deprecated
    removeListener: jest.fn(), // deprecated
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  })),
});

// Mock HTMLCanvasElement.getContext for wheel rendering tests
HTMLCanvasElement.prototype.getContext = jest.fn(() => ({
  clearRect: jest.fn(),
  beginPath: jest.fn(),
  arc: jest.fn(),
  moveTo: jest.fn(),
  lineTo: jest.fn(),
  closePath: jest.fn(),
  fill: jest.fn(),
  stroke: jest.fn(),
  fillText: jest.fn(),
  measureText: jest.fn(() => ({ width: 50 })),
  save: jest.fn(),
  restore: jest.fn(),
  translate: jest.fn(),
  rotate: jest.fn(),
  scale: jest.fn(),
  fillStyle: '',
  strokeStyle: '',
  lineWidth: 1,
  font: '12px Arial',
  textAlign: 'center',
  textBaseline: 'middle'
}));

// Mock requestAnimationFrame and cancelAnimationFrame
global.requestAnimationFrame = jest.fn((callback) => {
  return setTimeout(callback, 16);
});

global.cancelAnimationFrame = jest.fn((id) => {
  clearTimeout(id);
});

// Mock performance.now for consistent timing in tests
Object.defineProperty(window, 'performance', {
  value: {
    now: jest.fn(() => Date.now()),
    mark: jest.fn(),
    measure: jest.fn(),
    getEntriesByName: jest.fn(() => [{ duration: 1000 }]),
    clearMarks: jest.fn(),
    clearMeasures: jest.fn()
  }
});

// Mock localStorage
const localStorageMock = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
  length: 0,
  key: jest.fn()
};
Object.defineProperty(window, 'localStorage', {
  value: localStorageMock
});

// Mock URL.createObjectURL for file download tests
global.URL.createObjectURL = jest.fn(() => 'mocked-url');
global.URL.revokeObjectURL = jest.fn();

// Mock File and FileReader for file upload tests
global.File = class MockFile {
  constructor(public content: string[], public name: string, public options: any = {}) {}
  get type() { return this.options.type || 'text/plain'; }
  get size() { return this.content.join('').length; }
};

global.FileReader = class MockFileReader {
  result: string | null = null;
  error: any = null;
  readyState: number = 0;
  onload: ((event: any) => void) | null = null;
  onerror: ((event: any) => void) | null = null;
  
  readAsText(file: any) {
    setTimeout(() => {
      this.readyState = 2;
      this.result = Array.isArray(file.content) ? file.content.join('') : file.content;
      if (this.onload) {
        this.onload({ target: this });
      }
    }, 0);
  }
};

// Mock console methods for cleaner test output
const originalConsoleError = console.error;
const originalConsoleWarn = console.warn;

beforeEach(() => {
  // Reset localStorage mock
  localStorageMock.getItem.mockClear();
  localStorageMock.setItem.mockClear();
  localStorageMock.removeItem.mockClear();
  localStorageMock.clear.mockClear();
  
  // Suppress console errors/warnings in tests unless explicitly needed
  console.error = jest.fn();
  console.warn = jest.fn();
});

afterEach(() => {
  // Restore console methods
  console.error = originalConsoleError;
  console.warn = originalConsoleWarn;
  
  // Clear all timers
  jest.clearAllTimers();
  
  // Clear all mocks
  jest.clearAllMocks();
});

// Global test utilities
export const testUtils = {
  // Helper to wait for async operations
  waitFor: (ms: number) => new Promise(resolve => setTimeout(resolve, ms)),
  
  // Helper to mock random values in sequence
  mockRandomSequence: (values: number[]) => {
    let index = 0;
    return jest.spyOn(Math, 'random').mockImplementation(() => {
      const value = values[index % values.length];
      index++;
      return value;
    });
  },
  
  // Helper to create mock character data
  createMockCharacter: (overrides: any = {}) => ({
    id: 'test-character',
    name: 'Test Character',
    race: { mainRace: { name: 'Human', rarity: 'common' } },
    birthplace: { name: 'East Blue', rarity: 'common' },
    willOfD: false,
    stats: {
      strength: { tier: 3, label: 'Average', rarity: 'rare', powerValue: 3 },
      speed: { tier: 3, label: 'Average', rarity: 'rare', powerValue: 3 },
      endurance: { tier: 3, label: 'Average', rarity: 'rare', powerValue: 3 },
      intelligence: { tier: 3, label: 'Average', rarity: 'rare', powerValue: 3 },
      battleIQ: { tier: 3, label: 'Average', rarity: 'rare', powerValue: 3 },
      luck: { tier: 3, label: 'Average', rarity: 'rare', powerValue: 3 }
    },
    devilFruit: { hasFruit: false },
    weapon: { hasWeapon: false },
    fightingStyle: { name: 'Brawling', rarity: 'common' },
    haki: {
      observation: { level: 0, mastery: 'None' },
      armament: { level: 0, mastery: 'None' },
      conquerors: null
    },
    bounty: 30000000,
    crewRole: { name: 'Fighter', rarity: 'common' },
    allegiance: { name: 'Pirate', rarity: 'common' },
    goal: { name: 'Adventure', rarity: 'common' },
    personality: { name: 'Brave', rarity: 'common' },
    overallPower: 50,
    createdAt: new Date(),
    ...overrides
  }),
  
  // Helper to simulate wheel spin results
  simulateWheelSpin: (items: any[], targetName: string) => {
    const targetItem = items.find(item => item.name === targetName);
    if (!targetItem) {
      throw new Error(`Target item "${targetName}" not found in wheel items`);
    }
    
    // Calculate cumulative probabilities to find the right random value
    let cumulative = 0;
    for (const item of items) {
      cumulative += item.probability;
      if (item.name === targetName) {
        // Return a random value that would select this item
        return (cumulative - item.probability / 2) / 100;
      }
    }
    
    return 0.5; // Fallback
  }
};

// Make test utilities available globally
(global as any).testUtils = testUtils;