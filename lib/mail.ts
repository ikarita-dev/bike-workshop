// The e-mail that says that a bike is ready.
import nodemailer from "nodemailer";
import { emailOfRepairOwner } from "@/db/customers";
import { repairById } from "@/db/repairs";

// With no mail server, the app runs and sends nothing.
const server = process.env.SMTP_URL ? nodemailer.createTransport(process.env.SMTP_URL) : null;
export const mailIsOn = server !== null;

export async function sendBikeReady(id: number) {
  if (!server) return;
  const repair = await repairById(id);
  const to = await emailOfRepairOwner(repair.bike);
  await server.sendMail({ from: process.env.MAIL_FROM ?? "workshop@example.com", to, subject: "Your bike is ready", text: repair.work });
}
