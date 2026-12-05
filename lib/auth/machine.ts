import { HTTPError } from "nitro/h3";
import { verifyServiceMachineGrant } from "@/modules/structure/platform-machine-verification";
import { serviceTokenConfiguration } from "@/lib/auth/verification";

/** Verify the machine grant and the current registry binding for this audience. */
export async function verifyMachineRequest(request: Request, scope: string) {
  const config = await serviceTokenConfiguration().catch(() => {
    throw new HTTPError({
      status: 503,
      message: "machine_oauth_not_configured",
    });
  });
  const { claims } = await verifyServiceMachineGrant(
    request,
    config,
    [scope],
    { browser: "machine_request_required", grant: "forbidden_machine_grant" },
  );
  return claims;
}
