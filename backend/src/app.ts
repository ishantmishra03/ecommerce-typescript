import express, {
  type Application,
  type Request,
  type Response,
} from "express";
import cors, { CorsOptions } from "cors";
import morgan from "morgan";
import helmet from "helmet";
import compression from "compression";
import { config } from "./config/env.js";
import { errorMiddleware } from "./middlewares/error.middleware.js";
import { HttpStatus, ResponseStatus } from "./constants/index.js";
import { rateLimiter } from "./middlewares/rateLimiter.middleware.js";

const app: Application = express();

/**
 * Trust reverse proxy
 */
if (config.NODE_ENV === "production") {
  app.set("trust-proxy", 1);
}

/**
 * Security Headers
 */
app.use(helmet());

/**
 * CORS configuration
 */
const allowedOrigins = config.CORS_ORIGIN
  ? config.CORS_ORIGIN.split(",").map((origin) => origin.trim())
  : [];

const corsOptions: CorsOptions = {
  origin: (origin, callback) => {
    if (!origin) return callback(null, true);

    if (allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("NOt allowed by CORS"));
    }
  },
  credentials: true,
};
app.use(cors(corsOptions));

app.use(express.json({ limit: "10kb" }));
app.use(compression());

// Rate Limiter
app.use(rateLimiter)

app.use(morgan(config.NODE_ENV === "development" ? "dev" : "combined"));

app.get("/", (_req: Request, res: Response) => {
  res.status(HttpStatus.OK).json({
    status: ResponseStatus.SUCCESS,
    message: "Server is Working",
    environment: config.NODE_ENV,
  });
});



/**
 * 404 -> Catch ALL Unknwon Routes
 */
app.use((_req: Request, res: Response) => {
  res
    .status(HttpStatus.NOT_FOUND)
    .json({ status: ResponseStatus.ERROR, message: "Route Not Found" });
});

app.use(errorMiddleware);

export default app;
