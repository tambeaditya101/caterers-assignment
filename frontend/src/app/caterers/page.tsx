'use client';

import { useEffect, useState } from 'react';

type Caterer = {
  id: number;
  name: string;
  location: string;
  pricePerPlate: number;
  cuisines: string[];
  rating: number;
};

let deployedBackend = 'https://caterers-assignment.onrender.com';

export default function CaterersPage() {
  const [caterers, setCaterers] = useState<Caterer[]>([]);
  const [search, setSearch] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    console.log('fetching caterers');
    fetch(`${deployedBackend}/api/caterers`)
      .then((res) => res.json())
      .then((data) => {
        console.log('fetched caterers', data);
        setCaterers(data?.caterers);
        setLoading(false);
      })
      .catch((err) => {
        console.log('failed to fetch caterers', err);
        setLoading(false);
      });
  }, []);

  const filtered = caterers.filter((c) => {
    const nameMatch = c.name.toLowerCase().includes(search.toLowerCase());
    const priceMatch = maxPrice === '' || c.pricePerPlate <= Number(maxPrice);
    return nameMatch && priceMatch;
  });

  if (loading) {
    return <p style={{ padding: '40px', textAlign: 'center' }}>Loading...</p>;
  }

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '20px' }}>
      <h1 style={{ fontSize: '24px', marginBottom: '20px' }}>Caterers</h1>

      <div
        style={{
          display: 'flex',
          gap: '12px',
          marginBottom: '24px',
          flexWrap: 'wrap',
        }}
      >
        <input
          type='text'
          placeholder='Search by name'
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            flex: 1,
            minWidth: '200px',
            padding: '8px 12px',
            border: '1px solid #ccc',
            borderRadius: '6px',
            fontSize: '14px',
          }}
        />
        <input
          type='number'
          placeholder='Max price per plate'
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
          style={{
            width: '180px',
            padding: '8px 12px',
            border: '1px solid #ccc',
            borderRadius: '6px',
            fontSize: '14px',
          }}
        />
      </div>

      <p style={{ color: '#666', fontSize: '13px', marginBottom: '16px' }}>
        {filtered.length} caterer{filtered.length !== 1 ? 's' : ''} found
      </p>

      {filtered.length === 0 ? (
        <p
          style={{ color: '#3a3535ff', textAlign: 'center', marginTop: '40px' }}
        >
          No caterers match your search.
        </p>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '16px',
          }}
        >
          {filtered.map((caterer) => (
            <div
              key={caterer.id}
              style={{
                border: '1px solid #e0e0e0',
                borderRadius: '8px',
                padding: '16px',
                backgroundColor: '#fff',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <h3 style={{ margin: 0, fontSize: '16px', color: '#555' }}>
                  {caterer.name}
                </h3>
                <span
                  style={{
                    backgroundColor: '#7c6626ff',
                    padding: '2px 8px',
                    borderRadius: '4px',
                    fontSize: '13px',
                    fontWeight: 500,
                  }}
                >
                  {caterer.rating} / 5
                </span>
              </div>

              <p style={{ color: '#555', fontSize: '14px', margin: '8px 0' }}>
                {caterer.location}
              </p>

              <p style={{ fontWeight: 600, margin: '8px 0', color: '#555' }}>
                Rs. {caterer.pricePerPlate}{' '}
                <span
                  style={{ fontWeight: 400, color: '#888', fontSize: '13px' }}
                >
                  per plate
                </span>
              </p>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '6px',
                  marginTop: '10px',
                }}
              >
                {caterer.cuisines.map((cuisine) => (
                  <span
                    key={cuisine}
                    style={{
                      backgroundColor: '#eef2ff',
                      color: '#4338ca',
                      fontSize: '12px',
                      padding: '3px 8px',
                      borderRadius: '12px',
                    }}
                  >
                    {cuisine}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
