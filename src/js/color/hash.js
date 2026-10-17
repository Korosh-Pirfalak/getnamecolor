import MurmurHash3 from "imurmurhash";

export function hashName(name) {
  return MurmurHash3(name).result();
}
