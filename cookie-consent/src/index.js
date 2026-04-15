class CookieConsent extends HTMLElement {
  connectedCallback() {
    // ----------------------------------------------------------------
    // PROBLEMA 1: Los estilos se inyectan en el <head> del documento.
    // El CSS del host puede pisarlos con !important desde afuera.
    // ----------------------------------------------------------------
    const style = document.createElement('style');
    style.textContent = `
      .cookie-banner {
        position: fixed;
        bottom: 0;
        left: 0;
        right: 0;
        background: #0f172a;
        padding: 20px 40px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 32px;
        z-index: 9999;
        box-shadow: 0 -4px 32px rgba(0, 0, 0, 0.4);
      }

      .cookie-info {
        display: flex;
        align-items: center;
        gap: 20px;
        flex: 1;
      }

      .cookie-icon {
        font-size: 40px;
        flex-shrink: 0;
        line-height: 1;
      }

      .cookie-title {
        margin: 0 0 6px;
        font-size: 16px;
        font-weight: 700;
        color: #f8fafc;
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        letter-spacing: normal;
        line-height: 1.4;
        text-transform: none;
      }

      .cookie-desc {
        margin: 0;
        font-size: 13px;
        color: #94a3b8;
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        line-height: 1.5;
        letter-spacing: normal;
        text-transform: none;
      }

      .cookie-actions {
        display: flex;
        gap: 12px;
        flex-shrink: 0;
      }

      .btn-accept {
        background: #6366f1;
        color: #ffffff;
        border: none;
        padding: 12px 24px;
        border-radius: 8px;
        font-size: 14px;
        font-weight: 600;
        cursor: pointer;
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        letter-spacing: normal;
        text-transform: none;
        line-height: 1;
        transition: background 0.2s;
      }

      .btn-accept:hover {
        background: #4f46e5;
      }

      .btn-reject {
        background: transparent;
        color: #94a3b8;
        border: 1px solid #334155;
        padding: 12px 24px;
        border-radius: 8px;
        font-size: 14px;
        font-weight: 500;
        cursor: pointer;
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        letter-spacing: normal;
        text-transform: none;
        line-height: 1;
        transition: border-color 0.2s;
      }

      .btn-reject:hover {
        border-color: #94a3b8;
      }
    `;
    document.head.appendChild(style);

    // ----------------------------------------------------------------
    // PROBLEMA 2: El HTML se monta directo en el DOM del host.
    // El CSS global de la página puede llegar a estos elementos.
    // ----------------------------------------------------------------
    this.innerHTML = `
      <div class="cookie-banner">
        <div class="cookie-info">
          <span class="cookie-icon">🍪</span>
          <div>
            <p class="cookie-title">Usamos cookies</p>
            <p class="cookie-desc">
              Utilizamos cookies para mejorar tu experiencia de navegación,
              personalizar contenido y analizar el tráfico del sitio.
            </p>
          </div>
        </div>
        <div class="cookie-actions">
          <button class="btn-reject">Solo necesarias</button>
          <button class="btn-accept">Aceptar todas</button>
        </div>
      </div>
    `;

    this.querySelector('.btn-accept').addEventListener('click', () => {
      this._decidir(true);
    });

    this.querySelector('.btn-reject').addEventListener('click', () => {
      this._decidir(false);
    });
  }

  _decidir(aceptado) {
    // ----------------------------------------------------------------
    // PROBLEMA 3: Sin composed:true el evento no puede cruzar el
    // shadow boundary. Cuando arreglen el componente con Shadow DOM
    // y olviden este flag, el evento dejará de llegar al host.
    // ----------------------------------------------------------------
    this.dispatchEvent(
      new CustomEvent('cookie-decision', {
        detail: { aceptado, timestamp: Date.now() },
        bubbles: true,
        // composed: true  <-- ¿por qué esto importa?
      }),
    );
    this.remove();
  }
}

customElements.define('cookie-consent', CookieConsent);
