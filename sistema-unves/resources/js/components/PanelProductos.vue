<template>
  <div style="min-height: 100vh; padding: 24px; font-family: sans-serif; transition: all 0.3s;" :style="{ backgroundColor: darkMode ? '#181115' : '#fdfafb', color: darkMode ? '#fdfafb' : '#2d1a22' }">
    
    <div style="max-width: 1200px; margin: 0 auto; display: flex; flex-direction: column; gap: 24px;">
      
      <header style="display: flex; justify-content: space-between; align-items: center; padding: 16px; border-radius: 12px; background: linear-gradient(135deg, #89023e, #957d95); color: white; box-shadow: 0 4px 15px rgba(137, 2, 62, 0.2);">
        <div>
          <h1 style="margin: 0; font-size: 24px; font-weight: bold;">📦 GestiPro Parcial</h1>
          <p style="margin: 4px 0 0 0; font-size: 12px; color: #e49ab0;">UNVES Politécnica — Programación Web Avanzado</p>
        </div>
        <button @click="darkMode = !darkMode" style="padding: 8px 16px; font-size: 14px; font-weight: 600; cursor: pointer; background: rgba(255,255,255,0.2); border: 1px solid #e49ab0; color: white; border-radius: 20px; transition: 0.2s;">
          {{ darkMode ? '☀️ Modo Claro' : '🌙 Modo Oscuro' }}
        </button>
      </header>

      <div v-if="cargando" style="width: 100%; background-color: #e5e7eb; height: 8px; border-radius: 10px; overflow: hidden;">
        <div style="background-color: #89023e; height: 10px; width: 100%;"></div>
      </div>

      <div style="display: flex; flex-direction: column; gap: 24px;">
        
        <div :style="{ backgroundColor: darkMode ? '#261920' : '#ffffff', border: '1px solid ' + (darkMode ? '#442b38' : '#e49ab0') }" style="padding: 24px; border-radius: 20px; transition: all 0.3s;">
          <h2 style="font-size: 20px; font-weight: bold; margin-top: 0; margin-bottom: 16px;" :style="{ color: darkMode ? '#e49ab0' : '#89023e' }">
            {{ editandoId ? '📝 Editar Producto' : '➕ Registrar Producto' }}
          </h2>
          
          <div v-if="errorValidacion" style="background-color: rgba(137, 2, 62, 0.2); border-left: 4px solid #89023e; color: #89023e; padding: 12px; margin-bottom: 16px; border-radius: 8px; font-size: 14px; font-weight: bold;">
            ⚠️ ¡Atención! Todos los campos son obligatorios.
          </div>
          
          <form @submit.prevent="guardarProducto" style="display: flex; flex-direction: column; gap: 16px;">
            <div>
              <label style="display: block; font-size: 14px; font-weight: 500; margin-bottom: 4px;">Nombre del Producto *</label>
              <input v-model="formulario.nombre_producto" type="text" :style="inputStyle" placeholder="Ej. Monitor LED">
            </div>

            <div style="display: flex; gap: 16px;">
              <div style="flex: 1;">
                <label style="display: block; font-size: 14px; font-weight: 500; margin-bottom: 4px;">Precio (Gs) *</label>
                <input v-model.number="formulario.precio" type="number" :style="inputStyle">
              </div>
              <div style="flex: 1;">
                <label style="display: block; font-size: 14px; font-weight: 500; margin-bottom: 4px;">Stock *</label>
                <input v-model.number="formulario.stock" type="number" :style="inputStyle">
              </div>
            </div>

            <div>
              <label style="display: block; font-size: 14px; font-weight: 500; margin-bottom: 4px;">Categoría Relacional *</label>
              <select v-model="formulario.id_categoria" :style="inputStyle">
                <option value="" disabled selected>Seleccione una categoría</option>
                <option v-for="cat in categoriasOrdenadasZA" :key="cat.id" :value="cat.id">
                  {{ cat.nombre_categoria }} ({{ contarProductosPorCat(cat.id) }} un.)
                </option>
              </select>
            </div>

            <div style="display: flex; gap: 8px; margin-top: 8px;">
              <button type="submit" style="flex: 1; background-color: #89023e; color: white; font-weight: bold; padding: 12px; border: none; cursor: pointer; border-radius: 20px;">
                {{ editandoId ? 'Actualizar Cambios' : 'Guardar en Sistema' }}
              </button>
              <button v-if="editandoId" @click="cancelarEdicion" type="button" style="background-color: #957d95; color: white; padding: 12px 16px; border: none; cursor: pointer; border-radius: 20px;">
                Cancelar
              </button>
            </div>
          </form>
        </div>

        <div :style="{ backgroundColor: darkMode ? '#261920' : '#ffffff', border: '1px solid ' + (darkMode ? '#442b38' : '#e49ab0') }" style="padding: 16px; border-radius: 20px; transition: all 0.3s;">
          <h3 style="font-size: 12px; font-weight: bold; text-transform: uppercase; color: #957d95; margin: 0 0 12px 0;">🔍 Búsqueda Avanzada</h3>
          <div style="display: flex; flex-direction: column; gap: 12px;">
            <input v-model="filtros.busquedaCombinada" type="text" :style="inputStyle" placeholder="Buscar por producto o categoría...">
            
            <div style="display: flex; gap: 12px;">
              <div style="flex: 1;">
                <label style="display: block; font-size: 11px; color: #957d95;">Desde</label>
                <input type="date" v-model="filtros.fechaInicio" :style="inputStyle">
              </div>
              <div style="flex: 1;">
                <label style="display: block; font-size: 11px; color: #957d95;">Hasta</label>
                <input type="date" v-model="filtros.fechaFin" :style="inputStyle">
              </div>
            </div>

            <div>
              <label style="display: flex; justify-content: space-between; font-size: 12px; margin-bottom: 4px;">
                <span>Filtrar por Precio Máximo:</span>
                <span :style="{ color: darkMode ? '#e49ab0' : '#89023e' }" style="font-weight: bold;">{{ filtros.precioMax.toLocaleString() }} Gs</span>
              </label>
              <input type="range" min="0" max="2000000" step="50000" v-model.number="filtros.precioMax" style="width: 100%;">
            </div>
          </div>
        </div>

        <div :style="{ backgroundColor: darkMode ? '#261920' : '#ffffff', border: '1px solid ' + (darkMode ? '#442b38' : '#e49ab0') }" style="border-radius: 20px; overflow: hidden; transition: all 0.3s;">
          <table style="width: 100%; border-collapse: collapse; text-align: left;">
            <thead>
              <tr style="background: linear-gradient(to right, #89023e, #957d95); color: white; font-size: 12px; text-transform: uppercase;">
                <th style="padding: 14px;">Producto</th>
                <th style="padding: 14px;">Categoría</th>
                <th style="padding: 14px;">Precio</th>
                <th style="padding: 14px;">Existencia</th>
                <th style="padding: 14px; text-align: center;">Acciones</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(prod, idx) in productosFiltrados" :key="prod.id" :style="{ backgroundColor: idx % 2 === 0 ? (darkMode ? '#261920' : '#fdfafb') : (darkMode ? '#181115' : '#ffffff') }" style="border-bottom: 1px solid rgba(149,125,149,0.2);">
                <td style="padding: 14px; font-weight: 600;">
                  <span style="margin-right: 6px;">{{ obtenerIconoCategoria(prod.id_categoria) }}</span>
                  {{ prod.nombre_producto }}
                </td>
                <td style="padding: 14px;">
                  <span :style="{ backgroundColor: obtenerColorCategoria(prod.id_categoria) }" style="color: white; padding: 4px 8px; border-radius: 6px; font-size: 12px;">
                    {{ obtenerNombreCategoria(prod.id_categoria) }}
                  </span>
                </td>
                <td style="padding: 14px; font-weight: bold;">{{ prod.precio.toLocaleString() }} Gs</td>
                <td style="padding: 14px;">
                  <span :style="{ color: prod.stock > 0 ? '#4da167' : '#89023e' }" style="font-weight: bold;">
                    {{ prod.stock }} un.
                  </span>
                </td>
                <td style="padding: 14px; text-align: center;">
                  <button @click="cargarEdicion(prod)" style="background-color: #fee440; color: #2d1a22; border: none; padding: 6px 10px; margin-right: 4px; cursor: pointer; border-radius: 20px; font-weight: bold;">✏️</button>
                  <button @click="solicitarConfirmacionEliminar(prod.id)" style="background-color: #89023e; color: white; border: none; padding: 6px 10px; cursor: pointer; border-radius: 20px;">🗑️</button>
                </td>
              </tr>
              <tr v-if="productosFiltrados.length === 0">
                <td colspan="5" style="padding: 24px; text-align: center; color: #957d95; font-style: italic;">Ningún registro coincide.</td>
              </tr>
            </tbody>
          </table>
        </div>

      </div>

      <footer style="text-align: center; padding: 16px 0; font-size: 12px; color: #957d95; border-top: 1px solid rgba(149,125,149,0.3);">
        <p style="margin: 0; font-weight: bold;">Desarrollado por Evelin Alcaraz &copy; 2026 — UNVES Politécnica</p>
      </footer>

    </div>

    <div v-if="toast.activo" style="position: fixed; top: 20px; right: 20px; background-color: #181115; color: white; padding: 16px; border-radius: 12px; border-left: 5px solid #4da167; box-shadow: 0 10px 25px rgba(0,0,0,0.4); z-index: 100;">
      <strong style="color: #4da167;">🔔 Éxito:</strong> {{ toast.mensaje }}
    </div>

    <div v-if="modalEliminar.activo" style="position: fixed; inset: 0; background: rgba(0,0,0,0.6); display: flex; align-items: center; justify-content: center; z-index: 100;">
      <div :style="{ backgroundColor: darkMode ? '#261920' : '#ffffff', border: '2px solid #89023e' }" style="padding: 24px; border-radius: 20px; max-width: 320px; text-align: center;">
        <h4 style="color: #89023e; margin: 0 0 8px 0;">¿Eliminar Registro?</h4>
        <p style="font-size: 13px; color: #957d95;">Esta acción removerá el elemento de forma permanente.</p>
        <div style="display: flex; gap: 8px; justify-content: center; margin-top: 16px;">
          <button @click="modalEliminar.activo = false" style="background-color: #957d95; color: white; border: none; padding: 8px 16px; cursor: pointer; border-radius: 20px;">Cancelar</button>
          <button @click="ejecutarEliminacionReal" style="background-color: #89023e; color: white; border: none; padding: 8px 16px; cursor: pointer; border-radius: 20px;">Confirmar</button>
        </div>
      </div>
    </div>

  </div>
