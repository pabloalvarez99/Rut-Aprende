export function cleanRut(raw: string): string {
	return raw.replace(/[.\-]/g, '').toUpperCase().trim();
}

export function computeDv(numStr: string): string {
	let sum = 0;
	let mul = 2;
	for (let i = numStr.length - 1; i >= 0; i--) {
		sum += parseInt(numStr[i]!, 10) * mul;
		mul = mul === 7 ? 2 : mul + 1;
	}
	const res = 11 - (sum % 11);
	if (res === 11) return '0';
	if (res === 10) return 'K';
	return String(res);
}

export function validateRut(rut: string): boolean {
	const v = cleanRut(rut);
	if (!/^\d{1,8}[0-9K]$/.test(v)) return false;
	const body = v.slice(0, -1);
	const dv = v.slice(-1);
	return computeDv(body) === dv;
}

export function formatRut(rut: string): string {
	const v = cleanRut(rut);
	const body = v.slice(0, -1);
	const dv = v.slice(-1);
	return `${Number(body).toLocaleString('es-CL')}-${dv}`;
} 