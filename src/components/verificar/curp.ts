// Formato de la CURP: 4 letras, 6 dígitos de la fecha de nacimiento, H o M, 5 letras, homoclave y dígito.
const CURP = /^[A-Z]{4}\d{6}[HM][A-Z]{5}[A-Z0-9]\d$/;

export function normalizarCurp(texto: string): string {
  return texto.trim().toUpperCase();
}

export function errorCurp(texto: string): string | undefined {
  const curp = normalizarCurp(texto);
  if (!curp) return 'Escribe tu CURP.';
  if (!CURP.test(curp)) {
    return 'La CURP tiene 18 caracteres: 4 letras, tu fecha de nacimiento (AAMMDD), H o M y 7 caracteres más. Revísala en tu INE.';
  }
  return undefined;
}

/** En pantalla la CURP solo se ve enmascarada: las 4 primeras y las 2 últimas. */
export function enmascararCurp(curp: string): string {
  const c = normalizarCurp(curp);
  return `${c.slice(0, 4)}${'•'.repeat(Math.max(c.length - 6, 0))}${c.slice(-2)}`;
}
