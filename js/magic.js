/* ==========================================================================
   EFECTO MÁGICO DE CHISPAS AL HACER CLIC
   ========================================================================== */
document.addEventListener('DOMContentLoaded', function () {
  document.addEventListener('click', function (e) {
    // Si se hace clic en un elemento interactivo nativo (opcional), también se genera la magia
    const numSparks = 14;
    const colors = ['#f3ca65', '#c39b34', '#eeba30', '#62a3f0', '#ffffff', '#ae0001', '#2a623d'];

    for (let i = 0; i < numSparks; i++) {
      const spark = document.createElement('div');
      spark.className = 'spark';

      // Coordenadas fijas en el cursor
      spark.style.left = `${e.clientX}px`;
      spark.style.top = `${e.clientY}px`;

      // Cálculo de trayectoria aleatoria
      const angle = Math.random() * Math.PI * 2;
      const velocity = Math.random() * 70 + 20;
      const x = Math.cos(angle) * velocity;
      const y = Math.sin(angle) * velocity;

      spark.style.setProperty('--x', `${x}px`);
      spark.style.setProperty('--y', `${y}px`);

      // Color brillante aleatorio de la paleta mágica
      const randomColor = colors[Math.floor(Math.random() * colors.length)];
      spark.style.backgroundColor = randomColor;
      spark.style.boxShadow = `0 0 10px ${randomColor}, 0 0 20px ${randomColor}`;

      document.body.appendChild(spark);

      // Eliminar el nodo después de la animación
      setTimeout(() => {
        spark.remove();
      }, 800);
    }
  });
});
