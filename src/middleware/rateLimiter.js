import ratelimit from "../config/upstash.js";

const ratelimiter = async (req, res, next) => {
  try {
    const { success } = await ratelimit.limit("my-rate-limit");
    if (!success) {
      return res
        .status(429)
        .json({ error: "Rate limit exceeded, please try again later" });
    } else {
      next();
    }
  } catch (error) {
    next(error);
  }
};

export default ratelimiter;
