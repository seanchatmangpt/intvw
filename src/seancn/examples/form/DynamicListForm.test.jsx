import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { DynamicListForm } from './DynamicListForm';

describe('DynamicListForm', () => {
  it('renders input and add button', () => {
    render(<DynamicListForm />);
    
    const input = screen.getByRole('textbox');
    expect(input).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /add/i })).toBeInTheDocument();
  });

  it('adds item to list when add button is clicked', async () => {
    const user = userEvent.setup();
    render(<DynamicListForm />);
    
    const input = screen.getByRole('textbox');
    const addButton = screen.getByRole('button', { name: /add/i });
    
    await user.type(input, 'Item 1');
    await user.click(addButton);
    
    expect(screen.getByDisplayValue('Item 1')).toBeInTheDocument();
    expect(input).toHaveValue('');
  });

  it('removes item from list when remove button is clicked', async () => {
    const user = userEvent.setup();
    render(<DynamicListForm />);
    
    const input = screen.getByRole('textbox');
    const addButton = screen.getByRole('button', { name: /add/i });
    
    await user.type(input, 'Item 1');
    await user.click(addButton);
    
    const removeButton = screen.getByRole('button', { name: /remove/i });
    await user.click(removeButton);
    
    expect(screen.queryByDisplayValue('Item 1')).not.toBeInTheDocument();
  });

  it('does not add empty items', async () => {
    const user = userEvent.setup();
    render(<DynamicListForm />);
    
    const addButton = screen.getByRole('button', { name: /add/i });
    await user.click(addButton);
    
    const inputs = screen.getAllByRole('textbox');
    expect(inputs.length).toBe(1);
  });
});

