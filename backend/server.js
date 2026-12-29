import app from "./app.js";
import env from "./configs/env.js";
import connectDB from "./db/dbcon.js";

console.log(env.nodeEnv);

if (env.nodeEnv === "development") {
    connectDB().then(() => {
        app.listen(env.port, () => {
            console.log("--------------------------------------------");
            console.log("Shivdev API started successfully.");
            console.log("Port:", env.port);
            console.log("Environment:", env.nodeEnv);
            console.log("--------------------------------------------");
        });
    }).catch((error) => {
        console.error("[APPLICATION STARTUP ERROR]", error);
        process.exit(1);
    });
}

export default app;