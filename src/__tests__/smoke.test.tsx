import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';

describe('Smoke test', () => {
  it('renders a React element', () => {
    render(<div>QuackSec</div>);
    expect(screen.getByText('QuackSec')).toBeInTheDocument();
  });
});
