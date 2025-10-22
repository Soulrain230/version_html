 function cambioTemas(tema, fuente, tamaño) {
    
        const root = document.documentElement;
            
        switch (tema) {  // Cambia a 'claro', 'oscuro' o 'intermedio'
            case 'claro':
            root.style.setProperty('--bg-color', '#f5f7fa');
            root.style.setProperty('--bg-color-table', '#fff');
            root.style.setProperty('--bg-color-form', '#fff');
            root.style.setProperty('--bg-color-form-label', '#333');
            root.style.setProperty('--bg-color-input', '#fff');
            root.style.setProperty('--color-input', '#333');
            root.style.setProperty('--color-input-border', '#bfc9d4');
            root.style.setProperty('--color-fieldset-border', '#bfc9d4');
            root.style.setProperty('--color-legend', '#2a4d69');
            root.style.setProperty('--color-h', '#2a4d69');
            root.style.setProperty('--bg-color-button', '#2a4d69');
            root.style.setProperty('--color-button', '#fff');
            root.style.setProperty('--color-button-hover', '#38618c');
            root.style.setProperty('--color-input-checkbox', '#2a4d69');
            root.style.setProperty('--bg-color-dropdown-content', '#f9f9f9');
            root.style.setProperty('--color-dropdown-content-a', 'black');
            root.style.setProperty('--color-dropdown-content-a-hover', '#f1f1f1');

            // Navbar
            root.style.setProperty('--bg-color-navbar', '#333');
            root.style.setProperty('--color-navbar', '#ffffff');
            root.style.setProperty('--bg-color-navbar-logout', '#5500af');
            root.style.setProperty('--color-navbar-logout', '#ffffff');
            root.style.setProperty('--bg-color-navbar-logout-hover', '#2980b9');
            root.style.setProperty('--bg-color-navbar-user-dropdown', '#444');
            root.style.setProperty('--color-navbar-user-dropdown-p', '#ffffff');
            root.style.setProperty('--visibility', 'visible')
            
            break;

            case 'oscuro':
            root.style.setProperty('--bg-color', '#2c2828ff');
            root.style.setProperty('--bg-color-table', '#2a2a2a');
            root.style.setProperty('--bg-color-form', '#2a2a2a');
            root.style.setProperty('--bg-color-form-label', '#ccc');
            root.style.setProperty('--bg-color-input', '#333');
            root.style.setProperty('--color-input', '#eee');
            root.style.setProperty('--color-input-border', '#d3cdcdff');
            root.style.setProperty('--color-fieldset-border', '#555');
            root.style.setProperty('--color-legend', '#9ecfff');
            root.style.setProperty('--color-h', '#9ecfff');
            root.style.setProperty('--bg-color-button', '#3a6ea5');
            root.style.setProperty('--color-button', '#fff');
            root.style.setProperty('--color-button-hover', '#558ccf');
            root.style.setProperty('--color-input-checkbox', '#3a6ea5');
            root.style.setProperty('--bg-color-dropdown-content', '#2a2a2a');
            root.style.setProperty('--color-dropdown-content-a', '#eee');
            root.style.setProperty('--color-dropdown-content-a-hover', '#444');

            // Navbar
            root.style.setProperty('--bg-color-navbar', '#1f1f1f');
            root.style.setProperty('--color-navbar', '#eeeeee');
            root.style.setProperty('--bg-color-navbar-logout', '#3a6ea5');
            root.style.setProperty('--color-navbar-logout', '#ffffff');
            root.style.setProperty('--bg-color-navbar-logout-hover', '#558ccf');
            root.style.setProperty('--bg-color-navbar-user-dropdown', '#2a2a2a');
            root.style.setProperty('--color-navbar-user-dropdown-p', '#eeeeee');
            root.style.setProperty('--visibility', 'visible')
            
            break;

            case 'intermedio':
            root.style.setProperty('--bg-color', '#cccacaff');
            root.style.setProperty('--bg-color-table', '#f0f0f0');
            root.style.setProperty('--bg-color-form', '#f0f0f0');
            root.style.setProperty('--bg-color-form-label', '#444');
            root.style.setProperty('--bg-color-input', '#fff');
            root.style.setProperty('--color-input', '#222');
            root.style.setProperty('--color-input-border', '#999');
            root.style.setProperty('--color-fieldset-border', '#999');
            root.style.setProperty('--color-legend', '#3e5c76');
            root.style.setProperty('--color-h', '#3e5c76');
            root.style.setProperty('--bg-color-button', '#5a7fa3');
            root.style.setProperty('--color-button', '#fff');
            root.style.setProperty('--color-button-hover', '#6f95bc');
            root.style.setProperty('--color-input-checkbox', '#5a7fa3');
            root.style.setProperty('--bg-color-dropdown-content', '#eaeaea');
            root.style.setProperty('--color-dropdown-content-a', '#333');
            root.style.setProperty('--color-dropdown-content-a-hover', '#d0d0d0');

            // Navbar
            root.style.setProperty('--bg-color-navbar', '#3e5c76');
            root.style.setProperty('--color-navbar', '#ffffff');
            root.style.setProperty('--bg-color-navbar-logout', '#00299bff');
            root.style.setProperty('--color-navbar-logout', '#ffffff');
            root.style.setProperty('--bg-color-navbar-logout-hover', '#1f32ddff');
            root.style.setProperty('--bg-color-navbar-user-dropdown', '#1c426dff');
            root.style.setProperty('--color-navbar-user-dropdown-p', '#ffffff');
            root.style.setProperty('--visibility', 'visible')
            
            break;

            default:
            root.style.setProperty('--bg-color', '#f5f7fa');
            root.style.setProperty('--bg-color-table', '#fff');
            root.style.setProperty('--bg-color-form', '#fff');
            root.style.setProperty('--bg-color-form-label', '#333');
            root.style.setProperty('--bg-color-input', '#fff');
            root.style.setProperty('--color-input', '#333');
            root.style.setProperty('--color-input-border', '#bfc9d4');
            root.style.setProperty('--color-fieldset-border', '#bfc9d4');
            root.style.setProperty('--color-legend', '#2a4d69');
            root.style.setProperty('--color-h', '#2a4d69');
            root.style.setProperty('--bg-color-button', '#2a4d69');
            root.style.setProperty('--color-button', '#fff');
            root.style.setProperty('--color-button-hover', '#38618c');
            root.style.setProperty('--color-input-checkbox', '#2a4d69');
            root.style.setProperty('--bg-color-dropdown-content', '#f9f9f9');
            root.style.setProperty('--color-dropdown-content-a', 'black');
            root.style.setProperty('--color-dropdown-content-a-hover', '#f1f1f1');

            // Navbar
            root.style.setProperty('--bg-color-navbar', '#333');
            root.style.setProperty('--color-navbar', '#ffffff');
            root.style.setProperty('--bg-color-navbar-logout', '#5500af');
            root.style.setProperty('--color-navbar-logout', '#ffffff');
            root.style.setProperty('--bg-color-navbar-logout-hover', '#2980b9');
            root.style.setProperty('--bg-color-navbar-user-dropdown', '#444');
            root.style.setProperty('--color-navbar-user-dropdown-p', '#ffffff');
            root.style.setProperty('--visibility', 'visible')
            
            break;
        }
        
}
window.cambioTemas = cambioTemas

