import { dotenvConfig } from "./config/env";
import { app } from "./src/server";




app.listen(dotenvConfig.port, () => {
    console.log(`Server is running on port ${dotenvConfig.port}`);
});