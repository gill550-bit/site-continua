import { createContext, useContext } from "react";

/** Abre o aviso de contato enquanto WhatsApp/e-mail forem placeholders. */
export const ContactContext = createContext<() => void>(() => {});
export const useOpenContact = () => useContext(ContactContext);
