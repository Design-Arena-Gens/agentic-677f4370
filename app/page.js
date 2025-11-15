'use client';

export default function Home() {
  const catImages = [
    {
      id: 1,
      url: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=500&q=80",
      alt: "Orange tabby cat"
    },
    {
      id: 2,
      url: "https://images.unsplash.com/photo-1495360010541-f48722b34f7d?w=500&q=80",
      alt: "Gray cat with green eyes"
    },
    {
      id: 3,
      url: "https://images.unsplash.com/photo-1573865526739-10c1dd7aa5b0?w=500&q=80",
      alt: "Fluffy white and gray cat"
    },
    {
      id: 4,
      url: "https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=500&q=80",
      alt: "Curious tabby cat"
    },
    {
      id: 5,
      url: "https://images.unsplash.com/photo-1574158622682-e40e69881006?w=500&q=80",
      alt: "Black and white tuxedo cat"
    }
  ];

  return (
    <main style={{
      minHeight: '100vh',
      padding: '2rem',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      <h1 style={{
        textAlign: 'center',
        color: 'white',
        fontSize: '3rem',
        marginBottom: '3rem',
        textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
      }}>
        🐱 5 Beautiful Cats 🐱
      </h1>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '2rem',
        maxWidth: '1400px',
        margin: '0 auto'
      }}>
        {catImages.map((cat) => (
          <div
            key={cat.id}
            style={{
              background: 'white',
              borderRadius: '20px',
              overflow: 'hidden',
              boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
              transition: 'transform 0.3s ease',
              cursor: 'pointer'
            }}
            onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-10px)'}
            onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
          >
            <img
              src={cat.url}
              alt={cat.alt}
              style={{
                width: '100%',
                height: '300px',
                objectFit: 'cover'
              }}
            />
            <div style={{
              padding: '1.5rem',
              textAlign: 'center'
            }}>
              <h2 style={{
                margin: 0,
                color: '#333',
                fontSize: '1.25rem'
              }}>
                Cat #{cat.id}
              </h2>
              <p style={{
                margin: '0.5rem 0 0 0',
                color: '#666',
                fontSize: '0.9rem'
              }}>
                {cat.alt}
              </p>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
