<template>
  <Badge
    v-if="metTimes === 1"
    variant="outline"
  >
    First meeting
  </Badge>
  <Badge
    v-else-if="metTimes > 1"
    variant="secondary"
  >
    Met {{ metTimes }} times
  </Badge>
</template>

<script setup lang="ts">
import { Badge } from "@/components/ui/badge";
import { useRecentPlayers } from "@/composables/useRecentPlayers";

import type { Player } from "@/types/types";
import { computed } from "vue";

const props = defineProps<{
  player: Player;
}>();

const { metPlayersMap } = useRecentPlayers();

const metTimes = computed(() => {
  return metPlayersMap.value.get(props.player.PrimaryId) ?? 0;
});
</script>
