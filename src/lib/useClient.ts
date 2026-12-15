"use client";

import { useSyncExternalStore } from "react";

/** Thời gian hiện tại, cập nhật mỗi giây. Trên máy chủ trả về null. */
const clock = {
  subs: new Set<() => void>(),
  timer: 0 as unknown as ReturnType<typeof setInterval>,
  now: typeof window === "undefined" ? 0 : Date.now(),
  subscribe(cb: () => void) {
    clock.subs.add(cb);
    if (clock.subs.size === 1) {
      clock.now = Date.now();
      clock.timer = setInterval(() => {
        clock.now = Date.now();
        clock.subs.forEach((f) => f());
      }, 1000);
    }
    return () => {
      clock.subs.delete(cb);
      if (clock.subs.size === 0) clearInterval(clock.timer);
    };
  },
};

export function useNow(): number | null {
  return useSyncExternalStore(
    clock.subscribe,
    () => clock.now,
    () => null,
  );
}

/** Đọc một khoá localStorage, đồng bộ khi khoá thay đổi. Trên máy chủ trả về undefined. */
const storeSubs = new Set<() => void>();
export function setStored(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {}
  storeSubs.forEach((f) => f());
}
export function useStored(key: string): string | null | undefined {
  return useSyncExternalStore(
    (cb) => {
      storeSubs.add(cb);
      window.addEventListener("storage", cb);
      return () => {
        storeSubs.delete(cb);
        window.removeEventListener("storage", cb);
      };
    },
    () => {
      try {
        return localStorage.getItem(key);
      } catch {
        return null;
      }
    },
    () => undefined,
  );
}
