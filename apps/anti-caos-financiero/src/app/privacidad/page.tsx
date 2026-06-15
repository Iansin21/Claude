import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Aviso de privacidad · Plan Anti-Caos Financiero",
};

export default function PrivacidadPage() {
  return (
    <div className="container-app max-w-2xl py-12 sm:py-16">
      <h1 className="text-3xl font-bold text-ink-deep">Aviso de privacidad</h1>
      <p className="mt-2 text-sm text-ink-soft">Última actualización: {new Date().getFullYear()}</p>

      <div className="mt-8 space-y-6 text-ink-soft">
        <section>
          <h2 className="text-lg font-semibold text-ink-deep">Qué datos capturamos</h2>
          <p className="mt-2">
            Para generar tu plan, escribes montos y fechas (dinero disponible, pagos, gastos y
            deudas). Por defecto, esta información <strong>vive solo en tu navegador</strong> durante
            la sesión y no se envía a ningún servidor. Si decides dejar tu contacto para
            recordatorios, guardamos únicamente: nombre, correo o teléfono (opcionales) y la fecha.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-ink-deep">Para qué los usamos</h2>
          <p className="mt-2">
            Los datos que escribes se usan para calcular tu diagnóstico y tu plan, en tu propio
            dispositivo. Si dejas tu contacto, lo usamos solo para enviarte recordatorios de
            organización personal relacionados con esta herramienta.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-ink-deep">Lo que no hacemos</h2>
          <ul className="mt-2 list-disc space-y-1.5 pl-5">
            <li>No vendemos ni rentamos tus datos a terceros.</li>
            <li>No nos conectamos a tu banco ni accedemos a tus cuentas.</li>
            <li>No pedimos contraseñas bancarias, RFC, CURP, INE ni tu dirección exacta.</li>
            <li>No usamos tus datos para entrenar modelos.</li>
            <li>No guardamos el detalle financiero de tu reporte en una base de datos.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-ink-deep">Tu control sobre los datos</h2>
          <p className="mt-2">
            Puedes borrar la información de tu sesión en cualquier momento con el botón
            “Reiniciar plan”. Si dejaste tu contacto, puedes solicitar su eliminación escribiéndonos;
            lo eliminaremos sin condiciones.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-ink-deep">Uso educativo</h2>
          <p className="mt-2">
            Esta herramienta tiene fines educativos y de organización personal. No sustituye asesoría
            financiera, legal, psicológica o médica profesional.
          </p>
        </section>
      </div>
    </div>
  );
}
