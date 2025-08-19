import React from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import '@testing-library/jest-dom';
import { WheelComponent } from '../../components/Wheel/WheelComponent';
import { raceWheel } from '../../data/wheels/raceWheel';
import { LuckModifierProvider } from '../../contexts/LuckModifierContext';

// Mock framer-motion for performance testing
jest.mock('framer-motion', () => ({
  motion: {
    div: React.forwardRef(({ children, animate, transition, ...props }: any, ref: any) => {
      // Simulate animation timing for performance tests
      React.useEffect(() => {
        if (animate && transition) {
          const timer = setTimeout(() => {
            // Simulate animation completion
            if (props.onAnimationComplete) {
              props.onAnimationComplete();
            }
          }, transition.duration * 1000);
          return () => clearTimeout(timer);
        }
      }, [animate, transition]);
      
      return <div ref={ref} {...props}>{children}</div>;
    }),
    canvas: React.forwardRef(({ children, ...props }: any, ref: any) => 
      <canvas ref={ref} {...props}>{children}</canvas>
    ),
  },
  AnimatePresence: ({ children }: any) => children,
}));

// Mock requestAnimationFrame for consistent timing
const mockRAF = (callback: FrameRequestCallback) => {
  return setTimeout(callback, 16); // ~60fps
};

const mockCancelRAF = (id: number) => {
  clearTimeout(id);
};

Object.defineProperty(window, 'requestAnimationFrame', {
  value: mockRAF,
});

Object.defineProperty(window, 'cancelAnimationFrame', {
  value: mockCancelRAF,
});

const TestWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <LuckModifierProvider>
    {children}
  </LuckModifierProvider>
);

