import Link from 'next/link';

export default function Home() {
  return (
    <div style={{ textAlign: 'center', padding: '80px 20px' }}>
      <h1 style={{ fontSize: '28px', marginBottom: '12px' }}>Caterer Search</h1>
      <p style={{ color: '#666', marginBottom: '24px' }}>
        Find caterers for your event
      </p>
      <Link
        href='/caterers'
        style={{
          display: 'inline-block',
          backgroundColor: '#2563eb',
          color: '#fff',
          padding: '10px 24px',
          borderRadius: '6px',
          textDecoration: 'none',
        }}
      >
        View Caterers
      </Link>
    </div>
  );
}
