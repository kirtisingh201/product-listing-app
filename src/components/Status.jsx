export const ErrorBox = ({ message, onRetry }) => (
  <div className="status error" role="alert">
    <p>Something went wrong: {message}</p>
    {onRetry && <button className="btn" onClick={onRetry}>Retry</button>}
  </div>
);

export const Empty = ({ children }) => <div className="status">{children}</div>;
