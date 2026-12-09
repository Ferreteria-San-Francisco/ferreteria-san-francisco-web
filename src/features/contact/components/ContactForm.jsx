import { useForm } from "react-hook-form";
import { useState } from "react";
import { Link } from "react-router-dom";

export default function ContactFormRHF() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const [status, setStatus] = useState({ ok: null, msg: "" });

  const onSubmit = async (data) => {
    setStatus({ ok: null, msg: "Enviando..." });
    try {
      const formData = new FormData();
      Object.entries(data).forEach(([key, value]) => formData.append(key, value));

      const response = await fetch("https://formspree.io/f/xdkqrpro", {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });

      if (!response.ok) throw new Error();
      reset();
      setStatus({ ok: true, msg: "Mensaje enviado. ¡Gracias!" });
    } catch {
      setStatus({ ok: false, msg: "Hubo un error. Intentá más tarde." });
    }
  };

  const inputStyle = {
    backgroundColor: 'var(--app-surface)',
    borderColor: 'var(--app-border)',
    color: 'var(--app-text)',
  };

  const labelStyle = { color: 'var(--app-text)' };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-6 p-8 rounded-xl shadow-sm"
      style={{ backgroundColor: 'var(--app-surface)', border: '1px solid var(--app-border)' }}
    >
      {/* Trampa anti-spam: invisible para personas; si un bot la completa, Formspree descarta el envío */}
      <input
        type="text"
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        {...register("_gotcha")}
      />

      {/* Nombre */}
      <div>
        <label className="block mb-1 font-medium" style={labelStyle}>Nombre *</label>
        <input
          className="w-full border rounded-md p-2 transition-colors"
          style={inputStyle}
          placeholder="Tu nombre"
          {...register("name", {
            required: "Ingresá tu nombre",
            maxLength: { value: 100, message: "Máximo 100 caracteres" },
          })}
        />
        {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
      </div>

      {/* Email */}
      <div>
        <label className="block mb-1 font-medium" style={labelStyle}>Email *</label>
        <input
          className="w-full border rounded-md p-2 transition-colors"
          style={inputStyle}
          placeholder="ejemplo@correo.com"
          type="email"
          {...register("email", {
            required: "Ingresá un email",
            maxLength: { value: 254, message: "Email demasiado largo" },
            pattern: { value: /^[^@\s]+@[^@\s]+\.[^@\s]+$/, message: "Email inválido" },
          })}
        />
        {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
      </div>

      {/* Teléfono */}
      <div>
        <label className="block mb-1 font-medium" style={labelStyle}>Teléfono (opcional)</label>
        <input
          className="w-full border rounded-md p-2 transition-colors"
          style={inputStyle}
          placeholder="Opcional"
          type="tel"
          {...register("phone", { maxLength: { value: 30, message: "Máximo 30 caracteres" } })}
        />
        {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>}
      </div>

      {/* Mensaje */}
      <div>
        <label className="block mb-1 font-medium" style={labelStyle}>Mensaje *</label>
        <textarea
          className="w-full border rounded-md p-2 transition-colors"
          style={inputStyle}
          rows={5}
          placeholder="Contanos tu consulta"
          {...register("message", {
            required: "Debe haber un mensaje",
            maxLength: { value: 3000, message: "Máximo 3000 caracteres" },
          })}
        />
        {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>}
      </div>

      <p className="text-xs" style={{ color: "var(--app-text-muted)" }}>
        Usamos tus datos sólo para responderte. Más info en la{" "}
        <Link to="/privacidad" className="underline hover:text-primary">
          política de privacidad
        </Link>
        .
      </p>

      {/* Submit */}
      <div className="flex flex-col sm:flex-row sm:justify-between items-center gap-4">
        <button
          type="submit"
          className="bg-primary text-white px-6 py-2 rounded-md shadow hover:brightness-95 disabled:opacity-60 transition-all"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Enviando…" : "Enviar"}
        </button>

        {status.msg && (
          <span className={`text-sm ${status.ok ? "text-green-500" : "text-red-500"}`}>
            {status.msg}
          </span>
        )}
      </div>
    </form>
  );
}
