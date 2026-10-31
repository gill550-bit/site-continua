import { describe, expect, it } from "vitest";
import { oauthReturnPath } from "../lib/oauth-return-path";
describe("integration return paths", () => {
  it("preserves consent identifiers and fragments", () => {
    expect(oauthReturnPath("/.lovable/oauth/consent?authorization_id=example#review")).toBe("/.lovable/oauth/consent?authorization_id=example#review");
  });
  it.each(["https://outside.invalid", "//outside.invalid", "/\\outside.invalid", "/\noutside.invalid", null])("rejects unsafe return %s", (value) => {
    expect(oauthReturnPath(value)).toBe("/");
  });
});