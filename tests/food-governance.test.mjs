import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const read = (path) => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const admin = read("app/api/admin/foods/route.ts");
const foods = read("app/api/foods/route.ts");
const atlas = read("app/FoodAtlasLive.tsx");
const adminUi = read("app/admin/page.tsx");

test("food edits do not auto-approve content", () => {
  assert.match(admin, /reviewed_at,reviewed_by,last_edited_by,review_status\) VALUES/);
  assert.match(admin, /NULL,NULL,\$\{u\.email\},'draft'\)/);
  assert.match(admin, /reviewed_at=NULL,reviewed_by=NULL/);
  assert.doesNotMatch(admin, /reviewed_at=now\(\)/);
});
test("admin routes require an authorized signed-in account", () => {
  assert.match(admin, /await currentUser\(\)/);
  assert.match(admin, /ADMIN_EMAILS/);
  assert.match(admin, /if\(!u\)return json\(\{error:"Forbidden"\},403\)/);
});
test("fallback source is explicit and not cached", () => {
  assert.match(foods, /source:dbBacked\?"database":"fallback"/);
  assert.match(foods, /"no-store"/);
  assert.match(atlas, /data\.source==="database"\?"database":"fallback"/);
  assert.match(atlas, /dataSource==="fallback"/);
});
test("food review status is transparent and reviewer attribution is metadata", () => {
  assert.match(atlas, /غير معتمد علميًا/);
  assert.match(atlas, /not independently reviewed/);
  assert.match(adminUi, /تم حفظ المرجع وتسجيل المراجع/);
});

test("admin validates food identifiers and confidence values", () => {
  assert.match(admin, /\^\[a-z0-9\]/);
  assert.match(admin, /\["estimated","variable","label"\]\.includes\(confidence\)/);
  assert.match(admin, /Invalid confidence level/);
});

test("food edits retain author attribution and reset review state", () => {
  assert.match(admin, /last_edited_by=\$\{u\.email\}/);
  assert.match(admin, /review_status=\x27draft\x27/);
  assert.match(admin, /ADD COLUMN IF NOT EXISTS last_edited_by/);
});
