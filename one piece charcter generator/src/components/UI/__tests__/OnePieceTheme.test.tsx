import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { OnePieceButton, OnePieceCard, OnePieceBadge, OnePieceProgressBar } from '../OnePieceTheme';

// Mock framer-motion
jest.mock('framer-motion', () => ({
  motion: {
    button: ({ children, onClick, disabled, ...props }: any) => (
      <button onClick={onClick} disabled={disabled} {...props}>
        {children}
      </button>
    ),
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>
  }
}));

describe('OnePieceTheme Components', () => {
  describe('OnePieceButton', () => {
    it('renders button with correct text', () => {
      render(<OnePieceButton>Test Button</OnePieceButton>);
      expect(screen.getByText('Test Button')).toBeInTheDocument();
    });

    it('calls onClick when clicked', () => {
      const handleClick = jest.fn();
      render(<OnePieceButton onClick={handleClick}>Click Me</OnePieceButton>);
      
      fireEvent.click(screen.getByText('Click Me'));
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('is disabled when disabled prop is true', () => {
      render(<OnePieceButton disabled>Disabled Button</OnePieceButton>);
      const button = screen.getByText('Disabled Button');
      expect(button).toBeDisabled();
    });

    it('shows loading spinner when isLoading is true', () => {
      const { container } = render(<OnePieceButton isLoading>Loading Button</OnePieceButton>);
      const spinner = container.querySelector('.spinner');
      expect(spinner).toBeInTheDocument();
    });
  });

  describe('OnePieceCard', () => {
    it('renders card with title', () => {
      render(
        <OnePieceCard title="Test Card">
          <div>Card Content</div>
        </OnePieceCard>
      );
      
      expect(screen.getByText('Test Card')).toBeInTheDocument();
      expect(screen.getByText('Card Content')).toBeInTheDocument();
    });

    it('shows WANTED stamp for wanted-poster variant', () => {
      render(
        <OnePieceCard title="Wanted Poster" variant="wanted-poster">
          <div>Poster Content</div>
        </OnePieceCard>
      );
      
      expect(screen.getByText('WANTED')).toBeInTheDocument();
    });
  });

  describe('OnePieceBadge', () => {
    it('renders badge with correct rarity', () => {
      render(<OnePieceBadge rarity="mythic">Mythic Item</OnePieceBadge>);
      expect(screen.getByText('Mythic Item')).toBeInTheDocument();
    });
  });

  describe('OnePieceProgressBar', () => {
    it('renders progress bar with correct percentage', () => {
      render(<OnePieceProgressBar progress={75} label="Test Progress" />);
      expect(screen.getByText('Test Progress')).toBeInTheDocument();
      expect(screen.getByText('75%')).toBeInTheDocument();
    });

    it('caps progress at 100%', () => {
      render(<OnePieceProgressBar progress={150} />);
      expect(screen.getByText('100%')).toBeInTheDocument();
    });

    it('floors negative progress to 0%', () => {
      render(<OnePieceProgressBar progress={-25} />);
      expect(screen.getByText('0%')).toBeInTheDocument();
    });
  });
});