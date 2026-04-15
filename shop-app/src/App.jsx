const categorias = [
  { nombre: 'Laptops',      emoji: '💻', cantidad: 48 },
  { nombre: 'Smartphones',  emoji: '📱', cantidad: 132 },
  { nombre: 'Audio',        emoji: '🎧', cantidad: 67 },
  { nombre: 'Tablets',      emoji: '📲', cantidad: 29 },
  { nombre: 'Wearables',    emoji: '⌚', cantidad: 41 },
  { nombre: 'Accesorios',   emoji: '🖱️', cantidad: 215 },
];

const productos = [
  {
    id: 1,
    nombre: 'MacBook Pro 14"',
    descripcion: 'Chip M3 Pro · 18 GB RAM · 512 GB SSD',
    precio: 7_499_000,
    original: 8_299_000,
    badge: 'Más vendido',
    badgeColor: '#f59e0b',
    emoji: '💻',
    rating: 4.9,
    reviews: 1284,
  },
  {
    id: 2,
    nombre: 'iPhone 15 Pro',
    descripcion: 'Titanio natural · 256 GB · Dynamic Island',
    precio: 4_199_000,
    original: null,
    badge: 'Nuevo',
    badgeColor: '#10b981',
    emoji: '📱',
    rating: 4.8,
    reviews: 3421,
  },
  {
    id: 3,
    nombre: 'Sony WH-1000XM5',
    descripcion: 'Cancelación de ruido · 30h batería · Bluetooth 5.2',
    precio: 1_290_000,
    original: 1_599_000,
    badge: '-19%',
    badgeColor: '#ef4444',
    emoji: '🎧',
    rating: 4.7,
    reviews: 892,
  },
  {
    id: 4,
    nombre: 'iPad Air M2',
    descripcion: 'Pantalla Liquid Retina 11" · 128 GB · Wi-Fi 6E',
    precio: 2_799_000,
    original: 2_999_000,
    badge: 'Oferta',
    badgeColor: '#ef4444',
    emoji: '📲',
    rating: 4.6,
    reviews: 567,
  },
  {
    id: 5,
    nombre: 'Apple Watch Ultra 2',
    descripcion: 'Titanio · GPS + Cellular · 60h batería',
    precio: 3_999_000,
    original: null,
    badge: null,
    badgeColor: null,
    emoji: '⌚',
    rating: 4.9,
    reviews: 334,
  },
  {
    id: 6,
    nombre: 'Samsung Galaxy S24',
    descripcion: '6.2" · Snapdragon 8 Gen 3 · 256 GB',
    precio: 3_299_000,
    original: 3_799_000,
    badge: '-13%',
    badgeColor: '#ef4444',
    emoji: '📱',
    rating: 4.5,
    reviews: 2108,
  },
];

const formatCOP = (n) =>
  new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(n);

const Estrellas = ({ rating }) => {
  const llenas = Math.floor(rating);
  const media  = rating % 1 >= 0.5;
  return (
    <span style={{ color: '#f59e0b', fontSize: 12, letterSpacing: 1 }}>
      {'★'.repeat(llenas)}{media ? '½' : ''}{'☆'.repeat(5 - llenas - (media ? 1 : 0))}
    </span>
  );
};

