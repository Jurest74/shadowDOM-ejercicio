(function() {
  "use strict";
  const NAV_ITEMS = ["Inicio", "Productos", "Marcas", "Ofertas"];
  class SiteHeader extends HTMLElement {
    connectedCallback() {
      const style = document.createElement("style");
      style.textContent = `
      .sh-wrapper {
        background: #ffffff;
        border-bottom: 1px solid #e2e8f0;
        box-shadow: 0 1px 4px rgba(0, 0, 0, 0.06);
      }

      .sh-announce {
        background: #eff6ff;
        text-align: center;
        padding: 7px 16px;
        font-size: 12px;
        color: #1e40af;
        font-family: system-ui, -apple-system, sans-serif;
        letter-spacing: normal;
      }

      .sh-announce span {
        color: #1d4ed8;
        font-weight: 600;
      }

      .sh-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0 48px;
        height: 64px;
        gap: 32px;
      }

      .sh-logo {
        display: flex;
        align-items: center;
        gap: 8px;
        text-decoration: none;
        flex-shrink: 0;
        cursor: pointer;
      }

      .sh-logo-icon {
        font-size: 22px;
        line-height: 1;
      }

      .sh-logo-text {
        font-size: 19px;
        font-weight: 800;
        color: #0f172a;
        font-family: system-ui, -apple-system, sans-serif;
        letter-spacing: -0.5px;
      }

      .sh-nav {
        display: flex;
        align-items: center;
        gap: 4px;
        flex: 1;
        justify-content: center;
      }

      .sh-nav-link {
        color: #475569;
        text-decoration: none;
        font-size: 14px;
        font-weight: 500;
        font-family: system-ui, -apple-system, sans-serif;
        letter-spacing: normal;
        padding: 6px 14px;
        border-radius: 8px;
        transition: color 0.15s, background 0.15s;
        cursor: pointer;
      }

      .sh-nav-link:hover {
        color: #0f172a;
        background: #f1f5f9;
      }

      .sh-actions {
        display: flex;
        align-items: center;
        gap: 8px;
        flex-shrink: 0;
      }

      .sh-search {
        display: flex;
        align-items: center;
        gap: 8px;
        background: #f8fafc;
        border: 1px solid #e2e8f0;
        border-radius: 24px;
        padding: 7px 16px;
        width: 200px;
        cursor: text;
      }

      .sh-search-icon {
        font-size: 13px;
        color: #94a3b8;
      }

      .sh-search-placeholder {
        font-size: 13px;
        color: #94a3b8;
        font-family: system-ui, -apple-system, sans-serif;
        letter-spacing: normal;
      }

      .sh-icon-btn {
        width: 38px;
        height: 38px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 8px;
        cursor: pointer;
        font-size: 18px;
        color: #64748b;
        text-decoration: none;
        transition: background 0.15s, color 0.15s;
      }

      .sh-icon-btn:hover {
        background: #f1f5f9;
        color: #0f172a;
      }

      .sh-login {
        background: #2563eb;
        color: #ffffff;
        font-size: 13px;
        font-weight: 600;
        font-family: system-ui, -apple-system, sans-serif;
        letter-spacing: normal;
        padding: 8px 18px;
        border-radius: 8px;
        text-decoration: none;
        cursor: pointer;
        transition: background 0.15s;
        white-space: nowrap;
      }

      .sh-login:hover {
        background: #1d4ed8;
      }
    `;
      document.head.appendChild(style);
      this.innerHTML = `
      <header class="sh-wrapper">
        <div class="sh-announce">
          🚚 Envío gratis en compras mayores a <span>$500.000 COP</span>
        </div>
        <div class="sh-header">
          <a class="sh-logo" data-action="logo">
            <span class="sh-logo-icon">⚡</span>
            <span class="sh-logo-text">TechStore</span>
          </a>

          <nav class="sh-nav">
            ${NAV_ITEMS.map((item) => `
              <a class="sh-nav-link" data-nav="${item}">${item}</a>
            `).join("")}
          </nav>

          <div class="sh-actions">
            <div class="sh-search">
              <span class="sh-search-icon">🔍</span>
              <span class="sh-search-placeholder">Buscar productos...</span>
            </div>
            <a class="sh-icon-btn" data-action="cart">🛒</a>
            <a class="sh-icon-btn" data-action="wishlist">🤍</a>
            <a class="sh-login" data-action="login">Ingresar</a>
          </div>
        </div>
      </header>
    `;
      this._bindEvents();
    }
    disconnectedCallback() {
    }
    _bindEvents() {
      var _a, _b;
      this.querySelectorAll("[data-nav]").forEach((link) => {
        link.addEventListener("click", (e) => {
          e.preventDefault();
          this.dispatchEvent(
            new CustomEvent("nav-click", {
              detail: { item: e.currentTarget.dataset.nav },
              bubbles: true
              // composed: true  <-- ¿por qué esto importa?
            })
          );
        });
      });
      (_a = this.querySelector('[data-action="cart"]')) == null ? void 0 : _a.addEventListener("click", (e) => {
        e.preventDefault();
        this.dispatchEvent(new CustomEvent("cart-click", { bubbles: true }));
      });
      (_b = this.querySelector('[data-action="login"]')) == null ? void 0 : _b.addEventListener("click", (e) => {
        e.preventDefault();
        this.dispatchEvent(new CustomEvent("login-click", { bubbles: true }));
      });
    }
  }
  customElements.define("site-header", SiteHeader);
})();
