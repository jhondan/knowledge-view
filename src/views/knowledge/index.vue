<template>
  <el-container style="height: 92vh;">
    <!-- 左侧树形菜单 -->
    <el-aside width="260px" style="border-right: 1px solid #eee;">
      <el-tree
        :data="treeData"
        node-key="id"
        default-expand-all
        :props="{ label: 'subjectName', children: 'children' }"
        @node-click="handleTreeClick"
      >
        <template #default="{ node }">
          <span v-if="node.data.bookName">
            {{ node.data.bookName }}
            <el-tag size="small" :type="node.data.collectStatus === 1 ? 'success' : 'warning'">
              {{ node.data.collectStatus === 1 ? '完整' : '待补' }}
            </el-tag>
          </span>
          <span v-else>{{ node.label }}</span>
        </template>
      </el-tree>
    </el-aside>

    <!-- 右侧表格区域 -->
    <el-main>
      <el-table :data="tableData" border stripe style="width:100%;" max-height="78vh">
        <el-table-column label="ID" prop="id" width="70" />
        <el-table-column label="学科分类" prop="subjectName" width="100" />
        <el-table-column label="作品名称" prop="bookName" min-width="180" />
        <el-table-column label="作者" prop="author" width="140" />
        <el-table-column label="时代" prop="publishTime" width="120" />
        <el-table-column label="理论类型" prop="theoryCategory" width="100" />
        <el-table-column label="完善状态" prop="collectStatus" width="90">
          <template #default="scope">
            <el-tag :type="scope.row.collectStatus === 1 ? 'success' : 'warning'">
              {{ scope.row.collectStatus === 1 ? '已完善' : '待补齐' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="100">
          <template #default="scope">
            <el-button text type="primary" @click="openDetail(scope.row)">查看详情</el-button>
          </template>
        </el-table-column>
      </el-table>

      <!-- 分页组件 -->
      <el-pagination
        v-model:current-page="pageNum"
        v-model:page-size="pageSize"
        layout="total, sizes, prev, pager, next, jumper"
        :total="total"
        @size-change="loadData"
        @current-change="loadData"
        style="margin-top:12px;text-align:right"
      />
    </el-main>
  </el-container>

  <!-- 详情弹窗 -->
  <DetailDialog v-model:visible="dialogVisible" :info="currentRow" />
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getTreeData, getKnowledgePage } from '../../api/knowledge'
import DetailDialog from '../../components/DetailDialog.vue'

// 树形数据
const treeData = ref([])
// 表格分页
const tableData = ref([])
const pageNum = ref(1)
const pageSize = ref(10)
const total = ref(0)
// 弹窗
const dialogVisible = ref(false)
const currentRow = ref({})
// 当前筛选分类ID
const selectSubjectId = ref(1)
// 缓存当前分页完整数据（修复缺少定义）
const allFullKnowledge = ref([])

// 加载左侧树形
const loadTree = async () => {
  const res = await getTreeData()
  treeData.value = res.data
}

// 加载分页表格
const loadData = async () => {
  const res = await getKnowledgePage(pageNum.value, pageSize.value, selectSubjectId.value)
  console.log('接口返回全部', res)
  let page = {}
  // 兼容两种返回格式
  if (res.data.data) {
    page = res.data.data
  } else {
    page = res.data
  }
  tableData.value = page.records || []
  total.value = page.total || 0
  allFullKnowledge.value = page.records || []
}

// 树节点点击
const handleTreeClick = (node) => {
  // 子节点：书籍，打开详情弹窗
  if (node?.bookName && node.id) {
    const fullInfo = allFullKnowledge.value.find(item => item.id === node.id)
    if (fullInfo) {
      currentRow.value = { ...fullInfo }
      dialogVisible.value = true
    }
    return
  }

  // 父节点：分类，筛选表格数据
  if (node?.id) {
    selectSubjectId.value = node.id
    pageNum.value = 1
    loadData()
  }
}

// 表格行查看详情
const openDetail = (row) => {
  currentRow.value = { ...row }
  dialogVisible.value = true
}

// 重置筛选
const resetFilter = () => {
  selectSubjectId.value = 0
  pageNum.value = 1
  loadData()
}

onMounted(() => {
  loadTree()
  loadData()
})
</script>