export default function App() {
  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: 'system-ui, -apple-system, sans-serif', paddingBottom: 140 }}>

      {/* Barra de anuncio */}
      <div style={{
        background: '#0f172a',
        color: '#e2e8f0',
        textAlign: 'center',
        padding: '8px 16px',
        fontSize: 13,
        fontFamily: 'system-ui, sans-serif',
        letterSpacing: 'normal',
      }}>
        🚚 Envío gratis en compras mayores a{' '}
        <span style={{ color: '#38bdf8', fontWeight: 600 }}>$500.000 COP</span>
        {' '}· Devoluciones gratis en 30 días
      </div>

      {/* Hero */}
      <div style={{
        background: 'linear-gradient(135deg, #0f172a 0%, #1e3a5f 50%, #0f172a 100%)',
        padding: '72px 80px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 48,
        overflow: 'hidden',
        position: 'relative',
      }}>
        {/* Círculo decorativo */}
        <div style={{
          position: 'absolute', right: -80, top: -80,
          width: 400, height: 400,
          borderRadius: '50%',
          background: 'rgba(56, 189, 248, 0.06)',
          border: '1px solid rgba(56, 189, 248, 0.1)',
        }} />

        <div style={{ flex: 1, zIndex: 1 }}>
          <span style={{
            display: 'inline-block',
            background: 'rgba(56, 189, 248, 0.15)',
            color: '#38bdf8',
            fontSize: 12,
            fontWeight: 600,
            padding: '4px 12px',
            borderRadius: 99,
            marginBottom: 20,
            letterSpacing: 1,
            textTransform: 'uppercase',
            fontFamily: 'system-ui, sans-serif',
          }}>
            Nuevo · Colección 2025
          </span>

          <h1 style={{
            margin: '0 0 16px',
            fontSize: 52,
            fontWeight: 900,
            color: '#f8fafc',
            lineHeight: 1.1,
            letterSpacing: '-1px',
            fontFamily: 'system-ui, sans-serif',
          }}>
            MacBook Pro<br />
            <span style={{ color: '#38bdf8' }}>con chip M3 Pro</span>
          </h1>

          <span style={{
            display: 'block',
            fontSize: 16,
            color: '#94a3b8',
            marginBottom: 32,
            lineHeight: 1.6,
            fontFamily: 'system-ui, sans-serif',
            letterSpacing: 'normal',
            maxWidth: 420,
          }}>
            El portátil más potente de Apple llega a Colombia.
            Rendimiento extraordinario para profesionales exigentes.
          </span>

          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <div role="button" style={{
              background: '#38bdf8',
              color: '#0f172a',
              padding: '14px 28px',
              borderRadius: 10,
              fontSize: 15,
              fontWeight: 700,
              cursor: 'pointer',
              fontFamily: 'system-ui, sans-serif',
              letterSpacing: 'normal',
            }}>
              Ver ahora →
            </div>
            <div role="button" style={{
              color: '#94a3b8',
              fontSize: 14,
              cursor: 'pointer',
              fontFamily: 'system-ui, sans-serif',
              letterSpacing: 'normal',
            }}>
              Ver todos los Macs
            </div>
          </div>
        </div>

        <div style={{
          fontSize: 180,
          lineHeight: 1,
          filter: 'drop-shadow(0 32px 48px rgba(0,0,0,0.5))',
          zIndex: 1,
        }}>
          💻
        </div>
      </div>

      {/* Categorías */}
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '48px 32px 0' }}>
        <h2 style={{
          margin: '0 0 24px',
          fontSize: 22,
          fontWeight: 700,
          color: '#0f172a',
          fontFamily: 'system-ui, sans-serif',
          letterSpacing: '-0.3px',
        }}>
          Explorar categorías
        </h2>

        <div style={{ display: 'flex', gap: 12, overflowX: 'auto', paddingBottom: 8 }}>
          {categorias.map((cat) => (
            <a key={cat.nombre} href="#" style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 8,
              background: '#fff',
              border: '1px solid #e2e8f0',
              borderRadius: 16,
              padding: '20px 28px',
              textDecoration: 'none',
              minWidth: 110,
              cursor: 'pointer',
              transition: 'border-color 0.2s',
            }}>
              <span style={{ fontSize: 32 }}>{cat.emoji}</span>
              <span style={{
                fontSize: 13,
                fontWeight: 600,
                color: '#1e293b',
                fontFamily: 'system-ui, sans-serif',
                letterSpacing: 'normal',
                whiteSpace: 'nowrap',
              }}>
                {cat.nombre}
              </span>
              <span style={{
                fontSize: 11,
                color: '#94a3b8',
                fontFamily: 'system-ui, sans-serif',
                letterSpacing: 'normal',
              }}>
                {cat.cantidad} items
              </span>
            </a>
          ))}
        </div>
      </div>

      {/* Grid de productos */}
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '48px 32px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <h2 style={{
            margin: 0,
            fontSize: 22,
            fontWeight: 700,
            color: '#0f172a',
            fontFamily: 'system-ui, sans-serif',
            letterSpacing: '-0.3px',
          }}>
            Productos destacados
          </h2>
          <div role="button" style={{
            fontSize: 13,
            fontWeight: 600,
            color: '#2563eb',
            cursor: 'pointer',
            fontFamily: 'system-ui, sans-serif',
            letterSpacing: 'normal',
          }}>
            Ver todos →
          </div>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: 20,
        }}>
          {productos.map((p) => (
            <div key={p.id} style={{
              background: '#fff',
              borderRadius: 16,
              border: '1px solid #e2e8f0',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              transition: 'box-shadow 0.2s',
            }}>
              {/* Imagen */}
              <div style={{
                background: 'linear-gradient(135deg, #f1f5f9, #e2e8f0)',
                height: 180,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 80,
                position: 'relative',
              }}>
                {p.emoji}
                {p.badge && (
                  <span style={{
                    position: 'absolute',
                    top: 12,
                    left: 12,
                    background: p.badgeColor,
                    color: '#fff',
                    fontSize: 11,
                    fontWeight: 700,
                    padding: '3px 8px',
                    borderRadius: 6,
                    fontFamily: 'system-ui, sans-serif',
                    letterSpacing: 'normal',
                  }}>
                    {p.badge}
                  </span>
                )}
              </div>

              {/* Info */}
              <div style={{ padding: '20px 20px', flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
                <h3 style={{
                  margin: 0,
                  fontSize: 16,
                  fontWeight: 700,
                  color: '#0f172a',
                  fontFamily: 'system-ui, sans-serif',
                  letterSpacing: '-0.2px',
                }}>
                  {p.nombre}
                </h3>

                <span style={{
                  fontSize: 12,
                  color: '#64748b',
                  fontFamily: 'system-ui, sans-serif',
                  letterSpacing: 'normal',
                  lineHeight: 1.4,
                }}>
                  {p.descripcion}
                </span>

                {/* Rating */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 2 }}>
                  <Estrellas rating={p.rating} />
                  <span style={{
                    fontSize: 12,
                    color: '#64748b',
                    fontFamily: 'system-ui, sans-serif',
                    letterSpacing: 'normal',
                  }}>
                    {p.rating} ({p.reviews.toLocaleString('es-CO')})
                  </span>
                </div>

                {/* Precio */}
                <div style={{ marginTop: 'auto', paddingTop: 12, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
                  <div>
                    {p.original && (
                      <span style={{
                        display: 'block',
                        fontSize: 12,
                        color: '#94a3b8',
                        textDecoration: 'line-through',
                        fontFamily: 'system-ui, sans-serif',
                        letterSpacing: 'normal',
                      }}>
                        {formatCOP(p.original)}
                      </span>
                    )}
                    <span style={{
                      fontSize: 20,
                      fontWeight: 800,
                      color: '#0f172a',
                      fontFamily: 'system-ui, sans-serif',
                      letterSpacing: '-0.5px',
                    }}>
                      {formatCOP(p.precio)}
                    </span>
                  </div>

                  <div role="button" style={{
                    background: '#0f172a',
                    color: '#fff',
                    padding: '10px 18px',
                    borderRadius: 10,
                    fontSize: 13,
                    fontWeight: 600,
                    textDecoration: 'none',
                    fontFamily: 'system-ui, sans-serif',
                    letterSpacing: 'normal',
                    whiteSpace: 'nowrap',
                    cursor: 'pointer',
                  }}>
                    Agregar 🛒
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Banner promocional */}
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 32px 48px' }}>
        <div style={{
          background: 'linear-gradient(135deg, #1e40af, #7c3aed)',
          borderRadius: 20,
          padding: '48px 56px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 32,
        }}>
          <div>
            <h2 style={{
              margin: '0 0 8px',
              fontSize: 28,
              fontWeight: 800,
              color: '#fff',
              fontFamily: 'system-ui, sans-serif',
              letterSpacing: '-0.5px',
            }}>
              Paga en hasta 36 cuotas sin interés
            </h2>
            <span style={{
              fontSize: 15,
              color: 'rgba(255,255,255,0.75)',
              fontFamily: 'system-ui, sans-serif',
              letterSpacing: 'normal',
            }}>
              Con tarjetas Visa, Mastercard y American Express
            </span>
          </div>
          <div role="button" style={{
            background: '#fff',
            color: '#1e40af',
            padding: '14px 28px',
            borderRadius: 10,
            fontSize: 14,
            fontWeight: 700,
            cursor: 'pointer',
            fontFamily: 'system-ui, sans-serif',
            letterSpacing: 'normal',
            whiteSpace: 'nowrap',
            flexShrink: 0,
          }}>
            Conocer más
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer style={{
        background: '#0f172a',
        color: '#64748b',
        padding: '48px 80px 32px',
        marginTop: 'auto',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 48, marginBottom: 40 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <span style={{ fontSize: 20 }}>⚡</span>
              <span style={{ fontSize: 16, fontWeight: 800, color: '#f8fafc', fontFamily: 'system-ui, sans-serif', letterSpacing: '-0.3px' }}>TechStore</span>
            </div>
            <span style={{ fontSize: 13, fontFamily: 'system-ui, sans-serif', letterSpacing: 'normal', lineHeight: 1.6 }}>
              Tu tienda de tecnología de confianza.<br />Bogotá, Colombia.
            </span>
          </div>
          {[
            { titulo: 'Productos', links: ['Laptops', 'Smartphones', 'Audio', 'Tablets'] },
            { titulo: 'Soporte',   links: ['Centro de ayuda', 'Devoluciones', 'Garantía', 'Contacto'] },
            { titulo: 'Empresa',   links: ['Quiénes somos', 'Blog', 'Trabaja con nosotros', 'Prensa'] },
          ].map((col) => (
            <div key={col.titulo}>
              <span style={{ display: 'block', fontSize: 12, fontWeight: 700, color: '#e2e8f0', marginBottom: 12, textTransform: 'uppercase', letterSpacing: 1, fontFamily: 'system-ui, sans-serif' }}>
                {col.titulo}
              </span>
              {col.links.map((link) => (
                <div key={link} role="button" style={{ display: 'block', fontSize: 13, color: '#64748b', marginBottom: 8, fontFamily: 'system-ui, sans-serif', letterSpacing: 'normal', cursor: 'pointer' }}>
                  {link}
                </div>
              ))}
            </div>
          ))}
        </div>
        <div style={{ borderTop: '1px solid #1e293b', paddingTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 12, fontFamily: 'system-ui, sans-serif', letterSpacing: 'normal' }}>
            © 2025 TechStore SAS. Todos los derechos reservados.
          </span>
          <span style={{ fontSize: 12, fontFamily: 'system-ui, sans-serif', letterSpacing: 'normal' }}>
            🇨🇴 Colombia · NIT 900.123.456-7
          </span>
        </div>
      </footer>

    </div>
  );
}
