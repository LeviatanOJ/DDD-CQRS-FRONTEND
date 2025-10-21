import "dotenv/config";

export default {
  expo: {
    name: "DDD-CQRS",
    slug: "DDD-CQRS",
    extra: {
      BASE_URL: process.env.BASE_URL,
    },
  },
};
