export function QueryState({ loading, error, children }) {
  if (loading) {
    return <p className="py-16 text-center text-sm text-[#8a8d91]">Loading data…</p>;
  }
  if (error) {
    return (
      <div className="py-16 text-center">
        <p className="text-sm font-semibold text-[#1c1e21]">Backend is not working</p>
        <p className="mt-2 text-sm text-[#8a8d91]">Start the backend, then refresh this page.</p>
      </div>
    );
  }
  return children;
}

export default QueryState;
