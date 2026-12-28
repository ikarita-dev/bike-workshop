// One repair with its state.
import { RepairStatus } from "@/components/repair-status";
import { repairById } from "@/db/repairs";
import { mailIsOn } from "@/lib/mail";
import { finishRepair } from "./actions";

export default async function Repair({ params }: { params: Promise<{ id: string }> }) {
  const repair = await repairById(Number((await params).id));
  return <form action={finishRepair}><h1>{repair.work}</h1><RepairStatus status={repair.status} /><button name="id" value={repair.id}>The bike is ready</button>{!mailIsOn && <small>E-mail is off: SMTP_URL is not set. The customer gets no message.</small>}</form>;
}
