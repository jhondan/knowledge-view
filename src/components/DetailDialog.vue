<template>
  <el-dialog
    :model-value="visible"
    title="理论完整详情"
    width="85%"
    @close="handleClose"
  >
    <el-descriptions border column="2">
      <el-descriptions-item label="ID">{{ info.id }}</el-descriptions-item>
      <el-descriptions-item label="分类">{{ info.subjectName }}</el-descriptions-item>
      <el-descriptions-item label="作品名称">{{ info.bookName }}</el-descriptions-item>
      <el-descriptions-item label="作者">{{ info.author }}</el-descriptions-item>
      <el-descriptions-item label="时代">{{ info.publishTime }}</el-descriptions-item>
      <el-descriptions-item label="理论类型">{{ info.theoryCategory }}</el-descriptions-item>
      <el-descriptions-item label="完善状态">
        <el-tag :type="info.collectStatus === 1 ? 'success' : 'warning'">
          {{ info.collectStatus === 1 ? '已完善' : '待补齐' }}
        </el-tag>
      </el-descriptions-item>
      <el-descriptions-item label="资源链接" span="2">
        <el-link v-if="info.sourceAddress" :href="info.sourceAddress" target="_blank">
          {{ info.sourceAddress }}
        </el-link>
        <span v-else>无</span>
      </el-descriptions-item>
    </el-descriptions>

    <el-divider content-position="left">核心理论深度分析</el-divider>
    <div class="text-content">{{ info.coreTheoryAnalysis }}</div>

    <el-divider content-position="left">核心理论总结</el-divider>
    <div class="text-content">{{ info.coreTheorySummary }}</div>

    <el-divider content-position="left">四层认知传导解读</el-divider>
    <div class="text-content">{{ info.layerInterpret }}</div>

    <template #footer>
      <el-button @click="handleClose">关闭</el-button>
    </template>
  </el-dialog>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue'
const props = defineProps({
  visible: Boolean,
  info: Object
})
const emit = defineEmits(['update:visible'])

const handleClose = () => {
  emit('update:visible', false)
}
</script>

<style scoped>
.text-content {
  line-height: 1.8;
  white-space: pre-wrap;
  text-align: justify;
}
</style>