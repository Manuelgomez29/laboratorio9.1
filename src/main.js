const IVA = {
  general: 0.21,
  reducido: 0.10,
  superreducidoA: 0.05,
  superreducidoB: 0.04,
  superreducidoC: 0.00,
  sinIva: 0.00,
};

const round2 = (n) => Number(n.toFixed(2));

const calculaLinea = ({ producto, cantidad }) => {
  const base = producto.precio * cantidad; // total sin IVA de la línea
  const p = IVA[producto.tipoIva] ?? 0;
  const conIva = base * (1 + p);

  return {
    nombre: producto.nombre,
    cantidad,
    precionSinIva: round2(base),
    tipoIva: producto.tipoIva,
    precioConIva: round2(conIva),
  };
};

function calculaTicket(lineasTicket) {
  const lineas = lineasTicket.map(calculaLinea);

  const totalSinIva = round2(lineas.reduce((acc, l) => acc + l.precionSinIva, 0));
  const totalConIva = round2(lineas.reduce((acc, l) => acc + l.precioConIva, 0));
  const totalIva = round2(totalConIva - totalSinIva);

  const acumuladoPorTipo = {};
  for (const l of lineas) {
    const ivaLinea = round2(l.precioConIva - l.precionSinIva);
    acumuladoPorTipo[l.tipoIva] = round2((acumuladoPorTipo[l.tipoIva] || 0) + ivaLinea);
  }

  const desgloseIva = Object.entries(acumuladoPorTipo)
    .filter(([, cuantia]) => cuantia > 0) // opcional: ocultar tipos en cero
    .map(([tipoIva, cuantia]) => ({ tipoIva, cuantia }));

  return {
    lineas,
    total: { totalSinIva, totalConIva, totalIva },
    desgloseIva,
  };
}

const productos = [
  { producto: { nombre: "Legumbres", precio: 2,  tipoIva: "general" },        cantidad: 2 },
  { producto: { nombre: "Perfume",    precio: 20, tipoIva: "general" },        cantidad: 3 },
  { producto: { nombre: "Leche",      precio: 1,  tipoIva: "superreducidoC" }, cantidad: 6 },
  { producto: { nombre: "Lasaña",     precio: 5,  tipoIva: "superreducidoA" }, cantidad: 1 },
];

console.log(calculaTicket(productos));

