<script setup>
import { ref } from 'vue';

const open = ref(false);
const standardOpen = ref(false);

function record(name) {
  window.pushEvent(name);
}
</script>

<template>
  <section data-scene="side-sheet" class="side-sheet-scene">
    <div class="fixed-actions">
      <mat-btn
        data-testid="open-side-sheet"
        @click="open = true"
      >
        打开侧边面板
      </mat-btn>
      <mat-btn
        data-testid="open-standard-side-sheet"
        @click="standardOpen = true"
      >
        打开标准侧栏
      </mat-btn>
    </div>

    <div class="standard-layout">
      <div
        data-testid="standard-main-content"
        class="standard-main-content"
      >
        主内容区
      </div>

      <mat-side-sheet
        v-model="standardOpen"
        variant="standard"
        title="传输记录"
        :width="320"
        data-testid="standard-side-sheet"
        @opened="record('standard-sheet-opened')"
        @closed="record('standard-sheet-closed')"
      >
        <div class="standard-sheet-body">
          <mat-progress
            variant="circular"
            shape="wavy"
            wave-motion
            indeterminate
            :size="40"
            aria-label="正在上传"
          />
          <span>正在上传</span>
        </div>
      </mat-side-sheet>
    </div>

    <div
      data-testid="host-scroller"
      class="host-scroller"
    >
      <div
        id="side-sheet-host"
        class="sheet-host"
      />
      <div class="host-filler">
        <p>宿主滚动占位</p>
      </div>
    </div>

    <mat-side-sheet
      v-model="open"
      attach="#side-sheet-host"
      variant="modal"
      title="属性面板"
      :closable="false"
      @opened="record('side-sheet-opened')"
      @closed="record('side-sheet-closed')"
    >
      <button
        data-testid="side-sheet-primary"
        type="button"
      >
        应用
      </button>
    </mat-side-sheet>
  </section>
</template>

<style scoped>
.side-sheet-scene {
  min-block-size: 300vh;
}

.fixed-actions {
  position: fixed;
  inset-block-start: 12px;
  inset-inline-start: 12px;
  z-index: 1;
  display: flex;
  gap: 8px;
}

.standard-layout {
  display: flex;
  inline-size: 100%;
  min-block-size: 160px;
  padding-block-start: 64px;
}

.standard-main-content {
  flex-grow: 1;
  min-inline-size: 0;
  padding: 16px;
}

.standard-sheet-body {
  display: flex;
  gap: 12px;
  align-items: center;
}

.host-scroller {
  block-size: 320px;
  inline-size: min(480px, 100%);
  margin-block-start: 72px;
  overflow: auto;
}

.sheet-host {
  block-size: 1px;
}

.host-filler {
  block-size: 160vh;
}
</style>
