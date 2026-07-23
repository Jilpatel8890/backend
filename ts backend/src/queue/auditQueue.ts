import { IAuditLogCreation } from "../interfaces/iAuditLog";

export class AuditQueue {

    private static readonly MAX_CAPACITY = 1000;

    private static queue: IAuditLogCreation[] = [];

    public static enqueue(log: IAuditLogCreation): boolean{

        if (this.queue.length >= this.MAX_CAPACITY) {
            return false;
        }

        this.queue.push(log);
        return true;
    }

    public static dequeueBatch(batchSize: number): IAuditLogCreation[] {

        if (this.queue.length === 0) {
            return [];
        }

        return this.queue.splice(0, batchSize);
    }

    public static size(): number {
        return this.queue.length;
    }

    public static isEmpty(): boolean {
        return this.queue.length === 0;
    }

    public static isFull(): boolean {
        return this.queue.length >= this.MAX_CAPACITY;
    }

    public static peek(batchSize: number): IAuditLogCreation[] {
        return this.queue.slice(0, batchSize);
    }

    public static capacity(): number {
        return this.MAX_CAPACITY;
    }

    public static clear(): void {
        this.queue = [];
    }
}