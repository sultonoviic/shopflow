export default function Spinner({ full }) {
  if (full) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '50vh' }}>
        <div className="spinner" />
      </div>
    );
  }
  return <div className="spinner" />;
}
