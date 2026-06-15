import type { Metadata } from "next";
import StoreView from "./StoreView";

export const metadata: Metadata = {
  title: "Tienda",
  description:
    "Compra PowerGoms: gomitas energeticas masticables con cafeina microencapsulada. Paquetes de 1, 5 y 10 botes. Checkout por WhatsApp.",
};

export default function TiendaPage() {
  return <StoreView />;
}
