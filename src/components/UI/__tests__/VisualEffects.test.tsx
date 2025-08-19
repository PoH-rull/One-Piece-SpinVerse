import React from 'react';
import { render, screen } from '@testing-library/react';
import VisualEffects from '../VisualEffects';
import { RarityTier } from '../../../types/core';

// Mock framer-motion
jest.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>
  },
  AnimatePresence: ({ children }: any) => <div>{children}</div>
}));

describe('VisualEffects Component', () => {
  it('renders without crashing', () => {
    render(
      <VisualEffects 
        rarity={RarityTier.COMMON} 
        isActive={false} 
        effectType="wheel"
      >
        <div>Test Content</div>
      </VisualEffects>
    );
    
    expect(screen.getByText('Test Content')).toBeInTheDocument();
  });

  it('applies active class when isActive is true', () => {
    const { container } = render(
      <VisualEffects 
        rarity={RarityTier.EPIC} 
        isActive={true} 
        effectType="result"
      >
        <div>Test Content</div>
      </VisualEffects>
    );
    
    const visualEffectsContainer = container.querySelector('.visualEffectsContainer');
    expect(visualEffectsContainer).toHaveClass('active');
  });

  it('renders particle container for high rarity items', () => {
    const { container } = render(
      <VisualEffects 
        rarity={RarityTier.MYTHIC} 
        isActive={true} 
        effectType="result"
      >
        <div>Test Content</div>
      </VisualEffects>
    );
    
    const particleContainer = container.querySelector('.particleContainer');
    expect(particleContainer).toBeInTheDocument();
  });

  it('does not show special effects for common rarity', () => {
    const { container } = render(
      <VisualEffects 
        rarity={RarityTier.COMMON} 
        isActive={true} 
        effectType="result"
      >
        <div>Test Content</div>
      </VisualEffects>
    );
    
    // Should not have glow effect for common rarity
    const visualEffectsContainer = container.querySelector('.visualEffectsContainer');
    expect(visualEffectsContainer?.getAttribute('style')).toContain('filter: none');
  });
});