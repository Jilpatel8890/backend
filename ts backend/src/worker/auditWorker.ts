import { AuditQueue } from "../queue/auditQueue";
import { AuditLogService } from "../service/auditLogService";

export class AuditWorker {
    private static readonly BATCH_SIZE = 500;
    private static readonly INTERVAL = 500;

    private static timer: NodeJS.Timeout | null = null;
    private static isProcessing = false;

    public static start(): void {
        if (this.timer) {
            console.log("Audit Worker is already running.");
            return;
        }

        this.timer = setInterval(async () => {
            await this.processQueue();
        }, this.INTERVAL);

        console.log("Audit Worker Started...");
    }

    public static stop(): void {
        if (!this.timer) {
            return;
        }

        clearInterval(this.timer);
        this.timer = null;

        console.log("Audit Worker Stopped...");
    }

    private static async processQueue(): Promise<void> {
        if (this.isProcessing) {
            return;
        }

        if (AuditQueue.isEmpty()) {
            return;
        }

        this.isProcessing = true;

        try {
            const logs = AuditQueue.dequeueBatch(this.BATCH_SIZE);

            if (logs.length === 0) {
                return;
            }

            
            console.log(`Inserted ${logs.length} audit logs.`);
        } catch (error) {
            console.error("Error processing audit logs:", error);

        } finally {
            this.isProcessing = false;
        }
    }
}