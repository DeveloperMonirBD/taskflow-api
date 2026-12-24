
import { db } from "./db/index";

const main = async () => {
    try {
        const result = await db.execute<{ now: Date }>("select now()");

        console.log("Database connected successfully!");
        console.log(result.rows);
    } catch (error) {
        console.error("Error connecting to the database:", error);
        process.exitCode = 1;
    } finally {
        await db.$client.end();
    }
};

main();
