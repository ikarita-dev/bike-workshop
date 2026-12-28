"use client";

// The login of a mechanic.
import { useActionState } from "react";
import { login } from "./actions";

export default function Login() {
  const [error, action] = useActionState(login, null);
  return <form action={action}><label>E-mail<input name="email" type="email" required /></label><label>Code<input name="code" required /></label><button>Log in</button>{error && <p role="alert">{error}</p>}</form>;
}
