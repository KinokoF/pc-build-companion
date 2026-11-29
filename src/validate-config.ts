import { Config } from "./models/config.model.js";

export function validateConfig(config: Config): void {
  if (
    config.scraping?.priceIncludingShipping &&
    !config.scraping.legacySearch
  ) {
    throw new Error(
      "Price including shipping is supported only in legacy search",
    );
  }
}