describe('Wheel Animation Performance Tests', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    // Reset performance measurements
    if (performance.mark) {
      performance.clearMarks();
      performance.clearMeasures();
    }
  });

  test('should maintain 60fps during wheel spinning animation', async () => {
    const onSpinComplete = jest.fn();
    let frameCount = 0;
    let startTime = 0;
    
    // Mock canvas context for performance testing
    const mockGetContext = jest.fn(() => ({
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
    }));

    HTMLCanvasElement.prototype.getContext = mockGetContext;

    render(
      <TestWrapper>
        <WheelComponent
          items={raceWheel.items}
          onSpinComplete={onSpinComplete}
          luckModifier={1}
          isSpinning={false}
          wheelId="performance-test"
          category="race"
        />
      </TestWrapper>
    );

    // Start performance measurement
    performance.mark('wheel-spin-start');
    startTime = performance.now();

    // Mock animation frame callback to count frames
    const originalRAF = window.requestAnimationFrame;
    window.requestAnimationFrame = (callback) => {
      frameCount++;
      return originalRAF(() => {
        callback(performance.now());
      });
    };

    const spinButton = screen.getByTestId('spin-button-performance-test');
    
    await act(async () => {
      fireEvent.click(spinButton);
      
      // Wait for animation to complete (3 seconds typical duration)
      await new Promise(resolve => setTimeout(resolve, 3000));
    });

    performance.mark('wheel-spin-end');
    performance.measure('wheel-spin-duration', 'wheel-spin-start', 'wheel-spin-end');

    const measure = performance.getEntriesByName('wheel-spin-duration')[0];
    const duration = measure.duration;
    const fps = (frameCount / duration) * 1000;

    // Verify 60fps performance (allow some tolerance)
    expect(fps).toBeGreaterThanOrEqual(55);
    expect(fps).toBeLessThanOrEqual(65);

    // Restore original RAF
    window.requestAnimationFrame = originalRAF;
  });

  test('should complete wheel animation within expected timeframe', async () => {
    const onSpinComplete = jest.fn();
    
    render(
      <TestWrapper>
        <WheelComponent
          items={raceWheel.items}
          onSpinComplete={onSpinComplete}
          luckModifier={1}
          isSpinning={false}
          wheelId="timing-test"
          category="race"
        />
      </TestWrapper>
    );

    const startTime = performance.now();
    const spinButton = screen.getByTestId('spin-button-timing-test');
    
    await act(async () => {
      fireEvent.click(spinButton);
    });

    // Wait for spin completion
    await act(async () => {
      await new Promise(resolve => {
        const checkCompletion = () => {
          if (onSpinComplete.mock.calls.length > 0) {
            resolve(undefined);
          } else {
            setTimeout(checkCompletion, 100);
          }
        };
        checkCompletion();
      });
    });

    const endTime = performance.now();
    const duration = endTime - startTime;

    // Verify animation completes within 2-4 second range
    expect(duration).toBeGreaterThanOrEqual(2000);
    expect(duration).toBeLessThanOrEqual(4500); // Allow some buffer
    expect(onSpinComplete).toHaveBeenCalledTimes(1);
  });

  test('should handle multiple simultaneous wheel animations efficiently', async () => {
    const onSpinComplete1 = jest.fn();
    const onSpinComplete2 = jest.fn();
    const onSpinComplete3 = jest.fn();
    
    render(
      <TestWrapper>
        <div>
          <WheelComponent
            items={raceWheel.items}
            onSpinComplete={onSpinComplete1}
            luckModifier={1}
            isSpinning={false}
            wheelId="multi-test-1"
            category="race"
          />
          <WheelComponent
            items={raceWheel.items}
            onSpinComplete={onSpinComplete2}
            luckModifier={1}
            isSpinning={false}
            wheelId="multi-test-2"
            category="race"
          />
          <WheelComponent
            items={raceWheel.items}
            onSpinComplete={onSpinComplete3}
            luckModifier={1}
            isSpinning={false}
            wheelId="multi-test-3"
            category="race"
          />
        </div>
      </TestWrapper>
    );

    performance.mark('multi-wheel-start');
    const startTime = performance.now();

    // Spin all wheels simultaneously
    const spinButton1 = screen.getByTestId('spin-button-multi-test-1');
    const spinButton2 = screen.getByTestId('spin-button-multi-test-2');
    const spinButton3 = screen.getByTestId('spin-button-multi-test-3');

    await act(async () => {
      fireEvent.click(spinButton1);
      fireEvent.click(spinButton2);
      fireEvent.click(spinButton3);
    });

    // Wait for all animations to complete
    await act(async () => {
      await new Promise(resolve => {
        const checkCompletion = () => {
          if (onSpinComplete1.mock.calls.length > 0 && 
              onSpinComplete2.mock.calls.length > 0 && 
              onSpinComplete3.mock.calls.length > 0) {
            resolve(undefined);
          } else {
            setTimeout(checkCompletion, 100);
          }
        };
        checkCompletion();
      });
    });

    const endTime = performance.now();
    const duration = endTime - startTime;
    
    performance.mark('multi-wheel-end');
    performance.measure('multi-wheel-duration', 'multi-wheel-start', 'multi-wheel-end');

    // Verify all wheels complete within reasonable time
    expect(duration).toBeLessThanOrEqual(5000); // Should not take significantly longer than single wheel
    expect(onSpinComplete1).toHaveBeenCalledTimes(1);
    expect(onSpinComplete2).toHaveBeenCalledTimes(1);
    expect(onSpinComplete3).toHaveBeenCalledTimes(1);
  });

  test('should handle rapid successive wheel spins without performance degradation', async () => {
    const onSpinComplete = jest.fn();
    
    render(
      <TestWrapper>
        <WheelComponent
          items={raceWheel.items}
          onSpinComplete={onSpinComplete}
          luckModifier={1}
          isSpinning={false}
          wheelId="rapid-test"
          category="race"
        />
      </TestWrapper>
    );

    const spinButton = screen.getByTestId('spin-button-rapid-test');
    const spinTimes: number[] = [];

    // Perform 5 rapid spins
    for (let i = 0; i < 5; i++) {
      const startTime = performance.now();
      
      await act(async () => {
        fireEvent.click(spinButton);
        
        // Wait for this spin to complete
        await new Promise(resolve => {
          const checkCompletion = () => {
            if (onSpinComplete.mock.calls.length > i) {
              resolve(undefined);
            } else {
              setTimeout(checkCompletion, 100);
            }
          };
          checkCompletion();
        });
      });

      const endTime = performance.now();
      spinTimes.push(endTime - startTime);
      
      // Small delay between spins
      await new Promise(resolve => setTimeout(resolve, 100));
    }

    // Verify performance doesn't degrade significantly
    const firstSpinTime = spinTimes[0];
    const lastSpinTime = spinTimes[spinTimes.length - 1];
    const performanceDegradation = (lastSpinTime - firstSpinTime) / firstSpinTime;

    // Performance should not degrade by more than 20%
    expect(performanceDegradation).toBeLessThanOrEqual(0.2);
    expect(onSpinComplete).toHaveBeenCalledTimes(5);
  });

  test('should maintain responsive UI during wheel animations', async () => {
    const onSpinComplete = jest.fn();
    const onButtonClick = jest.fn();
    
    render(
      <TestWrapper>
        <div>
          <WheelComponent
            items={raceWheel.items}
            onSpinComplete={onSpinComplete}
            luckModifier={1}
            isSpinning={false}
            wheelId="responsive-test"
            category="race"
          />
          <button onClick={onButtonClick} data-testid="ui-test-button">
            Test UI Responsiveness
          </button>
        </div>
      </TestWrapper>
    );

    const spinButton = screen.getByTestId('spin-button-responsive-test');
    const uiButton = screen.getByTestId('ui-test-button');

    // Start wheel animation
    await act(async () => {
      fireEvent.click(spinButton);
    });

    // Test UI responsiveness during animation
    const clickStartTime = performance.now();
    
    await act(async () => {
      fireEvent.click(uiButton);
    });

    const clickEndTime = performance.now();
    const responseTime = clickEndTime - clickStartTime;

    // UI should remain responsive (< 100ms response time)
    expect(responseTime).toBeLessThanOrEqual(100);
    expect(onButtonClick).toHaveBeenCalledTimes(1);
  });

  test('should efficiently handle large wheel configurations', async () => {
    // Create a large wheel with many items
    const largeWheelItems = Array.from({ length: 100 }, (_, i) => ({
      id: `item-${i}`,
      name: `Item ${i}`,
      rarity: 'common' as const,
      probability: 1, // Will be normalized
      icon: '⚡',
      color: '#3498db',
      powerLevel: i
    }));

    const onSpinComplete = jest.fn();
    
    performance.mark('large-wheel-render-start');
    
    render(
      <TestWrapper>
        <WheelComponent
          items={largeWheelItems}
          onSpinComplete={onSpinComplete}
          luckModifier={1}
          isSpinning={false}
          wheelId="large-wheel-test"
          category="race"
        />
      </TestWrapper>
    );

    performance.mark('large-wheel-render-end');
    performance.measure('large-wheel-render', 'large-wheel-render-start', 'large-wheel-render-end');

    const renderMeasure = performance.getEntriesByName('large-wheel-render')[0];
    
    // Rendering should complete quickly even with many items
    expect(renderMeasure.duration).toBeLessThanOrEqual(500); // 500ms max

    // Test spinning performance with large wheel
    performance.mark('large-wheel-spin-start');
    
    const spinButton = screen.getByTestId('spin-button-large-wheel-test');
    
    await act(async () => {
      fireEvent.click(spinButton);
    });

    await act(async () => {
      await new Promise(resolve => {
        const checkCompletion = () => {
          if (onSpinComplete.mock.calls.length > 0) {
            resolve(undefined);
          } else {
            setTimeout(checkCompletion, 100);
          }
        };
        checkCompletion();
      });
    });

    performance.mark('large-wheel-spin-end');
    performance.measure('large-wheel-spin', 'large-wheel-spin-start', 'large-wheel-spin-end');

    const spinMeasure = performance.getEntriesByName('large-wheel-spin')[0];
    
    // Spinning should complete within reasonable time even with many items
    expect(spinMeasure.duration).toBeLessThanOrEqual(5000);
    expect(onSpinComplete).toHaveBeenCalledTimes(1);
  });
});