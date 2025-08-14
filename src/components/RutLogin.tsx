"use client";
import { useState } from "react";
import { auth, db } from "@/lib/firebase";
import { RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";
import { doc, serverTimestamp, setDoc } from "firebase/firestore";
import { cleanRut, validateRut } from "@/lib/rut";

export default function RutLogin() {
	const [rut, setRut] = useState("");
	const [phone, setPhone] = useState("");
	const [code, setCode] = useState("");
	const [confirm, setConfirm] = useState<any>(null);
	const [loading, setLoading] = useState(false);

	async function sendOTP(e: React.FormEvent) {
		e.preventDefault();
		if (!validateRut(rut)) return alert("RUT inválido");
		if (!/^\+56\d{9}$/.test(phone)) return alert("Teléfono chileno en formato +569XXXXXXXX");
		setLoading(true);
		try {
			// @ts-ignore
			if (!window.recaptchaVerifier) {
				// @ts-ignore
				window.recaptchaVerifier = new RecaptchaVerifier(auth, "recaptcha-container", { size: "invisible" });
			}
			// @ts-ignore
			const confirmation = await signInWithPhoneNumber(auth, phone, window.recaptchaVerifier);
			setConfirm(confirmation);
		} catch (err: any) {
			alert(err.message ?? "Error enviando OTP");
		} finally {
			setLoading(false);
		}
	}

	async function verifyOTP(e: React.FormEvent) {
		e.preventDefault();
		setLoading(true);
		try {
			const cred = await confirm.confirm(code);
			const uid = cred.user.uid;
			await setDoc(
				doc(db, "users", uid),
				{ rut: cleanRut(rut), phone, createdAt: serverTimestamp() },
				{ merge: true }
			);
			location.href = "/materials";
		} catch (err: any) {
			alert(err.message ?? "Código inválido");
		} finally {
			setLoading(false);
		}
	}

	return (
		<div className="max-w-md mx-auto p-6">
			<h1 className="text-2xl font-semibold mb-4">Ingresar</h1>
			<form onSubmit={confirm ? verifyOTP : sendOTP} className="space-y-3">
				<input className="input input-bordered w-full p-2 border rounded" placeholder="RUT (12.345.678-5)" value={rut} onChange={(e) => setRut(e.target.value)} />
				{!confirm && (
					<input className="input input-bordered w-full p-2 border rounded" placeholder="+569XXXXXXXX" value={phone} onChange={(e) => setPhone(e.target.value)} />
				)}
				{confirm && (
					<input className="input input-bordered w-full p-2 border rounded" placeholder="Código SMS" value={code} onChange={(e) => setCode(e.target.value)} />
				)}
				<button disabled={loading} className="btn bg-sky-600 text-white px-4 py-2 rounded w-full" type="submit">
					{confirm ? "Confirmar código" : "Enviar código"}
				</button>
			</form>
			<div id="recaptcha-container" />
		</div>
	);
} 