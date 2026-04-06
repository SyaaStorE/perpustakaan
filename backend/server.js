import { web } from "./src/application/web.js";
import { logger } from "./src/application/logger.js";

web.listen(3000, () => {
    logger.info("Server is running on port 3000");
})