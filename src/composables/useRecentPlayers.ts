import { useStorage } from "@vueuse/core";
import { ref } from "vue";

import { useClient } from "@/composables/useClient";

import type { GameEvent } from "@/types/types";

const metPlayersMap = useStorage(
  "MET_PLAYERS",
  new Map<GameEvent<"PlayerJoined">["PrimaryId"], number>(),
);

const recentPlayerMap = ref<Map<string, string>>(new Map());

const { onPlayerJoined } = useClient();

onPlayerJoined((payload) => {
  recentPlayerMap.value.set(payload.PrimaryId, payload.PlayerName);
  const metTimes = metPlayersMap.value.get(payload.PrimaryId) ?? 0;
  metPlayersMap.value.set(payload.PrimaryId, metTimes + 1);
});

export const useRecentPlayers = () => {
  return {
    recentPlayerMap,
    metPlayersMap,
  };
};
