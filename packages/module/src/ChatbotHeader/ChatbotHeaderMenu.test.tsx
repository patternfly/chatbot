import { createRef } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { ChatbotHeaderMenu } from './ChatbotHeaderMenu';
import '@testing-library/jest-dom';

describe('ChatbotHeaderMenu', () => {
  it('should render ChatbotHeaderMenu with custom class', () => {
    const { container } = render(<ChatbotHeaderMenu className="custom-header-menu" onMenuToggle={jest.fn()} />);

    expect(container.querySelector('.custom-header-menu')).toBeTruthy();
  });

  it('should call onMenuToggle when ChatbotHeaderMenu button is clicked', () => {
    const onMenuToggle = jest.fn();
    render(<ChatbotHeaderMenu className="custom-header-menu" onMenuToggle={onMenuToggle} />);
    fireEvent.click(screen.getByRole('button', { name: 'Chat history drawer' }));

    expect(onMenuToggle).toHaveBeenCalled();
  });

  it('updates the accessible name and attaches innerRef to the menu button', () => {
    const innerRef = createRef<HTMLButtonElement>();
    const onMenuToggle = jest.fn();
    const { rerender } = render(<ChatbotHeaderMenu onMenuToggle={onMenuToggle} innerRef={innerRef} />);
    expect(screen.getByRole('button', { name: 'Chat history drawer' })).toBeInTheDocument();

    rerender(<ChatbotHeaderMenu onMenuToggle={onMenuToggle} menuAriaLabel="Show conversations" innerRef={innerRef} />);

    expect(innerRef.current).toBe(screen.getByRole('button', { name: 'Show conversations' }));
  });

  it('should handle isCompact', () => {
    render(
      <ChatbotHeaderMenu className="custom-header-menu" onMenuToggle={jest.fn()} isCompact data-testid="button" />
    );
    expect(screen.getByTestId('button')).toHaveClass('pf-m-compact');
  });
});
