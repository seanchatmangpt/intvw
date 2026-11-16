import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { FullForm } from './FullForm';

describe('FullForm', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  it('renders all form fields', () => {
    render(<FullForm />);
    
    expect(screen.getByText(/first name/i)).toBeInTheDocument();
    expect(screen.getByText(/last name/i)).toBeInTheDocument();
    expect(screen.getAllByText(/email/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/category/i).length).toBeGreaterThan(0);
    expect(screen.getByRole('combobox')).toBeInTheDocument();
    expect(screen.getByText(/subscribe to newsletter/i)).toBeInTheDocument();
    expect(screen.getByText(/notification type/i)).toBeInTheDocument();
    expect(screen.getByText(/tags/i)).toBeInTheDocument();
  });

  it('updates input values when typing', async () => {
    const user = userEvent.setup({ delay: null });
    render(<FullForm />);
    
    const firstNameInput = screen.getByPlaceholderText(/first name/i);
    await user.type(firstNameInput, 'John');
    
    expect(firstNameInput).toHaveValue('John');
  });

  it('updates select value when option is selected', async () => {
    const user = userEvent.setup({ delay: null });
    render(<FullForm />);
    
    const categorySelect = screen.getByRole('combobox');
    await user.selectOptions(categorySelect, 'furniture');
    
    expect(categorySelect).toHaveValue('furniture');
  });

  it('toggles checkbox when clicked', async () => {
    const user = userEvent.setup({ delay: null });
    render(<FullForm />);
    
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).not.toBeChecked();
    
    await user.click(checkbox);
    expect(checkbox).toBeChecked();
  });

  it('updates radio selection', async () => {
    const user = userEvent.setup({ delay: null });
    render(<FullForm />);
    
    const radios = screen.getAllByRole('radio');
    expect(radios[0]).toBeChecked();
    
    await user.click(radios[1]);
    expect(radios[0]).not.toBeChecked();
    expect(radios[1]).toBeChecked();
  });

  it('adds and removes tags', async () => {
    const user = userEvent.setup({ delay: null });
    render(<FullForm />);
    
    const tagInput = screen.getByPlaceholderText(/add tag/i);
    const addButton = screen.getByRole('button', { name: /^add$/i });
    
    await user.type(tagInput, 'tag1');
    await user.click(addButton);
    
    expect(screen.getByDisplayValue('tag1')).toBeInTheDocument();
    
    const removeButton = screen.getByRole('button', { name: /remove/i });
    await user.click(removeButton);
    
    expect(screen.queryByDisplayValue('tag1')).not.toBeInTheDocument();
  });

  it('renders submit and cancel buttons', () => {
    render(<FullForm />);
    
    expect(screen.getByRole('button', { name: /submit/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /cancel/i })).toBeInTheDocument();
  });
});