</template>

<script>
export default {
  data() {
    return {
      darkMode: true, // Inicializado en modo oscuro por defecto
      cargando: false,
      editandoId: null,
      errorValidacion: false,
      categorias: [
        { id: 1, nombre_categoria: 'Electrónica', icono: '💻', color: '#89023e' },
        { id: 2, nombre_categoria: 'Educación', icono: '📚', color: '#4da167' },
        { id: 3, nombre_categoria: 'Oficina', icono: '🖨️', color: '#957d95' }
      ],
      productos: [
        { id: 101, nombre_producto: 'Laptop Acer Aspire', precio: 1450000, id_categoria: 1, stock: 5, fecha_carga: '2026-06-10' },
        { id: 102, nombre_producto: 'Libro Estructura de Datos', precio: 180000, id_categoria: 2, stock: 12, fecha_carga: '2026-06-15' }
      ],
      formulario: { nombre_producto: '', precio: '', id_categoria: '', stock: '' },
      filtros: { busquedaCombinada: '', precioMin: 0, precioMax: 2000000, fechaInicio: '', fechaFin: '' },
      toast: { activo: false, mensaje: '' },
      modalEliminar: { activo: false, idObjetivo: null }
    }
  },
  computed: {
    inputStyle() {
      return {
        width: '100%', padding: '10px', borderRadius: '8px', boxSizing: 'border-box',
        border: '1px solid ' + (this.darkMode ? '#442b38' : '#e49ab0'),
        backgroundColor: this.darkMode ? '#181115' : '#ffffff',
        color: this.darkMode ? '#fdfafb' : '#2d1a22',
        outline: 'none',
        transition: 'all 0.3s'
      }
    },
    categoriasOrdenadasZA() {
      return [...this.categorias].sort((a, b) => b.nombre_categoria.localeCompare(a.nombre_categoria));
    },
    productosFiltrados() {
      return this.productos.filter(prod => {
        const query = this.filtros.busquedaCombinada.toLowerCase();
        const cumpleCombinado = prod.nombre_producto.toLowerCase().includes(query) || this.obtenerNombreCategoria(prod.id_categoria).toLowerCase().includes(query);
        const cumplePrecio = prod.precio <= this.filtros.precioMax;
        let cumpleFecha = true;
        if (this.filtros.fechaInicio) cumpleFecha = cumpleFecha && (prod.fecha_carga >= this.filtros.fechaInicio);
        if (this.filtros.fechaFin) cumpleFecha = cumpleFecha && (prod.fecha_carga <= this.filtros.fechaFin);
        return cumpleCombinado && cumplePrecio && cumpleFecha;
      });
    }
  },
  methods: {
    guardarProducto() {
      if (!this.formulario.nombre_producto || this.formulario.nombre_producto.trim() === '' || this.formulario.precio === '' || this.formulario.id_categoria === '' || this.formulario.stock === '') {
        this.errorValidacion = true;
        return;
      }
      this.errorValidacion = false;
      this.cargando = true;
      setTimeout(() => {
        if (this.editandoId) {
          // Solución de reactividad: filtramos y reemplazamos el array completo
          this.productos = this.productos.map(p => {
            if (p.id === this.editandoId) {
              return { ...p, ...this.formulario };
            }
            return p;
          });
          this.editandoId = null;
          this.lanzarToast('Registro actualizado.');
        } else {
          this.productos.push({ id: Date.now(), ...this.formulario, fecha_carga: new Date().toISOString().split('T')[0] });
          this.lanzarToast('Producto guardado.');
        }
        this.formulario = { nombre_producto: '', precio: '', id_categoria: '', stock: '' };
        this.cargando = false;
      }, 300);
    },
    solicitarConfirmacionEliminar(id) {
      this.modalEliminar.idObjetivo = id;
      this.modalEliminar.activo = true;
    },
    ejecutarEliminacionReal() {
      this.productos = this.productos.filter(p => p.id !== this.modalEliminar.idObjetivo);
      this.modalEliminar.activo = false;
      this.lanzarToast('Registro eliminado.');
    },
    cargarEdicion(prod) {
      this.editandoId = prod.id;
      this.formulario = { ...prod };
      this.errorValidacion = false;
    },
    cancelarEdicion() {
      this.editandoId = null;
      this.formulario = { nombre_producto: '', precio: '', id_categoria: '', stock: '' };
      this.errorValidacion = false;
    },
    obtenerNombreCategoria(id) { return this.categorias.find(c => c.id === id)?.nombre_categoria || 'General'; },
    obtenerColorCategoria(id) { return this.categorias.find(c => c.id === id)?.color || '#957d95'; },
    obtenerIconoCategoria(id) { return this.categorias.find(c => c.id === id)?.icono || '📦'; },
    contarProductosPorCat(id) { return this.productos.filter(p => p.id_categoria === id).length; },
    lanzarToast(msg) {
      this.toast.mensaje = msg; this.toast.activo = true;
      setTimeout(() => { this.toast.activo = false; }, 2500);
    }
  }
}
</script>