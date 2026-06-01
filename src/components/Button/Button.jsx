import './Button.css';

export const Button = ({
  children,
  variant = 'primary',
  isDisabled,
  isLoading,
  onClick
}) => {
  return (
    <button
      onClick={onClick}
      disabled={isDisabled || isLoading}
      className={`btn btn-${variant} ${isDisabled ? 'btn-disabled' : ''} ${isLoading ? 'btn-loading' : ''}`}
    >
      {isLoading && <span data-testid="spinner">Loading...</span>}
      {children}
    </button>
  );
};